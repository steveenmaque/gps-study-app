import LZString from 'lz-string';
import {
  PersistedStateV1Schema,
  SyncEnvelopeV1Schema,
  type FamilyMasteryRecord,
  type PersistedStateV1,
  type SyncEnvelopeV1,
} from '@/types/persistence';

export const STORAGE_KEY = 'gps_pmbok8_state_v1';
export const BACKUP_KEY = 'gps_pmbok8_preimport_backup_v1';
export const MAX_IMPORT_BYTES = 512 * 1024;

let memoryFallbackState: PersistedStateV1 | null = null;
let memoryBackupState: PersistedStateV1 | null = null;

export interface StorageLoadResult {
  state: PersistedStateV1;
  storageRestricted: boolean;
  warningMessage: string | null;
}

export function createEmptyState(nowIso: string = new Date().toISOString()): PersistedStateV1 {
  return {
    schemaVersion: 1,
    updatedAt: nowIso,
    studyVisitedSections: {},
    quizAttempts: [],
    familyMastery: {},
    vnRuns: [],
    vnUnlockedEndings: {},
  };
}

/**
 * Pure synchronous FNV-1a 32-bit + secondary mix checksum (works offline and under file://
 * without window.crypto.subtle).
 */
export function computeChecksum(input: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i++) {
    const code = input.charCodeAt(i);
    h1 ^= code;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= code + ((i & 0xff) << 3);
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  const part1 = (h1 >>> 0).toString(16).padStart(8, '0');
  const part2 = (h2 >>> 0).toString(16).padStart(8, '0');
  return `fnv-${part1}${part2}`;
}

export function loadPersistedState(): StorageLoadResult {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = memoryFallbackState ?? createEmptyState();
      return { state: fresh, storageRestricted: false, warningMessage: null };
    }
    const parsedJson = JSON.parse(raw) as unknown;
    const validated = PersistedStateV1Schema.safeParse(parsedJson);
    if (!validated.success) {
      return {
        state: createEmptyState(),
        storageRestricted: false,
        warningMessage: 'El estado guardado local tenía un formato inválido y se reinició.',
      };
    }
    memoryFallbackState = validated.data;
    return { state: validated.data, storageRestricted: false, warningMessage: null };
  } catch {
    return {
      state: memoryFallbackState ?? createEmptyState(),
      storageRestricted: true,
      warningMessage:
        'Tu navegador restringe localStorage (modo privado o cuotas). El progreso se mantiene solo en memoria; exporta JSON antes de cerrar.',
    };
  }
}

export function savePersistedState(state: PersistedStateV1): {
  savedToDisk: boolean;
  errorMessage: string | null;
} {
  memoryFallbackState = state;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return { savedToDisk: true, errorMessage: null };
  } catch {
    return {
      savedToDisk: false,
      errorMessage:
        'No se pudo escribir en localStorage (cuota llena o bloqueado). Exporta tu progreso en JSON.',
    };
  }
}

export function savePreImportBackup(state: PersistedStateV1): void {
  memoryBackupState = state;
  try {
    window.localStorage.setItem(BACKUP_KEY, JSON.stringify(state));
  } catch {
    // Kept in memory fallback
  }
}

export function loadPreImportBackup(): PersistedStateV1 | null {
  try {
    const raw = window.localStorage.getItem(BACKUP_KEY);
    if (!raw) return memoryBackupState;
    const parsed = PersistedStateV1Schema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : memoryBackupState;
  } catch {
    return memoryBackupState;
  }
}

export function createSyncEnvelope(
  state: PersistedStateV1,
  corpusVersion: string,
  nowIso: string = new Date().toISOString(),
): SyncEnvelopeV1 {
  const payloadJson = JSON.stringify(state);
  return {
    schemaVersion: 1,
    corpusVersion,
    exportedAt: nowIso,
    checksum: computeChecksum(payloadJson),
    payload: state,
  };
}

export function exportStateAsJson(state: PersistedStateV1, corpusVersion: string): string {
  const envelope = createSyncEnvelope(state, corpusVersion);
  return JSON.stringify(envelope, null, 2);
}

export function exportCompactSyncCode(state: PersistedStateV1, corpusVersion: string): string {
  // Compact payload keeps mastery + study sections + unlocked endings for clean mobile copy/paste
  const compactState: PersistedStateV1 = {
    ...state,
    quizAttempts: state.quizAttempts.slice(-20),
    vnRuns: state.vnRuns.slice(-10),
  };
  const envelope = createSyncEnvelope(compactState, corpusVersion);
  return `GPS1:${LZString.compressToEncodedURIComponent(JSON.stringify(envelope))}`;
}

export interface ParsedImportResult {
  envelope: SyncEnvelopeV1;
  warnings: string[];
}

export function parseAndValidateImport(
  rawText: string,
  expectedCorpusVersion?: string,
): ParsedImportResult {
  const trimmed = rawText.trim();
  if (!trimmed) {
    throw new Error('El contenido a importar está vacío.');
  }
  if (trimmed.length > MAX_IMPORT_BYTES) {
    throw new Error('El archivo o código supera el límite seguro de 512 KB.');
  }

  let jsonText = trimmed;
  if (trimmed.startsWith('GPS1:')) {
    const compressed = trimmed.slice(5);
    const decompressed = LZString.decompressFromEncodedURIComponent(compressed);
    if (!decompressed || decompressed.length > MAX_IMPORT_BYTES) {
      throw new Error('Código rápido inválido o corrupto.');
    }
    jsonText = decompressed;
  }

  let parsedRaw: unknown;
  try {
    parsedRaw = JSON.parse(jsonText);
  } catch {
    throw new Error('El texto proporcionado no tiene formato JSON válido.');
  }

  const envCheck = SyncEnvelopeV1Schema.safeParse(parsedRaw);
  if (!envCheck.success) {
    throw new Error('El archivo no cumple el esquema de sincronización GPS v1.');
  }

  const envelope = envCheck.data;
  const expectedChecksum = computeChecksum(JSON.stringify(envelope.payload));
  if (envelope.checksum !== expectedChecksum) {
    throw new Error(
      'La verificación de integridad (checksum) falló: el archivo está truncado o alterado.',
    );
  }

  const warnings: string[] = [];
  if (expectedCorpusVersion && envelope.corpusVersion !== expectedCorpusVersion) {
    warnings.push(
      `Versión de temario distinta (${envelope.corpusVersion} vs. ${expectedCorpusVersion}); los IDs compatibles se conservarán.`,
    );
  }

  return { envelope, warnings };
}

const STATUS_RANK: Record<FamilyMasteryRecord['status'], number> = {
  unseen: 0,
  needs_review: 1,
  remediation_reviewed: 2,
  passed: 3,
  mastered: 4,
};

function mergeFamilyRecord(
  local: FamilyMasteryRecord | undefined,
  incoming: FamilyMasteryRecord,
): FamilyMasteryRecord {
  if (!local) return incoming;
  const seenVariantIds = Array.from(
    new Set([...local.seenVariantIds, ...incoming.seenVariantIds]),
  );
  const passedVariantIds = Array.from(
    new Set([...local.passedVariantIds, ...incoming.passedVariantIds]),
  );
  const localNewer = local.updatedAt >= incoming.updatedAt;
  const newer = localNewer ? local : incoming;
  const chosenStatus =
    passedVariantIds.length >= 2
      ? 'mastered'
      : STATUS_RANK[local.status] >= STATUS_RANK[incoming.status] && local.updatedAt === incoming.updatedAt
        ? local.status
        : newer.status;

  return {
    familyId: local.familyId,
    classId: local.classId,
    remediationSectionId: newer.remediationSectionId,
    status: chosenStatus,
    seenVariantIds,
    passedVariantIds,
    failCount: Math.max(local.failCount, incoming.failCount),
    updatedAt: localNewer ? local.updatedAt : incoming.updatedAt,
  };
}

export function mergePersistedStates(
  local: PersistedStateV1,
  incoming: PersistedStateV1,
  nowIso: string = new Date().toISOString(),
): PersistedStateV1 {
  const studyVisitedSections: Record<string, string[]> = { ...local.studyVisitedSections };
  for (const [classId, sections] of Object.entries(incoming.studyVisitedSections)) {
    studyVisitedSections[classId] = Array.from(
      new Set([...(studyVisitedSections[classId] ?? []), ...sections]),
    );
  }

  const attemptMap = new Map(local.quizAttempts.map((a) => [a.attemptId, a]));
  for (const att of incoming.quizAttempts) {
    attemptMap.set(att.attemptId, att);
  }
  const quizAttempts = Array.from(attemptMap.values()).sort((a, b) =>
    a.timestamp.localeCompare(b.timestamp),
  );

  const familyMastery: Record<string, FamilyMasteryRecord> = { ...local.familyMastery };
  for (const [famId, incRec] of Object.entries(incoming.familyMastery)) {
    familyMastery[famId] = mergeFamilyRecord(familyMastery[famId], incRec);
  }

  const vnRunMap = new Map(local.vnRuns.map((r) => [r.runId, r]));
  for (const run of incoming.vnRuns) {
    vnRunMap.set(run.runId, run);
  }
  const vnRuns = Array.from(vnRunMap.values()).sort((a, b) =>
    a.timestamp.localeCompare(b.timestamp),
  );

  const vnUnlockedEndings: Record<string, string[]> = { ...local.vnUnlockedEndings };
  for (const [vnId, endings] of Object.entries(incoming.vnUnlockedEndings)) {
    vnUnlockedEndings[vnId] = Array.from(new Set([...(vnUnlockedEndings[vnId] ?? []), ...endings]));
  }

  return {
    schemaVersion: 1,
    updatedAt: nowIso,
    studyVisitedSections,
    quizAttempts,
    familyMastery,
    vnRuns,
    vnUnlockedEndings,
  };
}

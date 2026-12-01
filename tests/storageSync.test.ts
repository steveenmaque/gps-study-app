import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  computeChecksum,
  createEmptyState,
  exportCompactSyncCode,
  exportStateAsJson,
  loadPersistedState,
  mergePersistedStates,
  parseAndValidateImport,
  savePersistedState,
} from '@/engines/storageSync';

describe('storageSync', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('round-trips JSON and compact sync codes without crypto.subtle', () => {
    const state = createEmptyState('2026-11-30T12:00:00Z');
    state.studyVisitedSections['u1-c01'] = ['u1-c01-t00', 'u1-c01-t01'];

    const json = exportStateAsJson(state, '2026.2-pilot-c1');
    const parsedJson = parseAndValidateImport(json, '2026.2-pilot-c1');
    expect(parsedJson.envelope.payload.studyVisitedSections['u1-c01']).toEqual([
      'u1-c01-t00',
      'u1-c01-t01',
    ]);

    const compact = exportCompactSyncCode(state, '2026.2-pilot-c1');
    expect(compact.startsWith('GPS1:')).toBe(true);
    const parsedCompact = parseAndValidateImport(compact, '2026.2-pilot-c1');
    expect(parsedCompact.envelope.payload.studyVisitedSections['u1-c01']).toEqual([
      'u1-c01-t00',
      'u1-c01-t01',
    ]);
  });

  it('rejects tampered payloads via checksum and oversized payloads', () => {
    const state = createEmptyState('2026-11-30T12:00:00Z');
    const envelopeObj = JSON.parse(exportStateAsJson(state, '2026.2-pilot-c1')) as {
      checksum: string;
      payload: { updatedAt: string };
    };
    envelopeObj.payload.updatedAt = '2099-01-01T00:00:00Z';

    expect(() => parseAndValidateImport(JSON.stringify(envelopeObj))).toThrow(/checksum/i);
    expect(() => parseAndValidateImport('x'.repeat(600 * 1024))).toThrow(/512 KB/i);
    expect(computeChecksum('abc')).toMatch(/^fnv-[0-9a-f]{16}$/);
  });

  it('merges states monotonically via set union for visited sections and variants', () => {
    const local = createEmptyState('2026-11-30T12:00:00Z');
    local.studyVisitedSections['u1-c01'] = ['u1-c01-t00'];
    local.vnUnlockedEndings['pilot-vn-preview'] = ['ending-pyrrhic'];

    const incoming = createEmptyState('2026-11-30T13:00:00Z');
    incoming.studyVisitedSections['u1-c01'] = ['u1-c01-t01'];
    incoming.vnUnlockedEndings['pilot-vn-preview'] = ['ending-sustainable'];

    const merged = mergePersistedStates(local, incoming, '2026-11-30T14:00:00Z');
    expect(merged.studyVisitedSections['u1-c01']).toEqual(['u1-c01-t00', 'u1-c01-t01']);
    expect(merged.vnUnlockedEndings['pilot-vn-preview']).toEqual([
      'ending-pyrrhic',
      'ending-sustainable',
    ]);
  });

  it('falls back safely to memory when localStorage throws QuotaExceededError', () => {
    const spy = vi.spyOn(window.localStorage, 'setItem').mockImplementation(() => {
      throw new DOMException('QuotaExceededError');
    });
    const state = createEmptyState('2026-11-30T12:00:00Z');
    state.studyVisitedSections['u1-c01'] = ['u1-c01-t00'];
    const res = savePersistedState(state);
    expect(res.savedToDisk).toBe(false);
    expect(res.errorMessage).toContain('localStorage');

    const loaded = loadPersistedState();
    expect(loaded.state.studyVisitedSections['u1-c01']).toEqual(['u1-c01-t00']);
    spy.mockRestore();
  });
});

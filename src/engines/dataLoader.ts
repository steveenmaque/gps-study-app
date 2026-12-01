import manifestJson from '@/data/curriculum.manifest.json';
import glossaryJson from '@/data/glossary.json';
import {
  ClassContentSchema,
  ClassQuizSchema,
  CurriculumManifestSchema,
  GlossaryFileSchema,
  VisualNovelGraphSchema,
  type ClassContent,
  type ClassQuiz,
  type CurriculumManifest,
  type GlossaryEntry,
  type VisualNovelGraph,
} from '@/types/curriculum';

let cachedManifest: CurriculumManifest | null = null;
let cachedGlossaryMap: Map<string, GlossaryEntry> | null = null;
const classCache = new Map<string, ClassContent>();
const quizCache = new Map<string, ClassQuiz>();
const vnCache = new Map<string, VisualNovelGraph>();

export function getCurriculumManifest(): CurriculumManifest {
  if (!cachedManifest) {
    cachedManifest = CurriculumManifestSchema.parse(manifestJson);
  }
  return cachedManifest;
}

export function getGlossaryEntries(): GlossaryEntry[] {
  const map = getGlossaryMap();
  return Array.from(map.values());
}

export function getGlossaryMap(): Map<string, GlossaryEntry> {
  if (!cachedGlossaryMap) {
    const parsed = GlossaryFileSchema.parse(glossaryJson);
    cachedGlossaryMap = new Map(parsed.entries.map((e) => [e.termId, e]));
  }
  return cachedGlossaryMap;
}

const classLoaders: Record<string, () => Promise<ClassContent>> = {
  'u1-c01': async () => (await import('@/data/classes/u1-c01')).classU1C01,
  'u1-c02': async () => (await import('@/data/classes/u1-c02')).classU1C02,
  'u1-c03': async () => (await import('@/data/classes/u1-c03')).classU1C03,
  'u1-c04': async () => (await import('@/data/classes/u1-c04')).classU1C04,
  'u2-c05': async () => (await import('@/data/classes/u2-c05')).classU2C05,
  'u2-c06': async () => (await import('@/data/classes/u2-c06')).classU2C06,
  'u2-c07': async () => (await import('@/data/classes/u2-c07')).classU2C07,
  'u3-c09': async () => (await import('@/data/classes/u3-c09')).classU3C09,
  'u3-c10': async () => (await import('@/data/classes/u3-c10')).classU3C10,
  'u3-c11': async () => (await import('@/data/classes/u3-c11')).classU3C11,
  'u3-c12': async () => (await import('@/data/classes/u3-c12')).classU3C12,
  'u4-c13': async () => (await import('@/data/classes/u4-c13')).classU4C13,
};

const quizLoaders: Record<string, () => Promise<ClassQuiz>> = {
  'u1-c01': async () => (await import('@/data/assessments/u1-c01.quiz')).quizU1C01,
  'u1-c02': async () => (await import('@/data/assessments/u1-c02.quiz')).quizU1C02,
  'u1-c03': async () => (await import('@/data/assessments/u1-c03.quiz')).quizU1C03,
  'u1-c04': async () => (await import('@/data/assessments/u1-c04.quiz')).quizU1C04,
  'u2-c05': async () => (await import('@/data/assessments/u2-c05.quiz')).quizU2C05,
  'u2-c06': async () => (await import('@/data/assessments/u2-c06.quiz')).quizU2C06,
  'u2-c07': async () => (await import('@/data/assessments/u2-c07.quiz')).quizU2C07,
  'u3-c09': async () => (await import('@/data/assessments/u3-c09.quiz')).quizU3C09,
  'u3-c10': async () => (await import('@/data/assessments/u3-c10.quiz')).quizU3C10,
  'u3-c11': async () => (await import('@/data/assessments/u3-c11.quiz')).quizU3C11,
  'u3-c12': async () => (await import('@/data/assessments/u3-c12.quiz')).quizU3C12,
  'u4-c13': async () => (await import('@/data/assessments/u4-c13.quiz')).quizU4C13,
};

const vnLoaders: Record<string, () => Promise<VisualNovelGraph>> = {
  'pilot-vn-preview': async () => (await import('@/data/vns/pilot-vn-preview')).pilotVnPreview,
  'vn-t1': async () => (await import('@/data/vns/vn-t1')).vnT1,
  'vn-t2': async () => (await import('@/data/vns/vn-t2')).vnT2,
  'vn-t3': async () => (await import('@/data/vns/vn-t3')).vnT3,
  'vn-t4': async () => (await import('@/data/vns/vn-t4')).vnT4,
};

export async function loadClassContent(classId: string): Promise<ClassContent> {
  const hit = classCache.get(classId);
  if (hit) return hit;
  const loader = classLoaders[classId];
  if (!loader) {
    throw new Error(`Clase no publicada o inexistente: ${classId}`);
  }
  const raw = await loader();
  const parsed = ClassContentSchema.parse(raw);
  classCache.set(classId, parsed);
  return parsed;
}

export async function loadClassQuiz(classId: string): Promise<ClassQuiz> {
  const hit = quizCache.get(classId);
  if (hit) return hit;
  const loader = quizLoaders[classId];
  if (!loader) {
    throw new Error(`Evaluación no disponible para: ${classId}`);
  }
  const raw = await loader();
  const parsed = ClassQuizSchema.parse(raw);
  quizCache.set(classId, parsed);
  return parsed;
}

export async function loadVisualNovel(vnId: string): Promise<VisualNovelGraph> {
  const hit = vnCache.get(vnId);
  if (hit) return hit;
  const loader = vnLoaders[vnId];
  if (!loader) {
    throw new Error(`Simulador aún no publicado: ${vnId}`);
  }
  const raw = await loader();
  const parsed = VisualNovelGraphSchema.parse(raw);
  vnCache.set(vnId, parsed);
  return parsed;
}

export function isClassPublished(classId: string): boolean {
  return Boolean(classLoaders[classId]);
}

export function isVnPublished(vnId: string): boolean {
  return Boolean(vnLoaders[vnId]);
}

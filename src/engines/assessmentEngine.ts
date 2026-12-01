import type { ClassQuiz, QuestionFamily, QuizOption, QuizVariant } from '@/types/curriculum';
import type { FamilyMasteryRecord, QuizAttemptRecord } from '@/types/persistence';

export interface ActiveQuizItem {
  familyId: string;
  classId: string;
  topicLabel: string;
  remediationSectionId: string;
  sourceSlides: number[];
  variant: QuizVariant;
  shuffledOptions: QuizOption[];
}

export interface ActiveQuizSession {
  sessionId: string;
  classId: string;
  mode: 'standard' | 'retry' | 'rescue';
  passingPercent: number;
  items: ActiveQuizItem[];
}

export interface EvaluatedQuizResult {
  attempt: QuizAttemptRecord;
  updatedMastery: Record<string, FamilyMasteryRecord>;
  itemResults: Array<{
    familyId: string;
    variantId: string;
    selectedOptionId: string;
    correctOptionId: string;
    isCorrect: boolean;
    feedback: string;
    remediationSectionId: string;
    topicLabel: string;
  }>;
}

function deterministicShuffle<T>(items: T[], seedInput: string): T[] {
  const copy = [...items];
  let seed = 2166136261;
  for (let i = 0; i < seedInput.length; i++) {
    seed ^= seedInput.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }
  for (let i = copy.length - 1; i > 0; i--) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    const j = Math.abs(seed) % (i + 1);
    const tmp = copy[i]!;
    copy[i] = copy[j]!;
    copy[j] = tmp;
  }
  return copy;
}

function pickBestVariant(
  family: QuestionFamily,
  mastery: FamilyMasteryRecord | undefined,
  seedHint: string,
): QuizVariant {
  const seen = new Set(mastery?.seenVariantIds ?? []);
  const unseen = family.variants.filter((v) => !seen.has(v.variantId));
  if (unseen.length > 0) {
    return unseen[0]!;
  }
  const passed = new Set(mastery?.passedVariantIds ?? []);
  const unpassed = family.variants.filter((v) => !passed.has(v.variantId));
  if (unpassed.length > 0) {
    return unpassed[0]!;
  }
  // LRU fallback: pick variant that appeared earliest in seenVariantIds (or rotated by seed)
  const oldestId = mastery?.seenVariantIds[0];
  const oldest = family.variants.find((v) => v.variantId === oldestId);
  if (oldest) return oldest;
  const idx = Math.abs(seedHint.length) % family.variants.length;
  return family.variants[idx]!;
}

export function buildQuizSession(
  quiz: ClassQuiz,
  familyMastery: Record<string, FamilyMasteryRecord>,
  mode: 'standard' | 'retry' | 'rescue',
  targetFamilyIds?: string[],
  seedSalt = `${Date.now()}`,
): ActiveQuizSession {
  let selectedFamilies: QuestionFamily[];

  if (mode === 'retry' || mode === 'rescue') {
    const targetSet = new Set(targetFamilyIds ?? []);
    const targeted = quiz.families.filter((f) => targetSet.has(f.familyId));
    selectedFamilies = targeted.length > 0 ? targeted : quiz.families.slice(0, quiz.sessionSize);
  } else {
    selectedFamilies = quiz.families.slice(0, quiz.sessionSize);
  }

  const items: ActiveQuizItem[] = selectedFamilies.map((family, index) => {
    const record = familyMastery[family.familyId];
    const variant = pickBestVariant(family, record, `${seedSalt}:${index}`);
    const shuffledOptions = deterministicShuffle(
      variant.options,
      `${seedSalt}:${family.familyId}:${variant.variantId}`,
    );
    return {
      familyId: family.familyId,
      classId: quiz.classId,
      topicLabel: family.topicLabel,
      remediationSectionId: family.remediationSectionId,
      sourceSlides: family.sourceSlides,
      variant,
      shuffledOptions,
    };
  });

  return {
    sessionId: `quiz-${quiz.classId}-${seedSalt}`,
    classId: quiz.classId,
    mode,
    passingPercent: quiz.passingPercent,
    items,
  };
}

export function evaluateQuizAttempt(
  session: ActiveQuizSession,
  answers: Record<string, string>,
  currentMastery: Record<string, FamilyMasteryRecord>,
  nowIso: string = new Date().toISOString(),
): EvaluatedQuizResult {
  const nextMastery: Record<string, FamilyMasteryRecord> = { ...currentMastery };
  const missedFamilyIds: string[] = [];
  let correctCount = 0;

  const itemResults = session.items.map((item) => {
    const selectedOptionId = answers[item.familyId] ?? '';
    const isCorrect = selectedOptionId === item.variant.correctOptionId;
    if (isCorrect) {
      correctCount++;
    } else {
      missedFamilyIds.push(item.familyId);
    }

    const prev = nextMastery[item.familyId];
    const seenSet = new Set(prev?.seenVariantIds ?? []);
    // Push current variant to the end so LRU order stays fresh
    seenSet.delete(item.variant.variantId);
    const nextSeen = [...seenSet, item.variant.variantId];

    const passedSet = new Set(prev?.passedVariantIds ?? []);
    if (isCorrect) {
      passedSet.add(item.variant.variantId);
    }
    const nextPassed = Array.from(passedSet);

    let nextStatus: FamilyMasteryRecord['status'];
    if (!isCorrect) {
      nextStatus = 'needs_review';
    } else if (nextPassed.length >= 2) {
      nextStatus = 'mastered';
    } else if (prev && (prev.status === 'needs_review' || prev.status === 'remediation_reviewed')) {
      // First pass after failing: still needs 1 more distinct variant pass to graduate to mastered
      nextStatus = 'passed';
    } else {
      nextStatus = 'passed';
    }

    nextMastery[item.familyId] = {
      familyId: item.familyId,
      classId: item.classId,
      remediationSectionId: item.remediationSectionId,
      status: nextStatus,
      seenVariantIds: nextSeen,
      passedVariantIds: nextPassed,
      failCount: (prev?.failCount ?? 0) + (isCorrect ? 0 : 1),
      updatedAt: nowIso,
    };

    return {
      familyId: item.familyId,
      variantId: item.variant.variantId,
      selectedOptionId,
      correctOptionId: item.variant.correctOptionId,
      isCorrect,
      feedback: isCorrect ? item.variant.feedbackCorrect : item.variant.feedbackIncorrect,
      remediationSectionId: item.remediationSectionId,
      topicLabel: item.topicLabel,
    };
  });

  const totalCount = session.items.length;
  const scorePercent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const passed = scorePercent >= session.passingPercent;

  const attempt: QuizAttemptRecord = {
    attemptId: `${session.sessionId}-${nowIso}`,
    classId: session.classId,
    timestamp: nowIso,
    scorePercent,
    correctCount,
    totalCount,
    passed,
    missedFamilyIds,
    mode: session.mode,
  };

  return {
    attempt,
    updatedMastery: nextMastery,
    itemResults,
  };
}

export function markRemediationReviewed(
  familyMastery: Record<string, FamilyMasteryRecord>,
  familyIds: string[],
  nowIso: string = new Date().toISOString(),
): Record<string, FamilyMasteryRecord> {
  const next = { ...familyMastery };
  for (const familyId of familyIds) {
    const rec = next[familyId];
    if (rec && rec.status === 'needs_review') {
      next[familyId] = {
        ...rec,
        status: 'remediation_reviewed',
        updatedAt: nowIso,
      };
    }
  }
  return next;
}

export function getFamiliesRequiringRemediation(
  classId: string,
  familyMastery: Record<string, FamilyMasteryRecord>,
): FamilyMasteryRecord[] {
  return Object.values(familyMastery).filter(
    (rec) => rec.classId === classId && rec.status === 'needs_review',
  );
}

export function getRescueBankFamilies(
  familyMastery: Record<string, FamilyMasteryRecord>,
): FamilyMasteryRecord[] {
  return Object.values(familyMastery).filter(
    (rec) =>
      rec.status === 'needs_review' ||
      rec.status === 'remediation_reviewed' ||
      (rec.failCount > 0 && rec.status !== 'mastered'),
  );
}

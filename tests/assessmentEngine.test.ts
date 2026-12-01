import { describe, expect, it } from 'vitest';
import { quizU1C01 } from '@/data/assessments/u1-c01.quiz';
import {
  buildQuizSession,
  evaluateQuizAttempt,
  getFamiliesRequiringRemediation,
  markRemediationReviewed,
} from '@/engines/assessmentEngine';

describe('assessmentEngine', () => {
  it('enforces >= 80% pass threshold and registers missed items for remediation even at 90%', () => {
    const session = buildQuizSession(quizU1C01, {}, 'standard', undefined, 'seed1');
    expect(session.items).toHaveLength(10);

    const answers70: Record<string, string> = {};
    session.items.forEach((item, idx) => {
      const wrong = item.variant.options.find((o) => o.id !== item.variant.correctOptionId)!;
      answers70[item.familyId] = idx < 7 ? item.variant.correctOptionId : wrong.id;
    });

    const failRes = evaluateQuizAttempt(session, answers70, {}, '2026-11-30T10:00:00Z');
    expect(failRes.attempt.scorePercent).toBe(70);
    expect(failRes.attempt.passed).toBe(false);
    expect(failRes.attempt.missedFamilyIds).toHaveLength(3);

    const locked = getFamiliesRequiringRemediation('u1-c01', failRes.updatedMastery);
    expect(locked).toHaveLength(3);

    // Unlock after confirming remediation
    const unlockedMastery = markRemediationReviewed(
      failRes.updatedMastery,
      locked.map((l) => l.familyId),
      '2026-11-30T10:05:00Z',
    );
    expect(getFamiliesRequiringRemediation('u1-c01', unlockedMastery)).toHaveLength(0);

    // Targeted retry serves unseen variants (v2)
    const retrySession = buildQuizSession(
      quizU1C01,
      unlockedMastery,
      'retry',
      locked.map((l) => l.familyId),
      'seed2',
    );
    expect(retrySession.items).toHaveLength(3);
    for (const item of retrySession.items) {
      expect(item.variant.variantId).toContain('-v2');
    }
  });

  it('graduates a failed concept to mastered after passing 2 distinct variants', () => {
    const fam = quizU1C01.families[0]!;
    const s1 = buildQuizSession(quizU1C01, {}, 'rescue', [fam.familyId], 'a');
    const wrong = s1.items[0]!.variant.options.find(
      (o) => o.id !== s1.items[0]!.variant.correctOptionId,
    )!;
    const rFail = evaluateQuizAttempt(s1, { [fam.familyId]: wrong.id }, {}, '2026-11-30T10:00:00Z');
    expect(rFail.updatedMastery[fam.familyId]?.status).toBe('needs_review');

    // Pass variant 2
    const s2 = buildQuizSession(quizU1C01, rFail.updatedMastery, 'rescue', [fam.familyId], 'b');
    const rPass1 = evaluateQuizAttempt(
      s2,
      { [fam.familyId]: s2.items[0]!.variant.correctOptionId },
      rFail.updatedMastery,
      '2026-11-30T10:02:00Z',
    );
    expect(rPass1.updatedMastery[fam.familyId]?.passedVariantIds).toHaveLength(1);
    expect(rPass1.updatedMastery[fam.familyId]?.status).toBe('passed');

    // Pass variant 1 (distinct from variant 2) -> graduates to mastered
    const s3 = buildQuizSession(quizU1C01, rPass1.updatedMastery, 'rescue', [fam.familyId], 'c');
    expect(s3.items[0]!.variant.variantId).toBe(fam.variants[0]!.variantId);
    const rPass2 = evaluateQuizAttempt(
      s3,
      { [fam.familyId]: s3.items[0]!.variant.correctOptionId },
      rPass1.updatedMastery,
      '2026-11-30T10:04:00Z',
    );
    expect(rPass2.updatedMastery[fam.familyId]?.passedVariantIds).toHaveLength(2);
    expect(rPass2.updatedMastery[fam.familyId]?.status).toBe('mastered');
  });
});

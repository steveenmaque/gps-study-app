import { describe, expect, it } from 'vitest';
import { auditQuizAntiHandholding, runFullValidation } from '../scripts/validate_build';
import type { ClassQuiz } from '@/types/curriculum';

describe('validate_build & anti-handholding linter (Full Course C1–C13)', () => {
  it('passes full curriculum, 886-slide coverage, glossary, 240 quiz variants and 5 VNs with 0 errors', () => {
    const report = runFullValidation();
    expect(report.errors).toEqual([]);
    expect(report.stats.publishedClasses).toBe(12);
    expect(report.stats.coveredSlides).toBe(886);
    expect(report.stats.quizVariants).toBe(240);
  });

  it('detects parenthetical leaks and length-skewed correct options', () => {
    const badQuiz: ClassQuiz = {
      classId: 'test-c',
      passingPercent: 80,
      sessionSize: 1,
      families: [
        {
          familyId: 'f1',
          topicLabel: 'Bad',
          remediationSectionId: 's1',
          sourceSlides: [1],
          variants: [
            {
              variantId: 'v1',
              prompt: 'Test?',
              options: [
                {
                  id: 'a',
                  text: 'Opción correcta extremadamente larga (con pista oculta entre paréntesis) que delata todo',
                },
                { id: 'b', text: 'Distractor corto uno de prueba' },
                { id: 'c', text: 'Distractor corto dos de prueba' },
                { id: 'd', text: 'Distractor corto tres de prueba' },
              ],
              correctOptionId: 'a',
              feedbackCorrect: 'ok',
              feedbackIncorrect: 'no',
            },
            {
              variantId: 'v2',
              prompt: 'Test 2?',
              options: [
                { id: 'a', text: 'Respuesta corta válida de ejemplo' },
                { id: 'b', text: 'Distractor uno de ejemplo válido' },
                { id: 'c', text: 'Distractor dos de ejemplo válido' },
                { id: 'd', text: 'Distractor tres de ejemplo válido' },
              ],
              correctOptionId: 'a',
              feedbackCorrect: 'ok',
              feedbackIncorrect: 'no',
            },
          ],
        },
      ],
    };

    const res = auditQuizAntiHandholding(badQuiz);
    expect(res.errors.length).toBeGreaterThanOrEqual(2);
  });
});

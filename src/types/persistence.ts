import { z } from 'zod';
import { VnMetricDeltaSchema, VnMetricsSchema } from './curriculum';

export const FamilyMasteryStatusSchema = z.enum([
  'unseen',
  'passed',
  'needs_review',
  'remediation_reviewed',
  'mastered',
]);
export type FamilyMasteryStatus = z.infer<typeof FamilyMasteryStatusSchema>;

export const FamilyMasteryRecordSchema = z.object({
  familyId: z.string().min(1),
  classId: z.string().min(1),
  remediationSectionId: z.string().min(1),
  status: FamilyMasteryStatusSchema,
  seenVariantIds: z.array(z.string()),
  passedVariantIds: z.array(z.string()),
  failCount: z.number().int().nonnegative(),
  updatedAt: z.string().min(1),
});
export type FamilyMasteryRecord = z.infer<typeof FamilyMasteryRecordSchema>;

export const QuizAttemptRecordSchema = z.object({
  attemptId: z.string().min(1),
  classId: z.string().min(1),
  timestamp: z.string().min(1),
  scorePercent: z.number().int().min(0).max(100),
  correctCount: z.number().int().nonnegative(),
  totalCount: z.number().int().positive(),
  passed: z.boolean(),
  missedFamilyIds: z.array(z.string()),
  mode: z.enum(['standard', 'retry', 'rescue']),
});
export type QuizAttemptRecord = z.infer<typeof QuizAttemptRecordSchema>;

export const DecisionLedgerEntrySchema = z.object({
  step: z.number().int().positive(),
  nodeId: z.string().min(1),
  sceneTitle: z.string().min(1),
  choiceId: z.string().min(1),
  choiceLabel: z.string().min(1),
  consequenceNote: z.string().min(1),
  deltas: VnMetricDeltaSchema,
  flagsAdded: z.array(z.string()),
  linkedClassId: z.string().min(1),
  linkedSectionId: z.string().min(1),
});
export type DecisionLedgerEntry = z.infer<typeof DecisionLedgerEntrySchema>;

export const VnRunRecordSchema = z.object({
  runId: z.string().min(1),
  vnId: z.string().min(1),
  isPilot: z.boolean(),
  timestamp: z.string().min(1),
  endingId: z.string().min(1),
  finalMetrics: VnMetricsSchema,
  ledger: z.array(DecisionLedgerEntrySchema),
});
export type VnRunRecord = z.infer<typeof VnRunRecordSchema>;

export const PersistedStateV1Schema = z.object({
  schemaVersion: z.literal(1),
  updatedAt: z.string().min(1),
  studyVisitedSections: z.record(z.string(), z.array(z.string())),
  quizAttempts: z.array(QuizAttemptRecordSchema),
  familyMastery: z.record(z.string(), FamilyMasteryRecordSchema),
  vnRuns: z.array(VnRunRecordSchema),
  vnUnlockedEndings: z.record(z.string(), z.array(z.string())),
});
export type PersistedStateV1 = z.infer<typeof PersistedStateV1Schema>;

export const SyncEnvelopeV1Schema = z.object({
  schemaVersion: z.literal(1),
  corpusVersion: z.string().min(1),
  exportedAt: z.string().min(1),
  checksum: z.string().min(1),
  payload: PersistedStateV1Schema,
});
export type SyncEnvelopeV1 = z.infer<typeof SyncEnvelopeV1Schema>;

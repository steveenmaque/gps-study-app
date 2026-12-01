import { z } from 'zod';

export const UnitSchema = z.object({
  id: z.string().min(1),
  code: z.string().min(1),
  title: z.string().min(1),
  deliverable: z.string().min(1),
  summary: z.string().min(1),
});

export const CurriculumNodeSchema = z.object({
  id: z.string().min(1),
  unitId: z.string().min(1),
  kind: z.enum(['class', 'exam_milestone']),
  status: z.enum(['published', 'planned', 'coming_soon']),
  week: z.number().int().positive(),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  sourcePdf: z.string().nullable(),
  slideCount: z.number().int().nonnegative().nullable(),
  simulatorId: z.string().nullable(),
  notes: z.string().optional(),
});

export const SimulatorManifestSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  coveredClassIds: z.array(z.string().min(1)).min(1),
  epilogueId: z.string().optional(),
  status: z.enum(['published', 'planned']),
  isPilot: z.boolean(),
  minDepth: z.number().int().positive(),
  expectedEndings: z.number().int().positive(),
});

export const CurriculumManifestSchema = z.object({
  corpusVersion: z.string().min(1),
  courseTitle: z.string().min(1),
  professor: z.string().min(1),
  term: z.string().min(1),
  framework: z.string().min(1),
  units: z.array(UnitSchema).min(1),
  nodes: z.array(CurriculumNodeSchema).min(1),
  simulators: z.array(SimulatorManifestSchema).min(1),
});

export type UnitMeta = z.infer<typeof UnitSchema>;
export type CurriculumNode = z.infer<typeof CurriculumNodeSchema>;
export type SimulatorMeta = z.infer<typeof SimulatorManifestSchema>;
export type CurriculumManifest = z.infer<typeof CurriculumManifestSchema>;

export const GlossaryEntrySchema = z.object({
  termId: z.string().min(1),
  term: z.string().min(1),
  category: z.enum(['sigla', 'concepto', 'marco', 'metrica', 'rol']),
  tier1Full: z.string().min(1),
  tier2Short: z.string().min(1),
  tier3Whisper: z.string().min(1),
  neutralTranslation: z.string().min(1),
});

export const GlossaryFileSchema = z.object({
  version: z.string().min(1),
  entries: z.array(GlossaryEntrySchema).min(1),
});

export type GlossaryEntry = z.infer<typeof GlossaryEntrySchema>;
export type GlossaryFile = z.infer<typeof GlossaryFileSchema>;

export const DiagramIdSchema = z.enum([
  'hierarchy',
  'value-chain',
  'pmbok-evolution',
  'value-system',
  'principles-wheel',
  'lifecycle-spectrum',
  'stakeholder-matrix',
  'scope-wbs-backlog',
  'cpm-network',
  'budget-risk-layers',
  'execution-qa-loop',
  'contract-risk-spectrum',
  'evm-stress',
  'ccb-change-flow',
  'kanban-dora-flow',
  'hybrid-governance',
]);
export type DiagramId = z.infer<typeof DiagramIdSchema>;

export const MiniExerciseItemSchema = z.object({
  id: z.string().min(1),
  statement: z.string().min(1),
  answer: z.string().min(1),
  rationale: z.string().min(1),
});

export const MiniExerciseSchema = z.object({
  title: z.string().min(1),
  instructions: z.string().min(1),
  choices: z.array(z.string().min(1)).min(2),
  items: z.array(MiniExerciseItemSchema).min(1),
});

export const StudySectionSchema = z.object({
  id: z.string().min(1),
  order: z.number().int().nonnegative(),
  title: z.string().min(1),
  badge: z.string().min(1),
  estimatedMinutes: z.number().int().positive(),
  sourceSlides: z.array(z.number().int().positive()).min(1),
  summaryLead: z.string().min(1),
  explanation: z.array(z.string().min(1)).min(1),
  keyBullets: z
    .array(
      z.object({
        label: z.string().min(1),
        detail: z.string().min(1),
      }),
    )
    .optional(),
  example: z.object({
    project: z.string().min(1),
    title: z.string().min(1),
    body: z.string().min(1),
  }),
  professorMindset: z
    .object({
      title: z.string().min(1),
      standardView: z.string().min(1),
      practicalView: z.string().min(1),
    })
    .optional(),
  diagrams: z.array(DiagramIdSchema),
  miniExercise: MiniExerciseSchema.optional(),
});

export const SixLensSchema = z.object({
  code: z.string().min(1),
  name: z.string().min(1),
  question: z.string().min(1),
  diagnosis: z.string().min(1),
  linkedSectionId: z.string().min(1),
});

export const ClosingCaseSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  sourceSlides: z.array(z.number().int().positive()).min(1),
  context: z.string().min(1),
  whatWentWrong: z.string().min(1),
  sixLenses: z.array(SixLensSchema).min(3),
  takeaways: z.array(z.string().min(1)).min(1),
  linkedSectionIds: z.array(z.string().min(1)).min(1),
});

export const MediaCardSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  durationLabel: z.string().min(1),
  summary: z.string().min(1),
  keyPoints: z.array(z.string().min(1)).min(1),
  optionalUrl: z.string().url().optional(),
});

export const ExcludedSlideSchema = z.object({
  slide: z.number().int().positive(),
  reason: z.enum(['cover', 'agenda', 'divider', 'bibliography', 'duplicate_of']),
  note: z.string().min(1),
});

export const ClassContentSchema = z.object({
  id: z.string().min(1),
  week: z.number().int().positive(),
  unitId: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  sourcePdf: z.string().min(1),
  totalSlides: z.number().int().positive(),
  learningOutcomes: z.array(z.string().min(1)).min(1),
  bridgeIn: z.string().nullable(),
  sections: z.array(StudySectionSchema).min(1),
  closingCase: ClosingCaseSchema,
  bridgeOut: z.string().min(1),
  mediaCards: z.array(MediaCardSchema),
  excludedSlides: z.array(ExcludedSlideSchema),
});

export type StudySection = z.infer<typeof StudySectionSchema>;
export type ClosingCase = z.infer<typeof ClosingCaseSchema>;
export type MediaCard = z.infer<typeof MediaCardSchema>;
export type ClassContent = z.infer<typeof ClassContentSchema>;

export const QuizOptionSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
});

export const QuizVariantSchema = z.object({
  variantId: z.string().min(1),
  prompt: z.string().min(1),
  options: z.array(QuizOptionSchema).length(4),
  correctOptionId: z.string().min(1),
  feedbackCorrect: z.string().min(1),
  feedbackIncorrect: z.string().min(1),
});

export const QuestionFamilySchema = z.object({
  familyId: z.string().min(1),
  topicLabel: z.string().min(1),
  remediationSectionId: z.string().min(1),
  sourceSlides: z.array(z.number().int().positive()).min(1),
  variants: z.array(QuizVariantSchema).min(2),
});

export const ClassQuizSchema = z.object({
  classId: z.string().min(1),
  passingPercent: z.number().int().min(50).max(100),
  sessionSize: z.number().int().positive(),
  families: z.array(QuestionFamilySchema).min(1),
});

export type QuizOption = z.infer<typeof QuizOptionSchema>;
export type QuizVariant = z.infer<typeof QuizVariantSchema>;
export type QuestionFamily = z.infer<typeof QuestionFamilySchema>;
export type ClassQuiz = z.infer<typeof ClassQuizSchema>;

export const VnMetricsSchema = z.object({
  valor: z.number().int().min(0).max(100),
  cronograma: z.number().int().min(0).max(100),
  presupuestoRiesgo: z.number().int().min(0).max(100),
  confianza: z.number().int().min(0).max(100),
});

export const VnMetricDeltaSchema = z.object({
  valor: z.number().int(),
  cronograma: z.number().int(),
  presupuestoRiesgo: z.number().int(),
  confianza: z.number().int(),
});

export const VnChoiceSchema = z.object({
  choiceId: z.string().min(1),
  label: z.string().min(1),
  deltas: VnMetricDeltaSchema,
  flagsAdded: z.array(z.string()),
  linkedClassId: z.string().min(1),
  linkedSectionId: z.string().min(1),
  consequenceNote: z.string().min(1),
  nextNodeId: z.string().nullable(),
});

export const VnConditionalNarrativeSchema = z.object({
  requiredFlags: z.array(z.string()).min(1),
  text: z.string().min(1),
});

export const VnNodeSchema = z.object({
  id: z.string().min(1),
  step: z.number().int().positive(),
  sceneTitle: z.string().min(1),
  background: z.enum(['office', 'crisis', 'board', 'server', 'contract', 'warroom', 'retro']),
  speaker: z.string().min(1),
  expression: z.enum(['neutral', 'happy', 'stressed', 'alert']),
  narrative: z.string().min(1),
  conditionalNarratives: z.array(VnConditionalNarrativeSchema).optional(),
  choices: z.array(VnChoiceSchema).length(3),
});

export const VnEndingConditionSchema = z.object({
  minValor: z.number().int().optional(),
  maxValor: z.number().int().optional(),
  minConfianza: z.number().int().optional(),
  minPresupuestoRiesgo: z.number().int().optional(),
  minAverage: z.number().int().optional(),
  maxAverage: z.number().int().optional(),
  requiredFlags: z.array(z.string()).optional(),
  forbiddenFlags: z.array(z.string()).optional(),
});

export const VnEndingSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  tone: z.enum(['success', 'mixed', 'warning', 'critical']),
  badge: z.string().min(1),
  summary: z.string().min(1),
  pmbokLesson: z.string().min(1),
  condition: VnEndingConditionSchema,
});

export const VisualNovelGraphSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  isPilot: z.boolean(),
  minDepth: z.number().int().positive(),
  expectedEndings: z.number().int().positive(),
  coveredClassIds: z.array(z.string().min(1)).min(1),
  initialMetrics: VnMetricsSchema,
  startNodeId: z.string().min(1),
  nodes: z.array(VnNodeSchema).min(1),
  endings: z.array(VnEndingSchema).min(1),
  fallbackEndingId: z.string().min(1),
});

export type VnMetrics = z.infer<typeof VnMetricsSchema>;
export type VnMetricDelta = z.infer<typeof VnMetricDeltaSchema>;
export type VnChoice = z.infer<typeof VnChoiceSchema>;
export type VnNode = z.infer<typeof VnNodeSchema>;
export type VnEnding = z.infer<typeof VnEndingSchema>;
export type VisualNovelGraph = z.infer<typeof VisualNovelGraphSchema>;

import { AlertCircle, CheckCircle2, ChevronLeft, Lock, RefreshCw, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { NeutralRichText } from '@/components/GlossaryText';
import { RemediationSheet } from '@/components/RemediationSheet';
import {
  buildQuizSession,
  evaluateQuizAttempt,
  getFamiliesRequiringRemediation,
  type ActiveQuizSession,
  type EvaluatedQuizResult,
} from '@/engines/assessmentEngine';
import type { CompiledClassGlossary } from '@/engines/glossaryCompiler';
import type { ClassContent, ClassQuiz, GlossaryEntry } from '@/types/curriculum';
import type { FamilyMasteryRecord, QuizAttemptRecord } from '@/types/persistence';

interface QuizViewProps {
  classContent: ClassContent;
  quiz: ClassQuiz;
  compiledGlossary: CompiledClassGlossary;
  familyMastery: Record<string, FamilyMasteryRecord>;
  lastAttempt?: QuizAttemptRecord;
  initialMode?: 'standard' | 'retry' | 'rescue';
  rescueFamilyIds?: string[];
  onSelectNeutralTerm: (entry: GlossaryEntry) => void;
  onSelectStudyTerm: (entry: GlossaryEntry) => void;
  onSubmitAttempt: (result: EvaluatedQuizResult) => void;
  onConfirmRemediation: (familyIds: string[]) => void;
  onFocusChange: (inFocus: boolean) => void;
  onBackToStudy: () => void;
}

export function QuizView({
  classContent,
  quiz,
  compiledGlossary,
  familyMastery,
  lastAttempt,
  initialMode = 'standard',
  rescueFamilyIds,
  onSelectNeutralTerm,
  onSelectStudyTerm,
  onSubmitAttempt,
  onConfirmRemediation,
  onFocusChange,
  onBackToStudy,
}: QuizViewProps) {
  const lockedFamilies = useMemo(
    () => getFamiliesRequiringRemediation(classContent.id, familyMastery),
    [classContent.id, familyMastery],
  );

  const [session, setSession] = useState<ActiveQuizSession | null>(() => {
    if (initialMode === 'rescue' && rescueFamilyIds && rescueFamilyIds.length > 0) {
      return buildQuizSession(quiz, familyMastery, 'rescue', rescueFamilyIds, `${Date.now()}`);
    }
    return null;
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [lastEval, setLastEval] = useState<EvaluatedQuizResult | null>(null);
  const [activeRemediationFamilyId, setActiveRemediationFamilyId] = useState<string | null>(null);

  const startSession = (mode: 'standard' | 'retry', targetIds?: string[]) => {
    const next = buildQuizSession(quiz, familyMastery, mode, targetIds, `${Date.now()}`);
    setSession(next);
    setCurrentIndex(0);
    setAnswers({});
    setLastEval(null);
    onFocusChange(true);
  };

  // Pre-start or Final Summary / Detailed Review / Remediation Gate Screen
  if (!session || lastEval) {
    const isFailedAttempt = lastEval
      ? !lastEval.attempt.passed
      : lastAttempt
        ? !lastAttempt.passed
        : false;
    const hasPendingLocks = lockedFamilies.length > 0;
    const retryTargetIds = Array.from(
      new Set([
        ...lockedFamilies.map((f) => f.familyId),
        ...(lastEval?.attempt.missedFamilyIds ?? lastAttempt?.missedFamilyIds ?? []),
      ]),
    );

    const activeRemFamily = activeRemediationFamilyId
      ? quiz.families.find((f) => f.familyId === activeRemediationFamilyId)
      : null;
    const activeSection = activeRemFamily
      ? classContent.sections.find((s) => s.id === activeRemFamily.remediationSectionId) ?? null
      : null;
    const activeClosingCase =
      activeRemFamily && activeRemFamily.remediationSectionId === classContent.closingCase.id
        ? classContent.closingCase
        : null;

    return (
      <div className="space-y-4">
        {lastEval ? (
          <section className="rounded-2xl border border-slate-700 bg-slate-900 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  lastEval.attempt.passed
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-700/60'
                    : 'bg-amber-950 text-amber-300 border border-amber-700/60'
                }`}
              >
                {lastEval.attempt.passed ? '¡Clase Dominada!' : 'Requiere Remediación'}
              </span>
              <span className="text-xl font-extrabold font-mono text-slate-100">
                {lastEval.attempt.scorePercent}%
              </span>
            </div>

            <p className="text-sm text-slate-300">
              Acertaste {lastEval.attempt.correctCount} de {lastEval.attempt.totalCount} ítems
              (mínimo aprobatorio: {quiz.passingPercent}%).
            </p>

            {lastEval.attempt.missedFamilyIds.length > 0 && (
              <p className="text-xs text-amber-300">
                Se registraron {lastEval.attempt.missedFamilyIds.length} conceptos en tu Banco de
                Preguntas Falladas para repaso y graduación con variantes distintas.
              </p>
            )}
          </section>
        ) : (
          <section className="rounded-2xl border border-slate-700 bg-slate-900 p-4 space-y-2.5">
            <h2 className="text-base font-bold text-slate-100">
              Evaluación Nivel A · {classContent.title}
            </h2>
            <p className="text-sm text-slate-300">
              {quiz.sessionSize} ítems conceptuales sin ayudas ni pistas visuales. Todas las
              respuestas se comprueban al finalizar la evaluación completa.
            </p>
            {lastAttempt && (
              <p className="text-xs text-slate-400">
                Último intento:{' '}
                <strong className="text-slate-200">{lastAttempt.scorePercent}%</strong> (
                {lastAttempt.correctCount}/{lastAttempt.totalCount})
              </p>
            )}
          </section>
        )}

        {/* Remediation Gate if any family needs_review */}
        {hasPendingLocks && (
          <section className="rounded-2xl border border-amber-700/70 bg-amber-950/25 p-4 space-y-3">
            <div className="flex items-start gap-2">
              <Lock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-amber-200">
                  Candado de reintento activo ({lockedFamilies.length}{' '}
                  {lockedFamilies.length === 1 ? 'tema fallado' : 'temas fallados'})
                </h3>
                <p className="text-xs text-slate-300">
                  Para desbloquear variantes nuevas, abre y confirma la lectura de cada micro-tarjeta
                  pendiente:
                </p>
              </div>
            </div>

            <div className="space-y-2">
              {lockedFamilies.map((rec) => {
                const fam = quiz.families.find((f) => f.familyId === rec.familyId);
                return (
                  <button
                    key={rec.familyId}
                    type="button"
                    onClick={() => setActiveRemediationFamilyId(rec.familyId)}
                    className="w-full min-h-[48px] flex items-center justify-between gap-2 rounded-xl border border-amber-700/60 bg-slate-900 px-3.5 py-2.5 text-left hover:bg-slate-800"
                  >
                    <div>
                      <p className="text-xs font-bold text-amber-300">Repasar tema fallado</p>
                      <p className="text-sm font-medium text-slate-100">
                        {fam?.topicLabel ?? rec.familyId}
                      </p>
                    </div>
                    <span className="rounded-lg bg-amber-500/20 px-2.5 py-1 text-xs font-bold text-amber-300">
                      Abrir
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Action Buttons */}
        <div className="space-y-2.5">
          {hasPendingLocks ? (
            <button
              type="button"
              disabled
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-slate-800 px-4 text-sm font-bold text-slate-400 cursor-not-allowed"
            >
              <Lock className="w-4 h-4" />
              Repasa {lockedFamilies.length}{' '}
              {lockedFamilies.length === 1 ? 'tema fallado' : 'temas fallados'} para reintentar
            </button>
          ) : isFailedAttempt || (lastAttempt && !lastAttempt.passed && retryTargetIds.length > 0) ? (
            <button
              type="button"
              onClick={() =>
                startSession(
                  'retry',
                  retryTargetIds.length > 0 ? retryTargetIds : undefined,
                )
              }
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 text-sm font-bold text-slate-950 hover:bg-emerald-400"
            >
              <RefreshCw className="w-4 h-4" />
              Reintentar con variantes nuevas ({retryTargetIds.length || quiz.sessionSize} ítems)
            </button>
          ) : (
            <button
              type="button"
              onClick={() => startSession('standard')}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 text-sm font-bold text-slate-950 hover:bg-sky-400"
            >
              <ShieldCheck className="w-4 h-4" />
              {lastEval || lastAttempt
                ? 'Nueva evaluación completa (10 ítems)'
                : 'Iniciar evaluación (10 ítems)'}
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onFocusChange(false);
              onBackToStudy();
            }}
            className="w-full min-h-[44px] rounded-xl border border-slate-700 bg-slate-900 px-4 text-xs font-semibold text-slate-300 hover:bg-slate-800"
          >
            Volver a lectura de clase
          </button>
        </div>

        {/* Full Deferred Question-by-Question Review at the end */}
        {lastEval && session && (
          <section className="rounded-2xl border border-slate-700 bg-slate-900 p-4 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-sky-300">
              Revisión detallada de respuestas
            </h3>
            <div className="space-y-3">
              {lastEval.itemResults.map((res, idx) => {
                const quizItem = session.items.find((it) => it.familyId === res.familyId);
                const selectedOpt = quizItem?.shuffledOptions.find(
                  (o) => o.id === res.selectedOptionId,
                );
                const correctOpt = quizItem?.shuffledOptions.find(
                  (o) => o.id === res.correctOptionId,
                );
                return (
                  <div
                    key={res.familyId}
                    className={`rounded-xl border p-3.5 space-y-1.5 text-xs ${
                      res.isCorrect
                        ? 'border-emerald-800/70 bg-emerald-950/20'
                        : 'border-rose-800/70 bg-rose-950/20'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-bold">
                        {res.isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-rose-400" />
                        )}
                        <span className={res.isCorrect ? 'text-emerald-300' : 'text-rose-300'}>
                          Ítem {idx + 1} · {res.topicLabel}
                        </span>
                      </span>
                      <span className="text-slate-400">
                        Diap. {quizItem?.sourceSlides.join(', ')}
                      </span>
                    </div>
                    {quizItem && (
                      <p className="text-slate-200 font-medium">
                        <NeutralRichText
                          text={quizItem.variant.prompt}
                          onSelectTerm={onSelectNeutralTerm}
                        />
                      </p>
                    )}
                    {!res.isCorrect && selectedOpt && (
                      <p className="text-rose-300">
                        Tu elección:{' '}
                        <NeutralRichText text={selectedOpt.text} onSelectTerm={onSelectNeutralTerm} />
                      </p>
                    )}
                    {correctOpt && (
                      <p className="text-emerald-300">
                        Respuesta correcta:{' '}
                        <NeutralRichText text={correctOpt.text} onSelectTerm={onSelectNeutralTerm} />
                      </p>
                    )}
                    <p className="text-slate-300">{res.feedback}</p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <RemediationSheet
          section={activeSection}
          closingCase={activeClosingCase}
          compiledGlossary={compiledGlossary}
          isAlreadyReviewed={
            activeRemediationFamilyId
              ? familyMastery[activeRemediationFamilyId]?.status !== 'needs_review'
              : false
          }
          onSelectTerm={onSelectStudyTerm}
          onConfirmReviewed={() => {
            if (activeRemediationFamilyId) {
              onConfirmRemediation([activeRemediationFamilyId]);
            }
            setActiveRemediationFamilyId(null);
          }}
          onClose={() => setActiveRemediationFamilyId(null)}
        />
      </div>
    );
  }

  // Active Blind Quiz Question Screen (no spoilers until final submit)
  const item = session.items[currentIndex]!;
  const selectedId = answers[item.familyId];
  const isLast = currentIndex === session.items.length - 1;
  const answeredCount = session.items.filter((it) => Boolean(answers[it.familyId])).length;

  const handleNextOrFinish = () => {
    if (!isLast) {
      setCurrentIndex((i) => i + 1);
      return;
    }
    const evaluated = evaluateQuizAttempt(session, answers, familyMastery);
    setLastEval(evaluated);
    onSubmitAttempt(evaluated);
    onFocusChange(false);
  };

  return (
    <div className="space-y-4">
      {/* Progress bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>
            Pregunta {currentIndex + 1} de {session.items.length}
          </span>
          <span>
            {answeredCount}/{session.items.length} respondidas
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-sky-400 transition-all"
            style={{ width: `${((currentIndex + 1) / session.items.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Prompt + Uniform Unboxed Options */}
      <div className="rounded-2xl border border-slate-700 bg-slate-900 p-4 space-y-4">
        <p className="text-base font-medium leading-relaxed text-slate-100">
          <NeutralRichText text={item.variant.prompt} onSelectTerm={onSelectNeutralTerm} />
        </p>

        <div className="space-y-2.5">
          {item.shuffledOptions.map((opt, oIdx) => {
            const isSelected = selectedId === opt.id;
            const btnStyle = isSelected
              ? 'border-sky-400 bg-sky-950/40 text-slate-100'
              : 'border-slate-700 bg-slate-950/60 text-slate-200 hover:border-slate-500';

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAnswers((prev) => ({ ...prev, [item.familyId]: opt.id }))}
                className={`w-full min-h-[52px] rounded-xl border p-3 text-left text-sm leading-snug transition-colors flex items-start gap-2.5 ${btnStyle}`}
              >
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-800 text-xs font-bold text-slate-300">
                  {String.fromCharCode(65 + oIdx)}
                </span>
                <span className="flex-1">
                  <NeutralRichText text={opt.text} onSelectTerm={onSelectNeutralTerm} />
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-[11px] text-slate-500">
          Toca cualquier término en inglés si necesitas consultar su traducción literal. Las
          respuestas se comprueban al finalizar.
        </p>
      </div>

      {/* Footer navigation */}
      <div className="flex items-center gap-2.5">
        {currentIndex > 0 && (
          <button
            type="button"
            onClick={() => setCurrentIndex((i) => i - 1)}
            className="min-h-[48px] inline-flex items-center justify-center gap-1 rounded-xl border border-slate-700 bg-slate-900 px-3.5 text-xs font-bold text-slate-300 hover:bg-slate-800"
          >
            <ChevronLeft className="w-4 h-4" />
            Anterior
          </button>
        )}
        <button
          type="button"
          disabled={!selectedId}
          onClick={handleNextOrFinish}
          className="flex-1 min-h-[48px] rounded-xl bg-sky-500 px-4 text-sm font-bold text-slate-950 disabled:bg-slate-800 disabled:text-slate-500 hover:bg-sky-400"
        >
          {isLast ? 'Finalizar y comprobar respuestas' : 'Siguiente pregunta'}
        </button>
      </div>
    </div>
  );
}

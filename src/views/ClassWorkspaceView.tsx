import { ArrowLeft, BookOpen, CheckSquare } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { compileClassGlossaryTiers } from '@/engines/glossaryCompiler';
import { getGlossaryMap, loadClassContent, loadClassQuiz } from '@/engines/dataLoader';
import type { EvaluatedQuizResult } from '@/engines/assessmentEngine';
import type { ClassContent, ClassQuiz, GlossaryEntry } from '@/types/curriculum';
import type { PersistedStateV1 } from '@/types/persistence';
import { QuizView } from './QuizView';
import { StudyReader } from './StudyReader';

interface ClassWorkspaceViewProps {
  classId: string;
  initialTab: 'study' | 'quiz';
  rescueMode?: boolean;
  rescueFamilyIds?: string[];
  state: PersistedStateV1;
  onNavigate: (hash: string) => void;
  onMarkSectionVisited: (classId: string, sectionId: string) => void;
  onSubmitQuizAttempt: (result: EvaluatedQuizResult) => void;
  onConfirmRemediation: (familyIds: string[]) => void;
  onSelectGlossaryTerm: (entry: GlossaryEntry, mode: 'study' | 'neutral') => void;
  onFocusChange: (inFocus: boolean) => void;
}

export function ClassWorkspaceView({
  classId,
  initialTab,
  rescueMode = false,
  rescueFamilyIds,
  state,
  onNavigate,
  onMarkSectionVisited,
  onSubmitQuizAttempt,
  onConfirmRemediation,
  onSelectGlossaryTerm,
  onFocusChange,
}: ClassWorkspaceViewProps) {
  const [tab, setTab] = useState<'study' | 'quiz'>(initialTab);
  const [classContent, setClassContent] = useState<ClassContent | null>(null);
  const [quiz, setQuiz] = useState<ClassQuiz | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    let cancelled = false;
    setLoadError(null);
    Promise.all([loadClassContent(classId), loadClassQuiz(classId)])
      .then(([cls, qz]) => {
        if (!cancelled) {
          setClassContent(cls);
          setQuiz(qz);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setLoadError(err instanceof Error ? err.message : 'Error cargando clase');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [classId]);

  const compiledGlossary = useMemo(() => {
    if (!classContent) return new Map();
    return compileClassGlossaryTiers(classContent, getGlossaryMap());
  }, [classContent]);

  if (loadError) {
    return (
      <div className="rounded-2xl border border-rose-700/70 bg-slate-900 p-4 space-y-3">
        <p className="text-sm font-bold text-rose-300">{loadError}</p>
        <button
          type="button"
          onClick={() => onNavigate('#/')}
          className="min-h-[44px] rounded-xl bg-slate-800 px-4 text-xs font-bold text-slate-200"
        >
          Volver a Ruta
        </button>
      </div>
    );
  }

  if (!classContent || !quiz) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center text-sm text-slate-400">
        Cargando contenido de clase...
      </div>
    );
  }

  const visited = state.studyVisitedSections[classId] ?? [];
  const lastAttempt = [...state.quizAttempts]
    .reverse()
    .find((a) => a.classId === classId);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            onFocusChange(false);
            onNavigate('#/');
          }}
          className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 text-xs font-semibold text-slate-300 hover:bg-slate-800"
        >
          <ArrowLeft className="w-4 h-4" />
          Ruta
        </button>

        <div className="inline-flex rounded-xl border border-slate-700 bg-slate-900 p-1">
          <button
            type="button"
            onClick={() => {
              onFocusChange(false);
              setTab('study');
              onNavigate(`#/clase/${classId}`);
            }}
            className={`min-h-[38px] inline-flex items-center gap-1.5 rounded-lg px-3 text-xs font-bold ${
              tab === 'study' ? 'bg-sky-500 text-slate-950' : 'text-slate-300'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Estudio
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('quiz');
              onNavigate(`#/clase/${classId}/practica`);
            }}
            className={`min-h-[38px] inline-flex items-center gap-1.5 rounded-lg px-3 text-xs font-bold ${
              tab === 'quiz' ? 'bg-sky-500 text-slate-950' : 'text-slate-300'
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" />
            Práctica Nivel A
          </button>
        </div>
      </div>

      {tab === 'study' ? (
        <StudyReader
          classContent={classContent}
          compiledGlossary={compiledGlossary}
          visitedSectionIds={visited}
          onMarkSectionVisited={(secId) => onMarkSectionVisited(classId, secId)}
          onSelectTerm={(entry) => onSelectGlossaryTerm(entry, 'study')}
          onGoToPractice={() => {
            setTab('quiz');
            onNavigate(`#/clase/${classId}/practica`);
          }}
        />
      ) : (
        <QuizView
          classContent={classContent}
          quiz={quiz}
          compiledGlossary={compiledGlossary}
          familyMastery={state.familyMastery}
          lastAttempt={lastAttempt}
          initialMode={rescueMode ? 'rescue' : 'standard'}
          rescueFamilyIds={rescueFamilyIds}
          onSelectNeutralTerm={(entry) => onSelectGlossaryTerm(entry, 'neutral')}
          onSelectStudyTerm={(entry) => onSelectGlossaryTerm(entry, 'study')}
          onSubmitAttempt={onSubmitQuizAttempt}
          onConfirmRemediation={onConfirmRemediation}
          onFocusChange={onFocusChange}
          onBackToStudy={() => {
            setTab('study');
            onNavigate(`#/clase/${classId}`);
          }}
        />
      )}
    </div>
  );
}

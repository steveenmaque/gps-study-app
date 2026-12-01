import { useCallback, useEffect, useState } from 'react';
import type { NavTab } from '@/components/BottomNav';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { GlossaryPopover } from '@/components/GlossaryPopover';
import { LayoutShell } from '@/components/LayoutShell';
import {
  getRescueBankFamilies,
  markRemediationReviewed,
  type EvaluatedQuizResult,
} from '@/engines/assessmentEngine';
import {
  loadPersistedState,
  savePersistedState,
  savePreImportBackup,
} from '@/engines/storageSync';
import type { GlossaryEntry } from '@/types/curriculum';
import type { PersistedStateV1, VnRunRecord } from '@/types/persistence';
import { ClassWorkspaceView } from '@/views/ClassWorkspaceView';
import { ProgresoView } from '@/views/ProgresoView';
import { RepasoView } from '@/views/RepasoView';
import { RutaView } from '@/views/RutaView';
import { SimulatorHubView } from '@/views/SimulatorHubView';
import { VnPlayerView } from '@/views/VnPlayerView';

type ParsedRoute =
  | { view: 'ruta' }
  | { view: 'class'; classId: string; tab: 'study' | 'quiz' }
  | { view: 'repaso' }
  | { view: 'simulador' }
  | { view: 'vn'; vnId: string }
  | { view: 'progreso' };

function parseHash(hash: string): ParsedRoute {
  const clean = hash.replace(/^#/, '') || '/';
  if (clean === '/' || clean === '/ruta') return { view: 'ruta' };
  if (clean === '/repaso') return { view: 'repaso' };
  if (clean === '/simulador') return { view: 'simulador' };
  if (clean === '/progreso') return { view: 'progreso' };

  const vnMatch = clean.match(/^\/simulador\/([a-z0-9-]+)$/);
  if (vnMatch?.[1]) return { view: 'vn', vnId: vnMatch[1] };

  const quizMatch = clean.match(/^\/clase\/([a-z0-9-]+)\/practica$/);
  if (quizMatch?.[1]) return { view: 'class', classId: quizMatch[1], tab: 'quiz' };

  const classMatch = clean.match(/^\/clase\/([a-z0-9-]+)$/);
  if (classMatch?.[1]) return { view: 'class', classId: classMatch[1], tab: 'study' };

  return { view: 'ruta' };
}

function AppContent() {
  const [hash, setHash] = useState<string>(() => window.location.hash || '#/');
  const [initialLoad] = useState(() => loadPersistedState());
  const [persisted, setPersisted] = useState<PersistedStateV1>(initialLoad.state);
  const [storageWarning, setStorageWarning] = useState<string | null>(initialLoad.warningMessage);
  const [inFocusMode, setInFocusMode] = useState(false);
  const [rescueContext, setRescueContext] = useState<{
    classId: string;
    familyIds: string[];
  } | null>(null);
  const [popoverState, setPopoverState] = useState<{
    entry: GlossaryEntry | null;
    mode: 'study' | 'neutral';
  }>({ entry: null, mode: 'study' });

  useEffect(() => {
    const onHashChange = () => {
      setHash(window.location.hash || '#/');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((nextHash: string) => {
    if (window.location.hash === nextHash) {
      setHash(nextHash);
    } else {
      window.location.hash = nextHash;
    }
  }, []);

  const updateState = useCallback((updater: (prev: PersistedStateV1) => PersistedStateV1) => {
    setPersisted((prev) => {
      const next = updater(prev);
      const res = savePersistedState(next);
      if (!res.savedToDisk && res.errorMessage) {
        setStorageWarning(res.errorMessage);
      }
      return next;
    });
  }, []);

  const handleMarkSectionVisited = useCallback(
    (classId: string, sectionId: string) => {
      updateState((prev) => {
        const current = new Set(prev.studyVisitedSections[classId] ?? []);
        current.add(sectionId);
        return {
          ...prev,
          updatedAt: new Date().toISOString(),
          studyVisitedSections: {
            ...prev.studyVisitedSections,
            [classId]: Array.from(current),
          },
        };
      });
    },
    [updateState],
  );

  const handleSubmitQuizAttempt = useCallback(
    (result: EvaluatedQuizResult) => {
      setRescueContext(null);
      updateState((prev) => ({
        ...prev,
        updatedAt: result.attempt.timestamp,
        quizAttempts: [...prev.quizAttempts, result.attempt],
        familyMastery: result.updatedMastery,
      }));
    },
    [updateState],
  );

  const handleConfirmRemediation = useCallback(
    (familyIds: string[]) => {
      updateState((prev) => ({
        ...prev,
        updatedAt: new Date().toISOString(),
        familyMastery: markRemediationReviewed(prev.familyMastery, familyIds),
      }));
    },
    [updateState],
  );

  const handleSaveVnRun = useCallback(
    (run: VnRunRecord) => {
      updateState((prev) => {
        const unlocked = new Set(prev.vnUnlockedEndings[run.vnId] ?? []);
        unlocked.add(run.endingId);
        return {
          ...prev,
          updatedAt: run.timestamp,
          vnRuns: [...prev.vnRuns, run],
          vnUnlockedEndings: {
            ...prev.vnUnlockedEndings,
            [run.vnId]: Array.from(unlocked),
          },
        };
      });
    },
    [updateState],
  );

  const handleReplaceState = useCallback(
    (next: PersistedStateV1) => {
      savePreImportBackup(persisted);
      const res = savePersistedState(next);
      if (!res.savedToDisk && res.errorMessage) {
        setStorageWarning(res.errorMessage);
      }
      setPersisted(next);
    },
    [persisted],
  );

  const route = parseHash(hash);
  const rescueCount = getRescueBankFamilies(persisted.familyMastery).length;

  let activeTab: NavTab = 'ruta';
  if (route.view === 'repaso') activeTab = 'repaso';
  else if (route.view === 'simulador' || route.view === 'vn') activeTab = 'simulador';
  else if (route.view === 'progreso') activeTab = 'progreso';

  const hideBottomNav = inFocusMode || route.view === 'vn';

  return (
    <LayoutShell
      activeTab={activeTab}
      hideBottomNav={hideBottomNav}
      rescueCount={rescueCount}
      storageWarning={storageWarning}
      onNavigate={(target) => {
        setInFocusMode(false);
        setRescueContext(null);
        navigate(target);
      }}
    >
      {route.view === 'ruta' && <RutaView state={persisted} onNavigate={navigate} />}

      {route.view === 'class' && (
        <ClassWorkspaceView
          classId={route.classId}
          initialTab={route.tab}
          rescueMode={rescueContext?.classId === route.classId}
          rescueFamilyIds={rescueContext?.familyIds}
          state={persisted}
          onNavigate={navigate}
          onMarkSectionVisited={handleMarkSectionVisited}
          onSubmitQuizAttempt={handleSubmitQuizAttempt}
          onConfirmRemediation={handleConfirmRemediation}
          onSelectGlossaryTerm={(entry, mode) => setPopoverState({ entry, mode })}
          onFocusChange={setInFocusMode}
        />
      )}

      {route.view === 'repaso' && (
        <RepasoView
          state={persisted}
          onStartRescue={(classId, familyIds) => {
            setRescueContext({ classId, familyIds });
            setInFocusMode(true);
            navigate(`#/clase/${classId}/practica`);
          }}
        />
      )}

      {route.view === 'simulador' && (
        <SimulatorHubView state={persisted} onNavigate={navigate} />
      )}

      {route.view === 'vn' && (
        <VnPlayerView
          vnId={route.vnId}
          onSelectNeutralTerm={(entry) => setPopoverState({ entry, mode: 'neutral' })}
          onSaveRun={handleSaveVnRun}
          onExit={(target) => {
            setInFocusMode(false);
            navigate(target);
          }}
        />
      )}

      {route.view === 'progreso' && (
        <ProgresoView state={persisted} onReplaceState={handleReplaceState} />
      )}

      <GlossaryPopover
        entry={popoverState.entry}
        mode={popoverState.mode}
        onClose={() => setPopoverState({ entry: null, mode: 'study' })}
      />
    </LayoutShell>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
export default App;

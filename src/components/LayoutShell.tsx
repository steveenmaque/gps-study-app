import { AlertTriangle, BookMarked } from 'lucide-react';
import type { ReactNode } from 'react';
import { BottomNav, type NavTab } from './BottomNav';

interface LayoutShellProps {
  activeTab: NavTab;
  hideBottomNav?: boolean;
  rescueCount: number;
  storageWarning: string | null;
  onNavigate: (hash: string) => void;
  children: ReactNode;
}

export function LayoutShell({
  activeTab,
  hideBottomNav = false,
  rescueCount,
  storageWarning,
  onNavigate,
  children,
}: LayoutShellProps) {
  return (
    <div className="min-h-screen bg-[#0F172A] text-[#E2E8F0] flex flex-col">
      <header className="sticky top-0 z-20 border-b border-slate-800/90 bg-[#0F172A]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
          <button
            type="button"
            onClick={() => onNavigate('#/')}
            className="flex items-center gap-2 text-left min-h-[44px]"
          >
            <BookMarked className="w-5 h-5 text-sky-400 shrink-0" />
            <div>
              <p className="text-sm font-bold leading-tight text-slate-100">
                Guía GPS · PMBOK® 8
              </p>
              <p className="text-[11px] text-slate-400 leading-tight">
                UNMSM · Piloto Clase 1
              </p>
            </div>
          </button>

          <span className="rounded-full border border-sky-700/60 bg-sky-950/60 px-2.5 py-1 text-[11px] font-semibold text-sky-300">
            100 % Offline
          </span>
        </div>
      </header>

      {storageWarning && (
        <div className="mx-auto w-full max-w-2xl px-4 pt-3">
          <div className="flex items-start gap-2 rounded-xl border border-amber-700/70 bg-amber-950/40 p-3 text-xs text-amber-200">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
            <span>{storageWarning}</span>
          </div>
        </div>
      )}

      <main className={`mx-auto w-full max-w-2xl flex-1 px-4 py-4 ${hideBottomNav ? 'pb-8' : 'pb-24'}`}>
        {children}
      </main>

      {!hideBottomNav && (
        <BottomNav activeTab={activeTab} rescueCount={rescueCount} onNavigate={onNavigate} />
      )}
    </div>
  );
}

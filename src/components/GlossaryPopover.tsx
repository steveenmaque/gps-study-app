import { BookOpen, X } from 'lucide-react';
import type { GlossaryEntry } from '@/types/curriculum';

interface GlossaryPopoverProps {
  entry: GlossaryEntry | null;
  mode: 'study' | 'neutral';
  onClose: () => void;
}

export function GlossaryPopover({ entry, mode, onClose }: GlossaryPopoverProps) {
  if (!entry) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/80 p-3"
      role="dialog"
      aria-modal="true"
      aria-label={`Diccionario: ${entry.term}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-4 shadow-2xl space-y-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-sky-400 shrink-0" />
            <div>
              <h4 className="text-base font-bold text-slate-100">{entry.term}</h4>
              <p className="text-[11px] uppercase tracking-wider text-slate-400">
                {mode === 'neutral' ? 'Diccionario neutro (traducción literal)' : `Glosario · ${entry.category}`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar diccionario"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {mode === 'neutral' ? (
          <div className="rounded-xl border border-slate-700/80 bg-slate-950/60 p-3">
            <p className="text-xs text-slate-400 mb-1">Traducción literal al español:</p>
            <p className="text-base font-medium text-slate-100">{entry.neutralTranslation}</p>
          </div>
        ) : (
          <div className="space-y-2 text-sm">
            <div className="rounded-xl border border-sky-800/50 bg-sky-950/30 p-3">
              <p className="text-xs font-semibold text-sky-300 mb-1">Explicación completa</p>
              <p className="text-slate-200">{entry.tier1Full}</p>
            </div>
            <div className="rounded-xl border border-slate-700/70 bg-slate-950/50 p-2.5 text-xs text-slate-300">
              <span className="font-semibold text-slate-200">Recordatorio corto: </span>
              {entry.tier2Short}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

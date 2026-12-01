import { X } from 'lucide-react';
import { useState, type ReactNode } from 'react';

interface DiagramModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function DiagramModal({ title, onClose, children }: DiagramModalProps) {
  const [zoom, setZoom] = useState(1);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Diagrama ampliado: ${title}`}
    >
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <h3 className="text-sm font-semibold text-slate-100 truncate">{title}</h3>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
            className="min-h-[44px] min-w-[44px] rounded-lg border border-slate-700 bg-slate-900 px-3 text-sm font-semibold text-slate-200"
          >
            −
          </button>
          <span className="text-xs font-mono text-slate-400 w-12 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))))}
            className="min-h-[44px] min-w-[44px] rounded-lg border border-slate-700 bg-slate-900 px-3 text-sm font-semibold text-slate-200"
          >
            +
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar diagrama"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg bg-slate-800 text-slate-100 hover:bg-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto py-4">
        <div
          style={{ width: `${zoom * 100}%`, minWidth: '100%' }}
          className="mx-auto max-w-2xl transition-all"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

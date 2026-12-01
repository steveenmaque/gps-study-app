import { CheckCircle2, X } from 'lucide-react';
import type { CompiledClassGlossary } from '@/engines/glossaryCompiler';
import type { ClosingCase, GlossaryEntry, StudySection } from '@/types/curriculum';
import { DiagramCard } from './diagrams/DiagramRegistry';
import { StudyRichText } from './GlossaryText';

interface RemediationSheetProps {
  section: StudySection | null;
  closingCase: ClosingCase | null;
  compiledGlossary: CompiledClassGlossary;
  isAlreadyReviewed: boolean;
  onSelectTerm: (entry: GlossaryEntry) => void;
  onConfirmReviewed: () => void;
  onClose: () => void;
}

export function RemediationSheet({
  section,
  closingCase,
  compiledGlossary,
  isAlreadyReviewed,
  onSelectTerm,
  onConfirmReviewed,
  onClose,
}: RemediationSheetProps) {
  if (!section && !closingCase) return null;

  const title = section ? section.title : closingCase!.title;
  const badge = section
    ? section.badge
    : `Diapositivas ${closingCase!.sourceSlides.join(', ')}`;

  return (
    <div
      className="fixed inset-0 z-40 flex flex-col bg-slate-950/90 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Repaso dirigido: ${title}`}
    >
      <div className="mx-auto flex h-full w-full max-w-2xl flex-col bg-[#0F172A] sm:my-4 sm:h-[calc(100%-2rem)] sm:rounded-2xl sm:border sm:border-slate-700">
        <header className="flex items-center justify-between gap-3 border-b border-slate-800 px-4 py-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
              Repaso obligatorio · {badge}
            </p>
            <h3 className="text-base font-bold text-slate-100">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de repaso"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {section && (
            <>
              <p className="text-sm font-medium text-sky-200 bg-sky-950/40 border border-sky-800/50 rounded-xl p-3">
                <StudyRichText
                  blockKey={`${section.id}:summaryLead`}
                  compiledGlossary={compiledGlossary}
                  fallbackText={section.summaryLead}
                  onSelectTerm={onSelectTerm}
                />
              </p>

              <div className="space-y-3 text-slate-200">
                {section.explanation.map((p, idx) => (
                  <p key={idx} className="leading-relaxed">
                    <StudyRichText
                      blockKey={`${section.id}:exp:${idx}`}
                      compiledGlossary={compiledGlossary}
                      fallbackText={p}
                      onSelectTerm={onSelectTerm}
                    />
                  </p>
                ))}
              </div>

              <div className="rounded-xl border border-emerald-800/60 bg-emerald-950/30 p-3.5 space-y-1">
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-300">
                  Ejemplo en {section.example.project} ·{' '}
                  <StudyRichText
                    blockKey={`${section.id}:example:title`}
                    compiledGlossary={compiledGlossary}
                    fallbackText={section.example.title}
                    onSelectTerm={onSelectTerm}
                  />
                </p>
                <p className="text-sm text-slate-200">
                  <StudyRichText
                    blockKey={`${section.id}:example:body`}
                    compiledGlossary={compiledGlossary}
                    fallbackText={section.example.body}
                    onSelectTerm={onSelectTerm}
                  />
                </p>
              </div>

              {section.professorMindset && (
                <div className="rounded-xl border border-amber-700/60 bg-amber-950/25 p-3.5 space-y-2 text-sm">
                  <p className="text-xs font-bold uppercase tracking-wide text-amber-300">
                    {section.professorMindset.title}
                  </p>
                  <p className="text-slate-300">
                    <span className="font-semibold text-slate-100">Según el estándar: </span>
                    <StudyRichText
                      blockKey={`${section.id}:mindset:std`}
                      compiledGlossary={compiledGlossary}
                      fallbackText={section.professorMindset.standardView}
                      onSelectTerm={onSelectTerm}
                    />
                  </p>
                  <p className="text-slate-200">
                    <span className="font-semibold text-amber-200">Criterio práctico: </span>
                    <StudyRichText
                      blockKey={`${section.id}:mindset:prac`}
                      compiledGlossary={compiledGlossary}
                      fallbackText={section.professorMindset.practicalView}
                      onSelectTerm={onSelectTerm}
                    />
                  </p>
                </div>
              )}

              {section.diagrams.map((diagId) => (
                <DiagramCard key={diagId} diagramId={diagId} />
              ))}
            </>
          )}

          {closingCase && (
            <>
              <p className="text-slate-200 leading-relaxed">
                <StudyRichText
                  blockKey="closingCase:context"
                  compiledGlossary={compiledGlossary}
                  fallbackText={closingCase.context}
                  onSelectTerm={onSelectTerm}
                />
              </p>
              <p className="text-slate-200 leading-relaxed">
                <StudyRichText
                  blockKey="closingCase:whatWentWrong"
                  compiledGlossary={compiledGlossary}
                  fallbackText={closingCase.whatWentWrong}
                  onSelectTerm={onSelectTerm}
                />
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {closingCase.sixLenses.map((lens, idx) => (
                  <div
                    key={lens.name}
                    className="rounded-xl border border-slate-700/80 bg-slate-900 p-3 space-y-1"
                  >
                    <p className="text-xs font-bold text-sky-300">
                      {lens.code} · {lens.name}
                    </p>
                    <p className="text-xs text-slate-400">{lens.question}</p>
                    <p className="text-xs text-slate-200">
                      <StudyRichText
                        blockKey={`closingCase:lens:${idx}:d`}
                        compiledGlossary={compiledGlossary}
                        fallbackText={lens.diagnosis}
                        onSelectTerm={onSelectTerm}
                      />
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <footer className="border-t border-slate-800 p-3 pb-safe bg-slate-900/95">
          <button
            type="button"
            onClick={onConfirmReviewed}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-bold text-slate-950 hover:bg-emerald-500 active:scale-[0.99]"
          >
            <CheckCircle2 className="w-5 h-5" />
            {isAlreadyReviewed
              ? 'Tema ya confirmado · Volver al resumen'
              : 'Confirmar repaso de este tema'}
          </button>
        </footer>
      </div>
    </div>
  );
}

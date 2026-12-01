import { ArrowRight, BookOpenCheck, CheckCircle2, Compass, Lightbulb, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import { DiagramCard } from '@/components/diagrams/DiagramRegistry';
import { StudyRichText } from '@/components/GlossaryText';
import type { CompiledClassGlossary } from '@/engines/glossaryCompiler';
import type { ClassContent, GlossaryEntry } from '@/types/curriculum';

interface StudyReaderProps {
  classContent: ClassContent;
  compiledGlossary: CompiledClassGlossary;
  visitedSectionIds: string[];
  onMarkSectionVisited: (sectionId: string) => void;
  onSelectTerm: (entry: GlossaryEntry) => void;
  onGoToPractice: () => void;
}

export function StudyReader({
  classContent,
  compiledGlossary,
  visitedSectionIds,
  onMarkSectionVisited,
  onSelectTerm,
  onGoToPractice,
}: StudyReaderProps) {
  const [miniAnswers, setMiniAnswers] = useState<Record<string, string>>({});
  const visitedSet = new Set(visitedSectionIds);

  return (
    <div className="space-y-5">
      {/* Header & Learning outcomes */}
      <section className="rounded-2xl border border-slate-700/80 bg-slate-900 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-sky-950/80 border border-sky-700/60 px-2.5 py-0.5 text-[11px] font-bold text-sky-300">
            Semana {classContent.week} · {classContent.totalSlides} diapositivas trazadas
          </span>
          <span className="text-xs text-slate-400">
            {visitedSectionIds.length}/{classContent.sections.length + 1} bloques leídos
          </span>
        </div>

        <h1 className="text-lg font-bold text-slate-100">{classContent.title}</h1>
        <p className="text-sm text-slate-300">{classContent.subtitle}</p>

        <div className="rounded-xl bg-slate-950/60 border border-slate-800 p-3 space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Qué dominarás al terminar
          </p>
          <ul className="space-y-1 text-xs text-slate-300 list-disc pl-4">
            {classContent.learningOutcomes.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <p className="text-[11px] text-slate-400">
          Regla de lectura: cada sigla o término en inglés incluye su explicación entre paréntesis
          (detallada la 1.ª vez y recordatorios breves luego). Toca cualquier término subrayado
          para abrir su ficha.
        </p>
      </section>

      {/* Bridge In */}
      {classContent.bridgeIn && (
        <div className="rounded-xl border border-sky-800/60 bg-sky-950/30 p-3.5 text-sm text-sky-100">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-1">
            Puente desde la semana anterior
          </p>
          <StudyRichText
            blockKey="bridgeIn"
            compiledGlossary={compiledGlossary}
            fallbackText={classContent.bridgeIn}
            onSelectTerm={onSelectTerm}
          />
        </div>
      )}

      {/* Chronological Study Sections */}
      {classContent.sections.map((section) => {
        const isRead = visitedSet.has(section.id);
        return (
          <article
            key={section.id}
            id={section.id}
            className="rounded-2xl border border-slate-700/80 bg-slate-900 p-4 space-y-4"
          >
            <header className="space-y-1.5 border-b border-slate-800 pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                  {section.badge} · ~{section.estimatedMinutes} min
                </span>
                {isRead && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Leído
                  </span>
                )}
              </div>
              <h2 className="text-base font-bold text-slate-100">{section.title}</h2>
              <p className="text-sm text-slate-300">
                <StudyRichText
                  blockKey={`${section.id}:summaryLead`}
                  compiledGlossary={compiledGlossary}
                  fallbackText={section.summaryLead}
                  onSelectTerm={onSelectTerm}
                />
              </p>
            </header>

            <div className="space-y-3 text-slate-200 leading-relaxed">
              {section.explanation.map((paragraph, pIdx) => (
                <p key={pIdx}>
                  <StudyRichText
                    blockKey={`${section.id}:exp:${pIdx}`}
                    compiledGlossary={compiledGlossary}
                    fallbackText={paragraph}
                    onSelectTerm={onSelectTerm}
                  />
                </p>
              ))}
            </div>

            {section.keyBullets && section.keyBullets.length > 0 && (
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Puntos clave para recordar
                </p>
                <div className="space-y-2">
                  {section.keyBullets.map((b, bIdx) => (
                    <div key={bIdx} className="text-sm">
                      <span className="font-semibold text-sky-300">
                        <StudyRichText
                          blockKey={`${section.id}:bullet:${bIdx}:label`}
                          compiledGlossary={compiledGlossary}
                          fallbackText={b.label}
                          onSelectTerm={onSelectTerm}
                        />
                        :{' '}
                      </span>
                      <span className="text-slate-300">
                        <StudyRichText
                          blockKey={`${section.id}:bullet:${bIdx}:detail`}
                          compiledGlossary={compiledGlossary}
                          fallbackText={b.detail}
                          onSelectTerm={onSelectTerm}
                        />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SaludConecta Example */}
            <div className="rounded-xl border border-emerald-700/60 bg-emerald-950/25 p-3.5 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
                <Lightbulb className="w-4 h-4 shrink-0" />
                <span>
                  Ejemplo en {section.example.project} ·{' '}
                  <StudyRichText
                    blockKey={`${section.id}:example:title`}
                    compiledGlossary={compiledGlossary}
                    fallbackText={section.example.title}
                    onSelectTerm={onSelectTerm}
                  />
                </span>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                <StudyRichText
                  blockKey={`${section.id}:example:body`}
                  compiledGlossary={compiledGlossary}
                  fallbackText={section.example.body}
                  onSelectTerm={onSelectTerm}
                />
              </p>
            </div>

            {/* Professor Mindset (Tailoring) */}
            {section.professorMindset && (
              <div className="rounded-xl border border-amber-700/60 bg-amber-950/20 p-3.5 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <Compass className="w-4 h-4 shrink-0" />
                  <span>{section.professorMindset.title}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-lg bg-slate-950/60 border border-slate-800 p-2.5">
                    <p className="font-semibold text-slate-300 mb-1">Según el estándar</p>
                    <p className="text-slate-400">
                      <StudyRichText
                        blockKey={`${section.id}:mindset:std`}
                        compiledGlossary={compiledGlossary}
                        fallbackText={section.professorMindset.standardView}
                        onSelectTerm={onSelectTerm}
                      />
                    </p>
                  </div>
                  <div className="rounded-lg bg-amber-950/30 border border-amber-800/50 p-2.5">
                    <p className="font-semibold text-amber-200 mb-1">Criterio práctico en software</p>
                    <p className="text-slate-200">
                      <StudyRichText
                        blockKey={`${section.id}:mindset:prac`}
                        compiledGlossary={compiledGlossary}
                        fallbackText={section.professorMindset.practicalView}
                        onSelectTerm={onSelectTerm}
                      />
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Reconstructed Dark Diagrams */}
            {section.diagrams.map((diagramId) => (
              <DiagramCard key={diagramId} diagramId={diagramId} />
            ))}

            {/* Optional Interactive Self-Check */}
            {section.miniExercise && (
              <div className="rounded-xl border border-slate-700 bg-slate-950/70 p-3.5 space-y-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
                    {section.miniExercise.title}
                  </p>
                  <p className="text-xs text-slate-400">{section.miniExercise.instructions}</p>
                </div>

                <div className="space-y-3">
                  {section.miniExercise.items.map((item) => {
                    const chosen = miniAnswers[item.id];
                    const isRight = chosen === item.answer;
                    return (
                      <div
                        key={item.id}
                        className="rounded-lg border border-slate-800 bg-slate-900 p-3 space-y-2"
                      >
                        <p className="text-sm text-slate-200 font-medium">{item.statement}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {section.miniExercise!.choices.map((choice) => (
                            <button
                              key={choice}
                              type="button"
                              onClick={() =>
                                setMiniAnswers((prev) => ({ ...prev, [item.id]: choice }))
                              }
                              className={`min-h-[40px] rounded-lg border px-3 text-xs font-semibold transition-colors ${
                                chosen === choice
                                  ? choice === item.answer
                                    ? 'border-emerald-500 bg-emerald-950/70 text-emerald-200'
                                    : 'border-rose-500 bg-rose-950/70 text-rose-200'
                                  : 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                              }`}
                            >
                              {choice}
                            </button>
                          ))}
                        </div>
                        {chosen && (
                          <p
                            className={`text-xs ${
                              isRight ? 'text-emerald-300' : 'text-amber-300'
                            }`}
                          >
                            {isRight ? 'Correcto: ' : `Respuesta esperada (${item.answer}): `}
                            {item.rationale}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => onMarkSectionVisited(section.id)}
              className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border text-xs font-bold transition-colors ${
                isRead
                  ? 'border-emerald-700/60 bg-emerald-950/40 text-emerald-300'
                  : 'border-sky-600 bg-sky-500/15 text-sky-200 hover:bg-sky-500/25'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isRead ? 'Tema marcado como leído' : 'Marcar tema como leído'}
            </button>
          </article>
        );
      })}

      {/* Offline Media Cards */}
      {classContent.mediaCards.length > 0 && (
        <section className="rounded-2xl border border-slate-700/80 bg-slate-900 p-4 space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300">
            Tarjetas de síntesis rápida (100 % offline)
          </h2>
          <div className="space-y-2.5">
            {classContent.mediaCards.map((card) => (
              <div
                key={card.id}
                className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-100">{card.title}</h3>
                  <span className="text-[11px] text-slate-400 shrink-0">{card.durationLabel}</span>
                </div>
                <p className="text-xs text-slate-300">{card.summary}</p>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-300">
                  {card.keyPoints.map((kp, i) => (
                    <li key={i}>{kp}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Closing Real Case (Strictly at the end!) */}
      <section
        id={classContent.closingCase.id}
        className="rounded-2xl border border-rose-700/60 bg-slate-900 p-4 space-y-4"
      >
        <header className="space-y-1 border-b border-slate-800 pb-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-300">
              <ShieldAlert className="w-4 h-4" />
              Cierre y retroalimentación · Diapositivas {classContent.closingCase.sourceSlides.join(', ')}
            </span>
            {visitedSet.has(classContent.closingCase.id) && (
              <span className="text-[11px] font-semibold text-emerald-400">Leído</span>
            )}
          </div>
          <h2 className="text-base font-bold text-slate-100">{classContent.closingCase.title}</h2>
          <p className="text-xs text-slate-400">{classContent.closingCase.subtitle}</p>
        </header>

        <div className="space-y-3 text-slate-200 leading-relaxed">
          <p>
            <StudyRichText
              blockKey="closingCase:context"
              compiledGlossary={compiledGlossary}
              fallbackText={classContent.closingCase.context}
              onSelectTerm={onSelectTerm}
            />
          </p>
          <p>
            <StudyRichText
              blockKey="closingCase:whatWentWrong"
              compiledGlossary={compiledGlossary}
              fallbackText={classContent.closingCase.whatWentWrong}
              onSelectTerm={onSelectTerm}
            />
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Diagnóstico con las 6 lentes del caso (Diapositivas 3 y 48)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {classContent.closingCase.sixLenses.map((lens, idx) => (
              <div
                key={lens.name}
                className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 space-y-1"
              >
                <p className="text-xs font-bold text-sky-300">
                  {lens.code} · {lens.name}
                </p>
                <p className="text-xs text-slate-400 italic">
                  <StudyRichText
                    blockKey={`closingCase:lens:${idx}:q`}
                    compiledGlossary={compiledGlossary}
                    fallbackText={lens.question}
                    onSelectTerm={onSelectTerm}
                  />
                </p>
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
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3 space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
            6 ideas clave de cierre (Diapositiva 51)
          </p>
          <ol className="list-decimal pl-4 space-y-1 text-xs text-slate-300">
            {classContent.closingCase.takeaways.map((t, idx) => (
              <li key={idx}>{t}</li>
            ))}
          </ol>
        </div>

        <button
          type="button"
          onClick={() => onMarkSectionVisited(classContent.closingCase.id)}
          className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border text-xs font-bold ${
            visitedSet.has(classContent.closingCase.id)
              ? 'border-emerald-700/60 bg-emerald-950/40 text-emerald-300'
              : 'border-rose-600 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25'
          }`}
        >
          <BookOpenCheck className="w-4 h-4" />
          {visitedSet.has(classContent.closingCase.id)
            ? 'Caso real marcado como revisado'
            : 'Marcar caso de cierre como revisado'}
        </button>
      </section>

      {/* Bridge Out + Practice CTA */}
      <section className="rounded-2xl border border-sky-700/70 bg-slate-900 p-4 space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-sky-400">
          Puente hacia la siguiente semana
        </p>
        <p className="text-sm text-slate-200">
          <StudyRichText
            blockKey="bridgeOut"
            compiledGlossary={compiledGlossary}
            fallbackText={classContent.bridgeOut}
            onSelectTerm={onSelectTerm}
          />
        </p>
        <button
          type="button"
          onClick={onGoToPractice}
          className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 text-sm font-bold text-slate-950 hover:bg-sky-400"
        >
          Comenzar Práctica Nivel A (10 ítems)
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
}

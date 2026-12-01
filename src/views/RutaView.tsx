import { Award, CheckCircle2, Clock, Flag, Gamepad2, Lock, PlayCircle } from 'lucide-react';
import { getCurriculumManifest, isClassPublished, isVnPublished } from '@/engines/dataLoader';
import type { PersistedStateV1 } from '@/types/persistence';

interface RutaViewProps {
  state: PersistedStateV1;
  onNavigate: (hash: string) => void;
}

export function RutaView({ state, onNavigate }: RutaViewProps) {
  const manifest = getCurriculumManifest();

  const publishedClasses = manifest.nodes.filter(
    (n) => n.kind === 'class' && n.status === 'published',
  );
  const masteredClassesCount = publishedClasses.filter((c) =>
    state.quizAttempts.some((a) => a.classId === c.id && a.passed),
  ).length;
  const globalPercent =
    publishedClasses.length > 0
      ? Math.round((masteredClassesCount / publishedClasses.length) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Course summary card */}
      <section className="rounded-2xl border border-slate-700/80 bg-slate-900/90 p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
              {manifest.term}
            </p>
            <h1 className="text-xl font-bold text-slate-100">{manifest.courseTitle}</h1>
            <p className="text-xs text-slate-400">
              {manifest.professor} · {manifest.framework}
            </p>
          </div>
          <span className="rounded-xl border border-emerald-700/60 bg-emerald-950/50 px-2.5 py-1 text-xs font-bold text-emerald-300 shrink-0">
            {globalPercent}% dominado
          </span>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all"
            style={{ width: `${globalPercent}%` }}
          />
        </div>

        <p className="text-xs text-slate-400">
          Avance calculado sobre {publishedClasses.length} clase publicada (Piloto Clase 1 activo;
          Clases 2–13 y espacio reservado Clase 14 listos en el mapa).
        </p>
      </section>

      {/* Units & 14 nodes */}
      {manifest.units.map((unit) => {
        const unitNodes = manifest.nodes.filter((n) => n.unitId === unit.id);
        return (
          <section key={unit.id} className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 px-1">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  {unit.code} · {unit.deliverable}
                </span>
                <h2 className="text-base font-bold text-slate-100">{unit.title}</h2>
              </div>
            </div>

            <div className="space-y-2">
              {unitNodes.map((node) => {
                if (node.kind === 'exam_milestone') {
                  return (
                    <div
                      key={node.id}
                      className="rounded-xl border border-amber-700/60 bg-amber-950/25 p-3.5 flex items-center gap-3"
                    >
                      <Flag className="w-5 h-5 text-amber-400 shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-amber-200">{node.title}</p>
                        <p className="text-xs text-slate-300">{node.subtitle}</p>
                      </div>
                    </div>
                  );
                }

                const published = node.status === 'published' && isClassPublished(node.id);
                const comingSoon = node.status === 'coming_soon';
                const visitedCount = state.studyVisitedSections[node.id]?.length ?? 0;
                const passedQuiz = state.quizAttempts.some(
                  (a) => a.classId === node.id && a.passed,
                );

                return (
                  <div
                    key={node.id}
                    className={`rounded-xl border p-3.5 transition-colors ${
                      published
                        ? 'border-sky-700/70 bg-slate-900 hover:border-sky-500'
                        : 'border-slate-800 bg-slate-900/50 opacity-80'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            Semana {node.week}
                          </span>
                          {node.slideCount !== null && (
                            <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300">
                              {node.slideCount} diapositivas
                            </span>
                          )}
                          {passedQuiz && (
                            <span className="inline-flex items-center gap-1 rounded bg-emerald-950/80 border border-emerald-700/60 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                              <Award className="w-3 h-3" /> Dominada
                            </span>
                          )}
                        </div>
                        <h3 className="text-sm font-bold text-slate-100">{node.title}</h3>
                        <p className="text-xs text-slate-400">{node.subtitle}</p>
                        {node.notes && (
                          <p className="text-[11px] text-amber-300/90">{node.notes}</p>
                        )}
                      </div>

                      {published ? (
                        <button
                          type="button"
                          onClick={() => onNavigate(`#/clase/${node.id}`)}
                          className="min-h-[44px] shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-3.5 text-xs font-bold text-slate-950 hover:bg-sky-400"
                        >
                          <PlayCircle className="w-4 h-4" />
                          {visitedCount > 0 ? 'Continuar' : 'Estudiar'}
                        </button>
                      ) : (
                        <span className="min-h-[44px] shrink-0 inline-flex items-center gap-1 rounded-xl border border-slate-700/80 bg-slate-800/70 px-3 text-[11px] font-medium text-slate-400">
                          {comingSoon ? (
                            <>
                              <Clock className="w-3.5 h-3.5" /> Próximamente
                            </>
                          ) : (
                            <>
                              <Lock className="w-3.5 h-3.5" /> Planeada
                            </>
                          )}
                        </span>
                      )}
                    </div>

                    {published && (
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-2.5 text-xs">
                        <span className="inline-flex items-center gap-1 text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                          {visitedCount} temas leídos
                        </span>
                        <button
                          type="button"
                          onClick={() => onNavigate(`#/clase/${node.id}/practica`)}
                          className="min-h-[36px] rounded-lg border border-slate-700 bg-slate-800 px-2.5 text-xs font-semibold text-sky-300 hover:bg-slate-700"
                        >
                          Ir a Práctica Nivel A
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* Simulators 3-by-3 quick access */}
      <section className="space-y-2.5">
        <h2 className="text-base font-bold text-slate-100 px-1">
          Simuladores Nivel B (Novela Visual 3 en 3)
        </h2>
        <div className="space-y-2">
          {manifest.simulators.map((sim) => {
            const active = sim.status === 'published' && isVnPublished(sim.id);
            return (
              <div
                key={sim.id}
                className={`rounded-xl border p-3.5 flex items-center justify-between gap-3 ${
                  active
                    ? 'border-emerald-700/70 bg-slate-900'
                    : 'border-slate-800 bg-slate-900/50 opacity-80'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Gamepad2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <h3 className="text-sm font-bold text-slate-100">{sim.title}</h3>
                  </div>
                  <p className="text-xs text-slate-400">{sim.subtitle}</p>
                </div>

                {active ? (
                  <button
                    type="button"
                    onClick={() => onNavigate(`#/simulador/${sim.id}`)}
                    className="min-h-[44px] shrink-0 rounded-xl bg-emerald-500 px-3.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                  >
                    Jugar
                  </button>
                ) : (
                  <span className="min-h-[44px] shrink-0 inline-flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-800/70 px-3 text-[11px] text-slate-400">
                    <Lock className="w-3.5 h-3.5" /> Tramo futuro
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

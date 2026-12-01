import { Award, Gamepad2, Lock, Play } from 'lucide-react';
import { getCurriculumManifest, isVnPublished } from '@/engines/dataLoader';
import type { PersistedStateV1 } from '@/types/persistence';

interface SimulatorHubViewProps {
  state: PersistedStateV1;
  onNavigate: (hash: string) => void;
}

export function SimulatorHubView({ state, onNavigate }: SimulatorHubViewProps) {
  const manifest = getCurriculumManifest();

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-slate-700 bg-slate-900 p-4 space-y-1.5">
        <h1 className="text-lg font-bold text-slate-100">Simuladores Nivel B · Novela Visual</h1>
        <p className="text-xs text-slate-300">
          Decisiones ponderadas sin pistas ocultas, métricas de proyecto en vivo y análisis causal
          post-mortem conectado con tus lecturas.
        </p>
      </section>

      <div className="space-y-3">
        {manifest.simulators.map((sim) => {
          const active = sim.status === 'published' && isVnPublished(sim.id);
          const unlocked = state.vnUnlockedEndings[sim.id] ?? [];
          const runs = state.vnRuns.filter((r) => r.vnId === sim.id);

          return (
            <article
              key={sim.id}
              className={`rounded-2xl border p-4 space-y-3 ${
                active ? 'border-emerald-700/70 bg-slate-900' : 'border-slate-800 bg-slate-900/50 opacity-80'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Gamepad2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                      {sim.isPilot ? 'Piloto aislado' : `Tramo ${sim.coveredClassIds.join(' · ')}`}
                    </span>
                  </div>
                  <h2 className="text-base font-bold text-slate-100">{sim.title}</h2>
                  <p className="text-xs text-slate-300">{sim.subtitle}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-2.5 text-xs">
                <span className="inline-flex items-center gap-1 text-slate-300">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  Finales: {unlocked.length}/{sim.expectedEndings} · Corridas: {runs.length}
                </span>

                {active ? (
                  <button
                    type="button"
                    onClick={() => onNavigate(`#/simulador/${sim.id}`)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                  >
                    <Play className="w-4 h-4" />
                    Iniciar simulación
                  </button>
                ) : (
                  <span className="min-h-[40px] inline-flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-800 px-3 text-[11px] text-slate-400">
                    <Lock className="w-3.5 h-3.5" /> Disponible al publicar tramo
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

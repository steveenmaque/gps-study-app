import { ArrowLeft, ExternalLink, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import bgBoard from '@/assets/pixel/bg-board.png';
import bgContract from '@/assets/pixel/bg-contract.png';
import bgCrisis from '@/assets/pixel/bg-crisis.png';
import bgOffice from '@/assets/pixel/bg-office.png';
import bgRetro from '@/assets/pixel/bg-retro.png';
import bgServer from '@/assets/pixel/bg-server.png';
import bgWarroom from '@/assets/pixel/bg-warroom.png';
import pmAlert from '@/assets/pixel/pm-alert.png';
import pmHappy from '@/assets/pixel/pm-happy.png';
import pmNeutral from '@/assets/pixel/pm-neutral.png';
import pmStressed from '@/assets/pixel/pm-stressed.png';
import { NeutralRichText } from '@/components/GlossaryText';
import { loadVisualNovel } from '@/engines/dataLoader';
import {
  applyVnChoice,
  buildVnRunRecord,
  createVnSession,
  resolveNodeNarrative,
  type ActiveVnSession,
} from '@/engines/vnEngine';
import type { GlossaryEntry, VisualNovelGraph } from '@/types/curriculum';
import type { VnRunRecord } from '@/types/persistence';

const BG_MAP = {
  office: bgOffice,
  crisis: bgCrisis,
  board: bgBoard,
  server: bgServer,
  contract: bgContract,
  warroom: bgWarroom,
  retro: bgRetro,
};

const PORTRAIT_MAP = {
  neutral: pmNeutral,
  happy: pmHappy,
  stressed: pmStressed,
  alert: pmAlert,
};

function shuffleChoices<T>(items: T[], seedInput: string): T[] {
  const copy = [...items];
  let seed = 2166136261;
  for (let i = 0; i < seedInput.length; i++) {
    seed ^= seedInput.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }
  for (let i = copy.length - 1; i > 0; i--) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    const j = Math.abs(seed) % (i + 1);
    const tmp = copy[i]!;
    copy[i] = copy[j]!;
    copy[j] = tmp;
  }
  return copy;
}

interface VnPlayerViewProps {
  vnId: string;
  onSelectNeutralTerm: (entry: GlossaryEntry) => void;
  onSaveRun: (run: VnRunRecord) => void;
  onExit: (targetHash: string) => void;
}

export function VnPlayerView({
  vnId,
  onSelectNeutralTerm,
  onSaveRun,
  onExit,
}: VnPlayerViewProps) {
  const [graph, setGraph] = useState<VisualNovelGraph | null>(null);
  const [session, setSession] = useState<ActiveVnSession | null>(null);
  const [sessionSeed, setSessionSeed] = useState<string>(() => `${Date.now()}`);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadVisualNovel(vnId)
      .then((loaded) => {
        if (!cancelled) {
          setGraph(loaded);
          setSession(createVnSession(loaded));
          setSessionSeed(`${Date.now()}-${vnId}`);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Error cargando novela visual');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [vnId]);

  const currentNode = useMemo(() => {
    if (!graph || !session?.currentNodeId) return null;
    return graph.nodes.find((n) => n.id === session.currentNodeId) ?? null;
  }, [graph, session]);

  const orderedChoices = useMemo(() => {
    if (!currentNode) return [];
    return shuffleChoices(currentNode.choices, `${sessionSeed}:${currentNode.id}`);
  }, [currentNode, sessionSeed]);

  if (error) {
    return (
      <div className="rounded-2xl border border-rose-700 bg-slate-900 p-4 space-y-3">
        <p className="text-sm text-rose-300">{error}</p>
        <button
          type="button"
          onClick={() => onExit('#/simulador')}
          className="min-h-[44px] rounded-xl bg-slate-800 px-4 text-xs font-bold text-slate-200"
        >
          Volver a Simuladores
        </button>
      </div>
    );
  }

  if (!graph || !session) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center text-sm text-slate-400">
        Cargando escena pixel art...
      </div>
    );
  }

  const metricBars = [
    { label: 'Valor', value: session.metrics.valor, color: 'bg-sky-400' },
    { label: 'Cronograma', value: session.metrics.cronograma, color: 'bg-indigo-400' },
    { label: 'Presup./Riesgo', value: session.metrics.presupuestoRiesgo, color: 'bg-emerald-400' },
    { label: 'Confianza', value: session.metrics.confianza, color: 'bg-amber-400' },
  ];

  const handleChoose = (choiceId: string) => {
    const next = applyVnChoice(graph, session, choiceId);
    setSession(next);
    if (next.resolvedEnding) {
      onSaveRun(buildVnRunRecord(graph, next));
    }
  };

  // Post-Mortem Ending Screen (checked at the end)
  if (session.resolvedEnding) {
    const ending = session.resolvedEnding;
    const toneColors = {
      success: 'border-emerald-600 bg-emerald-950/35 text-emerald-200',
      mixed: 'border-amber-600 bg-amber-950/35 text-amber-200',
      warning: 'border-orange-600 bg-orange-950/35 text-orange-200',
      critical: 'border-rose-600 bg-rose-950/35 text-rose-200',
    }[ending.tone];

    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => onExit('#/simulador')}
          className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 text-xs font-semibold text-slate-300"
        >
          <ArrowLeft className="w-4 h-4" />
          Salir del simulador
        </button>

        <section className={`rounded-2xl border p-4 space-y-2.5 ${toneColors}`}>
          <span className="inline-block rounded-full bg-slate-950/60 px-2.5 py-0.5 text-[11px] font-bold uppercase">
            {ending.badge}
          </span>
          <h1 className="text-lg font-bold text-slate-100">{ending.title}</h1>
          <p className="text-sm text-slate-200">{ending.summary}</p>
          <p className="text-xs font-medium text-slate-300 border-t border-slate-700/60 pt-2">
            Lección PMBOK® 8: {ending.pmbokLesson}
          </p>
        </section>

        {/* Final Metrics revealed at the end */}
        <section className="rounded-2xl border border-slate-700 bg-slate-900 p-4 grid grid-cols-2 gap-3">
          {metricBars.map((m) => (
            <div key={m.label} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">{m.label}</span>
                <span className="font-mono font-bold text-slate-100">{m.value}/100</span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div className={`h-full ${m.color}`} style={{ width: `${m.value}%` }} />
              </div>
            </div>
          ))}
        </section>

        {/* Causal Post-Mortem Ledger */}
        <section className="rounded-2xl border border-slate-700 bg-slate-900 p-4 space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-sky-300">
            Post-Mortem Causal (Paso a paso)
          </h2>
          <div className="space-y-2.5">
            {session.ledger.map((entry) => (
              <div
                key={entry.step}
                className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-400">
                    Paso {entry.step} · {entry.sceneTitle}
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-100">
                  <NeutralRichText text={entry.choiceLabel} onSelectTerm={onSelectNeutralTerm} />
                </p>
                <p className="text-xs text-slate-300">
                  <NeutralRichText text={entry.consequenceNote} onSelectTerm={onSelectNeutralTerm} />
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] font-mono">
                  <span className="text-slate-400">
                    V:{entry.deltas.valor >= 0 ? `+${entry.deltas.valor}` : entry.deltas.valor} · C:
                    {entry.deltas.cronograma >= 0
                      ? `+${entry.deltas.cronograma}`
                      : entry.deltas.cronograma}{' '}
                    · P/R:
                    {entry.deltas.presupuestoRiesgo >= 0
                      ? `+${entry.deltas.presupuestoRiesgo}`
                      : entry.deltas.presupuestoRiesgo}{' '}
                    · Conf:
                    {entry.deltas.confianza >= 0
                      ? `+${entry.deltas.confianza}`
                      : entry.deltas.confianza}
                  </span>
                  <button
                    type="button"
                    onClick={() => onExit(`#/clase/${entry.linkedClassId}`)}
                    className="inline-flex items-center gap-1 font-sans font-semibold text-sky-300 hover:underline"
                  >
                    Repasar tema <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <button
          type="button"
          onClick={() => {
            setSession(createVnSession(graph));
            setSessionSeed(`${Date.now()}-${vnId}`);
          }}
          className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 text-sm font-bold text-slate-950 hover:bg-emerald-400"
        >
          <RotateCcw className="w-4 h-4" />
          Rejugar para explorar otro final
        </button>
      </div>
    );
  }

  if (!currentNode) return null;
  const narrativeText = resolveNodeNarrative(currentNode, session.flags);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onExit('#/simulador')}
          className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 text-xs font-semibold text-slate-300"
        >
          <ArrowLeft className="w-4 h-4" />
          Salir
        </button>
        <span className="rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1 text-xs font-mono text-slate-200">
          Decisión {currentNode.step} / {graph.minDepth}
        </span>
      </div>

      {/* Blind evaluation notice — metrics are evaluated at the end */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-400">
        El impacto en Valor, Cronograma, Riesgo/Presupuesto y Confianza se comprueba al finalizar la
        simulación.
      </div>

      {/* Layered Pixel Art 16:9 Stage */}
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-700 bg-slate-950">
        <img
          src={BG_MAP[currentNode.background]}
          alt={`Escenario ${currentNode.sceneTitle}`}
          className="h-full w-full object-cover pixelated"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent p-3 flex items-end gap-3">
          <img
            src={PORTRAIT_MAP[currentNode.expression]}
            alt={currentNode.speaker}
            className="h-16 w-16 rounded-xl border-2 border-slate-600 bg-slate-900 pixelated shrink-0"
          />
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300 truncate">
              {currentNode.sceneTitle}
            </p>
            <p className="text-sm font-bold text-slate-100 truncate">{currentNode.speaker}</p>
          </div>
        </div>
      </div>

      {/* Clean sans-serif nocturnal dialogue box (>= 16px) without boxed term highlights */}
      <div className="rounded-2xl border border-slate-700 bg-[#121214] p-4 space-y-3">
        <p className="text-base leading-relaxed text-slate-100">
          <NeutralRichText text={narrativeText} onSelectTerm={onSelectNeutralTerm} />
        </p>

        <div className="space-y-2 pt-1">
          {orderedChoices.map((ch, idx) => (
            <button
              key={ch.choiceId}
              type="button"
              onClick={() => handleChoose(ch.choiceId)}
              className="w-full min-h-[52px] rounded-xl border border-slate-700 bg-slate-900 p-3 text-left text-sm leading-snug text-slate-100 hover:border-slate-500 hover:bg-slate-800/90 flex items-start gap-2.5"
            >
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-800 text-xs font-bold text-slate-300">
                {idx + 1}
              </span>
              <span className="flex-1">
                <NeutralRichText text={ch.label} onSelectTerm={onSelectNeutralTerm} />
              </span>
            </button>
          ))}
        </div>

        <p className="text-[11px] text-slate-500 pt-1">
          Toca cualquier término en inglés si necesitas consultar su traducción literal.
        </p>
      </div>
    </div>
  );
}

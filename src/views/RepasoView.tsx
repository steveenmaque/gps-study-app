import { BookOpen, Calculator, Layers, LifeBuoy, RefreshCw, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ALL_DIAGRAM_IDS, DiagramCard } from '@/components/diagrams/DiagramRegistry';
import { EvmStressSvg } from '@/components/diagrams/EvmStressSvg';
import { MathFormula } from '@/components/MathFormula';
import { formulaCatalog } from '@/data/formulaCatalog';
import { getRescueBankFamilies } from '@/engines/assessmentEngine';
import { getGlossaryEntries } from '@/engines/dataLoader';
import {
  generateCpmProblem,
  generateEmvBudgetProblem,
  generateEvmProblem,
  generateKanbanProblem,
  generatePertProblem,
  type ParametricQuestion,
} from '@/engines/parametricGenerators';
import type { PersistedStateV1 } from '@/types/persistence';

interface RepasoViewProps {
  state: PersistedStateV1;
  onStartRescue: (classId: string, familyIds: string[]) => void;
}

type DomainKey = 'CPM' | 'PERT' | 'EMV' | 'EVM' | 'Kanban';

function createQuestion(domain: DomainKey, seed: number): ParametricQuestion {
  switch (domain) {
    case 'CPM':
      return generateCpmProblem(seed);
    case 'PERT':
      return generatePertProblem(seed);
    case 'EMV':
      return generateEmvBudgetProblem(seed);
    case 'EVM':
      return generateEvmProblem(seed);
    case 'Kanban':
      return generateKanbanProblem(seed);
  }
}

export function RepasoView({ state, onStartRescue }: RepasoViewProps) {
  const [subTab, setSubTab] = useState<'rescue' | 'formulas' | 'diagrams' | 'glossary'>('rescue');
  const [search, setSearch] = useState('');

  // Interactive EVM curve state
  const [pv, setPv] = useState(1200);
  const [ev, setEv] = useState(1000);
  const [ac, setAc] = useState(1250);
  const [bac] = useState(2000);

  // Parametric math practice state
  const [paramDomain, setParamDomain] = useState<DomainKey>('EVM');
  const [paramSeed, setParamSeed] = useState<number>(101);
  const [paramChoice, setParamChoice] = useState<string | null>(null);

  const activeProblem = useMemo(
    () => createQuestion(paramDomain, paramSeed),
    [paramDomain, paramSeed],
  );

  const cpi = ac > 0 ? (ev / ac).toFixed(2) : '0.00';
  const spi = pv > 0 ? (ev / pv).toFixed(2) : '0.00';
  const eac = Number(cpi) > 0 ? Math.round(bac / Number(cpi)).toString() : '—';

  const rescueFamilies = useMemo(
    () => getRescueBankFamilies(state.familyMastery),
    [state.familyMastery],
  );
  const graduatedCount = useMemo(
    () =>
      Object.values(state.familyMastery).filter(
        (r) => r.failCount > 0 && r.status === 'mastered',
      ).length,
    [state.familyMastery],
  );

  const glossaryEntries = useMemo(() => {
    const q = search.trim().toLowerCase();
    const all = getGlossaryEntries();
    if (!q) return all;
    return all.filter(
      (e) =>
        e.term.toLowerCase().includes(q) ||
        e.tier1Full.toLowerCase().includes(q) ||
        e.neutralTranslation.toLowerCase().includes(q),
    );
  }, [search]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 rounded-xl border border-slate-700 bg-slate-900 p-1">
        <button
          type="button"
          onClick={() => setSubTab('rescue')}
          className={`min-h-[44px] inline-flex items-center justify-center gap-1 rounded-lg px-2 text-xs font-bold ${
            subTab === 'rescue' ? 'bg-amber-500 text-slate-950' : 'text-slate-300'
          }`}
        >
          <LifeBuoy className="w-3.5 h-3.5" />
          Falladas ({rescueFamilies.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('formulas')}
          className={`min-h-[44px] inline-flex items-center justify-center gap-1 rounded-lg px-2 text-xs font-bold ${
            subTab === 'formulas' ? 'bg-sky-500 text-slate-950' : 'text-slate-300'
          }`}
        >
          <Calculator className="w-3.5 h-3.5" />
          Fórmulas
        </button>
        <button
          type="button"
          onClick={() => setSubTab('diagrams')}
          className={`min-h-[44px] inline-flex items-center justify-center gap-1 rounded-lg px-2 text-xs font-bold ${
            subTab === 'diagrams' ? 'bg-sky-500 text-slate-950' : 'text-slate-300'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          Gráficos ({ALL_DIAGRAM_IDS.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('glossary')}
          className={`min-h-[44px] inline-flex items-center justify-center gap-1 rounded-lg px-2 text-xs font-bold ${
            subTab === 'glossary' ? 'bg-sky-500 text-slate-950' : 'text-slate-300'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          Glosario
        </button>
      </div>

      {subTab === 'rescue' && (
        <section className="space-y-3">
          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-4 space-y-2">
            <h1 className="text-base font-bold text-slate-100">
              Banco de Preguntas Falladas (Modo Rescate)
            </h1>
            <p className="text-xs text-slate-300">
              Cada concepto fallado ingresa aquí y se gradúa automáticamente tras acertarlo con{' '}
              <strong className="text-emerald-300">2 variantes distintas</strong>. Graduados:{' '}
              <strong className="text-slate-100">{graduatedCount}</strong>.
            </p>
          </div>

          {rescueFamilies.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-center text-sm text-slate-400">
              No tienes conceptos pendientes en el Banco de Falladas. Cuando falles alguna pregunta
              en Práctica Nivel A aparecerá aquí para rescate dirigido.
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  const firstClass = rescueFamilies[0]!.classId;
                  const famIds = rescueFamilies
                    .filter((f) => f.classId === firstClass)
                    .map((f) => f.familyId);
                  onStartRescue(firstClass, famIds);
                }}
                className="w-full min-h-[48px] rounded-xl bg-amber-500 px-4 text-sm font-bold text-slate-950 hover:bg-amber-400"
              >
                Iniciar Modo Rescate ({rescueFamilies.length} pendientes)
              </button>

              <div className="space-y-2">
                {rescueFamilies.map((rec) => (
                  <div
                    key={rec.familyId}
                    className="rounded-xl border border-slate-800 bg-slate-900 p-3 flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-xs font-bold text-amber-300">
                        {rec.classId.toUpperCase()} · Fallos: {rec.failCount}
                      </p>
                      <p className="text-sm text-slate-200">{rec.familyId}</p>
                    </div>
                    <span className="rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-mono text-sky-300">
                      {Math.min(2, rec.passedVariantIds.length)}/2 aciertos
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {subTab === 'formulas' && (
        <section className="space-y-4">
          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-4 space-y-2">
            <h1 className="text-base font-bold text-slate-100">
              Laboratorio de Fórmulas y Generador Numérico
            </h1>
            <p className="text-xs text-slate-300">
              Todas las fórmulas del ciclo (Valor Neto, PERT, CPM, EMV, EVM completo, Ley de Little
              y WSJF) con ejercicios paramétricos infinitos paso a paso.
            </p>
          </div>

          {/* Parametric Exercise Generator */}
          <div className="rounded-2xl border border-emerald-700/60 bg-slate-900 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                Práctica Numérica Infinita (Semilla #{paramSeed})
              </p>
              <button
                type="button"
                onClick={() => {
                  setParamSeed((s) => s + 17);
                  setParamChoice(null);
                }}
                className="min-h-[38px] inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 text-xs font-bold text-slate-950 hover:bg-emerald-400"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Nuevos números
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['CPM', 'PERT', 'EMV', 'EVM', 'Kanban'] as DomainKey[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    setParamDomain(d);
                    setParamChoice(null);
                  }}
                  className={`min-h-[38px] rounded-lg border px-3 text-xs font-bold ${
                    paramDomain === d
                      ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                      : 'border-slate-700 bg-slate-800 text-slate-300'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/70 p-3">
              <p className="text-xs font-semibold text-sky-300">{activeProblem.title}</p>
              <p className="text-sm text-slate-100">{activeProblem.prompt}</p>
              <MathFormula
                lhs={activeProblem.formulaHint.lhs}
                num={activeProblem.formulaHint.num}
                den={activeProblem.formulaHint.den}
              />
            </div>

            <div className="space-y-2">
              {activeProblem.options.map((opt) => {
                const chosen = paramChoice === opt;
                const isRight = opt === activeProblem.correctAnswer;
                let cls = 'border-slate-700 bg-slate-950/60 text-slate-200';
                if (paramChoice && isRight) {
                  cls = 'border-emerald-500 bg-emerald-950/60 text-emerald-100';
                } else if (chosen && !isRight) {
                  cls = 'border-rose-500 bg-rose-950/60 text-rose-100';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setParamChoice(opt)}
                    className={`w-full min-h-[44px] rounded-xl border px-3 py-2 text-left text-xs font-medium ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {paramChoice && (
              <div className="rounded-xl border border-slate-700 bg-slate-950/80 p-3 space-y-1 text-xs">
                <p
                  className={`font-bold ${
                    paramChoice === activeProblem.correctAnswer
                      ? 'text-emerald-300'
                      : 'text-amber-300'
                  }`}
                >
                  {paramChoice === activeProblem.correctAnswer
                    ? 'Cálculo correcto · Solución paso a paso:'
                    : 'Revisa el desarrollo paso a paso:'}
                </p>
                {activeProblem.steps.map((s, idx) => (
                  <p key={idx} className="text-slate-300">
                    {idx + 1}. {s}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* Interactive EVM Curve */}
          <div className="rounded-2xl border border-sky-700/60 bg-slate-900 p-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Simulador visual de Curva S (EVM)
            </p>
            <EvmStressSvg pv={pv} ev={ev} ac={ac} bac={bac} />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label className="space-y-1">
                <span className="text-sky-300 font-semibold">PV (Planificado): {pv}</span>
                <input
                  type="range"
                  min={400}
                  max={2000}
                  step={50}
                  value={pv}
                  onChange={(e) => setPv(Number(e.target.value))}
                  className="w-full accent-sky-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-emerald-300 font-semibold">EV (Ganado): {ev}</span>
                <input
                  type="range"
                  min={400}
                  max={2000}
                  step={50}
                  value={ev}
                  onChange={(e) => setEv(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-rose-300 font-semibold">AC (Costo Real): {ac}</span>
                <input
                  type="range"
                  min={400}
                  max={2000}
                  step={50}
                  value={ac}
                  onChange={(e) => setAc(Number(e.target.value))}
                  className="w-full accent-rose-400"
                />
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <MathFormula lhs="CPI" num={`${ev}`} den={`${ac}`} result={cpi} />
              <MathFormula lhs="SPI" num={`${ev}`} den={`${pv}`} result={spi} />
              <MathFormula lhs="EAC" num={`${bac}`} den={cpi} result={eac} />
            </div>
          </div>

          <div className="space-y-3">
            {formulaCatalog.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-700/80 bg-slate-900 p-3.5 space-y-2"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                  {item.classTag}
                </span>
                <h2 className="text-sm font-bold text-slate-100">{item.title}</h2>
                <MathFormula
                  lhs={item.expression.lhs}
                  num={item.expression.num}
                  den={item.expression.den}
                />
                <p className="text-xs text-slate-300">{item.meaning}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {subTab === 'diagrams' && (
        <section className="space-y-4">
          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-4 space-y-1.5">
            <h1 className="text-base font-bold text-slate-100">
              Galería Completa de Gráficos ({ALL_DIAGRAM_IDS.length} Diagramas Interactivos)
            </h1>
            <p className="text-xs text-slate-300">
              Todos los diagramas del curso reconstruidos en modo oscuro nativo. Toca sus bloques o
              usa «Ampliar» para inspeccionarlos con zoom.
            </p>
          </div>
          {ALL_DIAGRAM_IDS.map((diagramId) => (
            <DiagramCard key={diagramId} diagramId={diagramId} />
          ))}
        </section>
      )}

      {subTab === 'glossary' && (
        <section className="space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar sigla o término (ej. Tailoring, CPM, EVM, CCB, WIP)..."
              className="w-full min-h-[44px] rounded-xl border border-slate-700 bg-slate-900 pl-10 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>

          <p className="text-xs text-slate-400 px-1">
            Mostrando {glossaryEntries.length} términos del curso completo.
          </p>

          <div className="space-y-2">
            {glossaryEntries.map((entry) => (
              <div
                key={entry.termId}
                className="rounded-xl border border-slate-800 bg-slate-900 p-3.5 space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-sky-300">{entry.term}</span>
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] uppercase text-slate-400">
                    {entry.category}
                  </span>
                </div>
                <p className="text-xs text-slate-200">{entry.tier1Full}</p>
                <p className="text-[11px] text-slate-400">
                  Traducción neutra: {entry.neutralTranslation}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

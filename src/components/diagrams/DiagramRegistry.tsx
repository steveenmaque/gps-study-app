import { Maximize2 } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import type { DiagramId } from '@/types/curriculum';
import { BudgetRiskLayersSvg } from './BudgetRiskLayersSvg';
import { CcbChangeFlowSvg } from './CcbChangeFlowSvg';
import { ContractRiskSpectrumSvg } from './ContractRiskSpectrumSvg';
import { CpmNetworkSvg } from './CpmNetworkSvg';
import { DiagramModal } from './DiagramModal';
import { EvmStressSvg } from './EvmStressSvg';
import { ExecutionQaLoopSvg } from './ExecutionQaLoopSvg';
import { HierarchySvg } from './HierarchySvg';
import { HybridGovernanceSvg } from './HybridGovernanceSvg';
import { KanbanDoraFlowSvg } from './KanbanDoraFlowSvg';
import { LifecycleSpectrumSvg } from './LifecycleSpectrumSvg';
import { PmbokEvolutionSvg } from './PmbokEvolutionSvg';
import { PrinciplesWheelSvg } from './PrinciplesWheelSvg';
import { ScopeWbsBacklogSvg } from './ScopeWbsBacklogSvg';
import { StakeholderMatrixSvg } from './StakeholderMatrixSvg';
import { ValueChainSvg } from './ValueChainSvg';
import { ValueSystemSvg } from './ValueSystemSvg';

export const ALL_DIAGRAM_IDS: DiagramId[] = [
  'hierarchy',
  'value-chain',
  'pmbok-evolution',
  'value-system',
  'principles-wheel',
  'lifecycle-spectrum',
  'stakeholder-matrix',
  'scope-wbs-backlog',
  'cpm-network',
  'budget-risk-layers',
  'execution-qa-loop',
  'contract-risk-spectrum',
  'evm-stress',
  'ccb-change-flow',
  'kanban-dora-flow',
  'hybrid-governance',
];

export const DIAGRAM_META: Record<DiagramId, { title: string; classTag: string; render: () => ReactNode }> = {
  hierarchy: {
    classTag: 'Clase 1',
    title: 'Jerarquía: Estrategia · Portafolio · Programa · Producto · Operaciones',
    render: () => <HierarchySvg />,
  },
  'value-chain': {
    classTag: 'Clase 1',
    title: 'Cadena de Valor: Output → Outcome → Benefit (− Disbeneficio) → Value',
    render: () => <ValueChainSvg />,
  },
  'pmbok-evolution': {
    classTag: 'Clase 1',
    title: 'Evolución PMBOK® 6 → 7 → 8 y 7 Dominios (40 procesos)',
    render: () => <PmbokEvolutionSvg />,
  },
  'value-system': {
    classTag: 'Clase 1',
    title: 'Sistema para la Entrega de Valor y Circuito de Feedback',
    render: () => <ValueSystemSvg />,
  },
  'principles-wheel': {
    classTag: 'Clase 2',
    title: '6 Principios de PMBOK® 8 + Entorno (EEFs / OPAs)',
    render: () => <PrinciplesWheelSvg />,
  },
  'lifecycle-spectrum': {
    classTag: 'Clase 3',
    title: 'Espectro Predictivo ↔ Híbrido ↔ Adaptativo y 5 Focus Areas',
    render: () => <LifecycleSpectrumSvg />,
  },
  'stakeholder-matrix': {
    classTag: 'Clase 4',
    title: 'Matriz Poder vs. Interés para Gestión de Interesados',
    render: () => <StakeholderMatrixSvg />,
  },
  'scope-wbs-backlog': {
    classTag: 'Clase 5',
    title: 'Estructura Híbrida de Alcance: WBS, VBS, Backlog y Validación',
    render: () => <ScopeWbsBacklogSvg />,
  },
  'cpm-network': {
    classTag: 'Clase 6',
    title: 'Diagrama de Red CPM (Ruta Crítica, ES/EF y Holguras)',
    render: () => <CpmNetworkSvg />,
  },
  'budget-risk-layers': {
    classTag: 'Clase 7',
    title: 'Capas del Presupuesto: Línea Base (BAC), Contingencia y Gestión',
    render: () => <BudgetRiskLayersSvg />,
  },
  'execution-qa-loop': {
    classTag: 'Clase 9',
    title: 'Ciclo de Ejecución: Kickoff, QA Gates, Issue Triage y RCA',
    render: () => <ExecutionQaLoopSvg />,
  },
  'contract-risk-spectrum': {
    classTag: 'Clase 10',
    title: 'Espectro Contractual de Riesgo (FFP ↔ Target ↔ T&M ↔ Cost-Reimb.)',
    render: () => <ContractRiskSpectrumSvg />,
  },
  'evm-stress': {
    classTag: 'Clase 11',
    title: 'Curva S de Valor Ganado (PV · EV · AC · BAC)',
    render: () => <EvmStressSvg pv={1200} ev={1000} ac={1250} bac={2000} />,
  },
  'ccb-change-flow': {
    classTag: 'Clase 12',
    title: 'Control Integrado de Cambios (CR → Impacto → CCB → UAT)',
    render: () => <CcbChangeFlowSvg />,
  },
  'kanban-dora-flow': {
    classTag: 'Clase 13',
    title: 'Tablero Kanban (WIP), Ley de Little y Métricas DORA',
    render: () => <KanbanDoraFlowSvg />,
  },
  'hybrid-governance': {
    classTag: 'Clase 13',
    title: 'Gobernanza Híbrida y Tailoring Continuo',
    render: () => <HybridGovernanceSvg />,
  },
};

export function DiagramCard({ diagramId }: { diagramId: DiagramId }) {
  const [expanded, setExpanded] = useState(false);
  const meta = DIAGRAM_META[diagramId];

  return (
    <div className="rounded-xl border border-slate-700/80 bg-slate-900/70 p-3 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-sky-300">
          {meta.title}
        </p>
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="min-h-[44px] inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 text-xs font-medium text-slate-200 hover:bg-slate-700 shrink-0"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          Ampliar
        </button>
      </div>

      {meta.render()}

      <p className="text-[11px] text-slate-400">
        Toca cada bloque del diagrama para ver su explicación puntual.
      </p>

      {expanded && (
        <DiagramModal title={meta.title} onClose={() => setExpanded(false)}>
          {meta.render()}
        </DiagramModal>
      )}
    </div>
  );
}

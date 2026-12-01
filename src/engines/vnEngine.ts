import type { VisualNovelGraph, VnEnding, VnMetrics, VnNode } from '@/types/curriculum';
import type { DecisionLedgerEntry, VnRunRecord } from '@/types/persistence';

export interface ActiveVnSession {
  vnId: string;
  currentNodeId: string | null;
  metrics: VnMetrics;
  flags: string[];
  ledger: DecisionLedgerEntry[];
  resolvedEnding: VnEnding | null;
}

export function clampMetric(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function createVnSession(graph: VisualNovelGraph): ActiveVnSession {
  return {
    vnId: graph.id,
    currentNodeId: graph.startNodeId,
    metrics: { ...graph.initialMetrics },
    flags: [],
    ledger: [],
    resolvedEnding: null,
  };
}

export function resolveNodeNarrative(node: VnNode, flags: string[]): string {
  const flagSet = new Set(flags);
  const parts: string[] = [];
  if (node.conditionalNarratives) {
    for (const cond of node.conditionalNarratives) {
      if (cond.requiredFlags.every((f) => flagSet.has(f))) {
        parts.push(cond.text);
      }
    }
  }
  parts.push(node.narrative);
  return parts.join(' ');
}

export function resolveVnEnding(
  graph: VisualNovelGraph,
  metrics: VnMetrics,
  flags: string[],
): VnEnding {
  const flagSet = new Set(flags);
  const avg = Math.round(
    (metrics.valor + metrics.cronograma + metrics.presupuestoRiesgo + metrics.confianza) / 4,
  );

  for (const ending of graph.endings) {
    const c = ending.condition;
    if (c.minValor !== undefined && metrics.valor < c.minValor) continue;
    if (c.maxValor !== undefined && metrics.valor > c.maxValor) continue;
    if (c.minConfianza !== undefined && metrics.confianza < c.minConfianza) continue;
    if (c.minPresupuestoRiesgo !== undefined && metrics.presupuestoRiesgo < c.minPresupuestoRiesgo) {
      continue;
    }
    if (c.minAverage !== undefined && avg < c.minAverage) continue;
    if (c.maxAverage !== undefined && avg > c.maxAverage) continue;
    if (c.requiredFlags && !c.requiredFlags.every((f) => flagSet.has(f))) continue;
    if (c.forbiddenFlags && c.forbiddenFlags.some((f) => flagSet.has(f))) continue;
    return ending;
  }

  return (
    graph.endings.find((e) => e.id === graph.fallbackEndingId) ??
    graph.endings[graph.endings.length - 1]!
  );
}

export function applyVnChoice(
  graph: VisualNovelGraph,
  session: ActiveVnSession,
  choiceId: string,
): ActiveVnSession {
  if (!session.currentNodeId) {
    return session;
  }
  const node = graph.nodes.find((n) => n.id === session.currentNodeId);
  if (!node) {
    throw new Error(`Nodo de novela visual inexistente: ${session.currentNodeId}`);
  }
  const choice = node.choices.find((c) => c.choiceId === choiceId);
  if (!choice) {
    throw new Error(`Opción inválida ${choiceId} en nodo ${node.id}`);
  }

  const nextMetrics: VnMetrics = {
    valor: clampMetric(session.metrics.valor + choice.deltas.valor),
    cronograma: clampMetric(session.metrics.cronograma + choice.deltas.cronograma),
    presupuestoRiesgo: clampMetric(
      session.metrics.presupuestoRiesgo + choice.deltas.presupuestoRiesgo,
    ),
    confianza: clampMetric(session.metrics.confianza + choice.deltas.confianza),
  };

  const nextFlags = Array.from(new Set([...session.flags, ...choice.flagsAdded]));
  const nextLedger: DecisionLedgerEntry[] = [
    ...session.ledger,
    {
      step: node.step,
      nodeId: node.id,
      sceneTitle: node.sceneTitle,
      choiceId: choice.choiceId,
      choiceLabel: choice.label,
      consequenceNote: choice.consequenceNote,
      deltas: { ...choice.deltas },
      flagsAdded: [...choice.flagsAdded],
      linkedClassId: choice.linkedClassId,
      linkedSectionId: choice.linkedSectionId,
    },
  ];

  const isTerminal = choice.nextNodeId === null;
  const resolvedEnding = isTerminal ? resolveVnEnding(graph, nextMetrics, nextFlags) : null;

  return {
    vnId: session.vnId,
    currentNodeId: choice.nextNodeId,
    metrics: nextMetrics,
    flags: nextFlags,
    ledger: nextLedger,
    resolvedEnding,
  };
}

export function buildVnRunRecord(
  graph: VisualNovelGraph,
  session: ActiveVnSession,
  nowIso: string = new Date().toISOString(),
): VnRunRecord {
  if (!session.resolvedEnding) {
    throw new Error('No se puede guardar una corrida sin final resuelto.');
  }
  return {
    runId: `vn-${graph.id}-${nowIso}`,
    vnId: graph.id,
    isPilot: graph.isPilot,
    timestamp: nowIso,
    endingId: session.resolvedEnding.id,
    finalMetrics: { ...session.metrics },
    ledger: [...session.ledger],
  };
}

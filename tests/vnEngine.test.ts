import { describe, expect, it } from 'vitest';
import { pilotVnPreview } from '@/data/vns/pilot-vn-preview';
import { vnT1 } from '@/data/vns/vn-t1';
import { vnT2 } from '@/data/vns/vn-t2';
import { vnT3 } from '@/data/vns/vn-t3';
import { vnT4 } from '@/data/vns/vn-t4';
import {
  applyVnChoice,
  buildVnRunRecord,
  createVnSession,
  resolveNodeNarrative,
} from '@/engines/vnEngine';
import type { VisualNovelGraph } from '@/types/curriculum';

function collectReachableEndings(graph: VisualNovelGraph): Set<string> {
  const found = new Set<string>();
  const nodeMap = new Map(graph.nodes.map((n) => [n.id, n]));

  function walk(session: ReturnType<typeof createVnSession>, depth: number) {
    if (!session.currentNodeId) {
      expect(depth).toBe(graph.minDepth);
      if (session.resolvedEnding) found.add(session.resolvedEnding.id);
      return;
    }
    const node = nodeMap.get(session.currentNodeId)!;
    for (const ch of node.choices) {
      walk(applyVnChoice(graph, session, ch.choiceId), depth + 1);
    }
  }

  walk(createVnSession(graph), 0);
  return found;
}

describe('vnEngine (Pilot + All 4 Tramo Visual Novels)', () => {
  it('reaches all 3 endings in pilot-vn-preview and enforces [0,100] clamping', () => {
    const endings = collectReachableEndings(pilotVnPreview);
    expect(endings.size).toBe(3);

    let s = createVnSession(pilotVnPreview);
    s = applyVnChoice(pilotVnPreview, s, 'c1-forzar');
    expect(s.metrics.valor).toBeGreaterThanOrEqual(0);
    expect(s.metrics.valor).toBeLessThanOrEqual(100);
    const node2 = pilotVnPreview.nodes.find((n) => n.id === s.currentNodeId)!;
    expect(resolveNodeNarrative(node2, s.flags)).toContain('140 reclamos');

    s = applyVnChoice(pilotVnPreview, s, 'c2-ignorar');
    s = applyVnChoice(pilotVnPreview, s, 'c3-output');
    const rec = buildVnRunRecord(pilotVnPreview, s);
    expect(rec.isPilot).toBe(true);
    expect(rec.ledger).toHaveLength(3);
  });

  it('reaches all 5 distinct endings across vn-t1, vn-t2, vn-t3 and vn-t4 with depth >= 6', () => {
    for (const graph of [vnT1, vnT2, vnT3, vnT4]) {
      expect(graph.isPilot).toBe(false);
      expect(graph.minDepth).toBe(6);
      const endings = collectReachableEndings(graph);
      expect(endings.size, `${graph.id} endings`).toBe(5);
    }
  });
});

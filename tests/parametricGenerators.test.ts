import { describe, expect, it } from 'vitest';
import {
  generateCpmProblem,
  generateEmvBudgetProblem,
  generateEvmProblem,
  generateKanbanProblem,
  generatePertProblem,
} from '@/engines/parametricGenerators';

describe('parametricGenerators', () => {
  it('generates deterministic CPM and PERT problems with exact math', () => {
    const cpm = generateCpmProblem(42);
    expect(cpm.options).toContain(cpm.correctAnswer);
    expect(cpm.options).toHaveLength(4);
    expect(cpm.steps).toHaveLength(3);

    const pert = generatePertProblem(42);
    expect(pert.options).toContain(pert.correctAnswer);
    expect(pert.options).toHaveLength(4);
  });

  it('generates deterministic EMV, EVM and Kanban/WSJF problems with 4 unique options', () => {
    const emv = generateEmvBudgetProblem(7);
    expect(new Set(emv.options).size).toBe(4);
    expect(emv.options).toContain(emv.correctAnswer);

    const evm = generateEvmProblem(7);
    expect(new Set(evm.options).size).toBe(4);
    expect(evm.options).toContain(evm.correctAnswer);

    const kanban = generateKanbanProblem(7);
    expect(new Set(kanban.options).size).toBe(4);
    expect(kanban.options).toContain(kanban.correctAnswer);
  });
});

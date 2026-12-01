export interface ParametricQuestion {
  id: string;
  domain: 'CPM' | 'PERT' | 'EMV' | 'EVM' | 'Kanban';
  title: string;
  prompt: string;
  formulaHint: { lhs: string; num: string; den?: string };
  options: string[];
  correctAnswer: string;
  steps: string[];
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randInt(rng: () => number, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function uniqueDistractors(correct: string, candidates: string[]): string[] {
  const seen = new Set<string>([correct]);
  const out: string[] = [correct];
  for (const c of candidates) {
    if (!seen.has(c)) {
      seen.add(c);
      out.push(c);
      if (out.length === 4) break;
    }
  }
  return out;
}

export function generateCpmProblem(seed: number): ParametricQuestion {
  const rng = mulberry32(seed);
  const dA = randInt(rng, 2, 5);
  const dB = randInt(rng, 5, 9);
  const dC = randInt(rng, 2, dB - 2);
  const dD = randInt(rng, 3, 6);

  // Network: A -> B -> D and A -> C -> D
  const total = dA + dB + dD;
  const floatC = dB - dC;
  const correct = `${total} días (holgura de C = ${floatC} días)`;
  const options = uniqueDistractors(correct, [
    `${dA + dC + dD} días (holgura de C = ${floatC} días)`,
    `${total} días (holgura de C = 0 días)`,
    `${dA + dB + dC + dD} días (holgura de C = ${dB} días)`,
  ]);

  return {
    id: `cpm-${seed}`,
    domain: 'CPM',
    title: 'Clase 6 · Ruta Crítica y Holgura Total',
    prompt: `En un proyecto de SaludConecta: A (${dA}d) precede a B (${dB}d) y a C (${dC}d); tanto B como C preceden a D (${dD}d). ¿Cuál es la duración mínima y la holgura total de C?`,
    formulaHint: { lhs: 'Holgura', num: 'LS − ES = LF − EF' },
    options,
    correctAnswer: correct,
    steps: [
      `Forward Pass: Ruta A→B→D = ${dA} + ${dB} + ${dD} = ${total} días; Ruta A→C→D = ${dA} + ${dC} + ${dD} = ${dA + dC + dD} días.`,
      `La ruta crítica es la secuencia más larga: A→B→D (${total} días, holgura 0).`,
      `Backward Pass en C: LF_C = LS_D = ${dA + dB}, LS_C = ${dA + dB} − ${dC} = ${dA + dB - dC}. Holgura(C) = LS_C − ES_C = ${dA + dB - dC} − ${dA} = ${floatC} días.`,
    ],
  };
}

export function generatePertProblem(seed: number): ParametricQuestion {
  const rng = mulberry32(seed);
  const o = randInt(rng, 2, 5);
  const m = o + randInt(rng, 2, 5);
  // pick p so o + 4m + p is divisible by 6
  const base = o + 4 * m;
  const rem = (6 - (base % 6)) % 6;
  const p = m + 3 + ((rem - ((m + 3) % 6) + 6) % 6);
  const te = (o + 4 * m + p) / 6;
  const sd = Number(((p - o) / 6).toFixed(2));

  const correct = `tE = ${te} días (SD = ${sd})`;
  const avgSimple = Number(((o + m + p) / 3).toFixed(2));
  const options = uniqueDistractors(correct, [
    `tE = ${avgSimple} días (SD = ${sd})`,
    `tE = ${m} días (SD = ${Number(((p - o) / 3).toFixed(2))})`,
    `tE = ${te + 1} días (SD = ${sd})`,
    `tE = ${te - 1} días (SD = ${Number(((p - o) / 2).toFixed(2))})`,
  ]);

  return {
    id: `pert-${seed}`,
    domain: 'PERT',
    title: 'Clase 6/7 · Estimación PERT de 3 Puntos',
    prompt: `Para integrar una pasarela de pagos: Optimista (O) = ${o} días, Más probable (M) = ${m} días y Pesimista (P) = ${p} días. Calcula la duración esperada tE y desviación estándar SD.`,
    formulaHint: { lhs: 'tE', num: 'O + 4M + P', den: '6' },
    options,
    correctAnswer: correct,
    steps: [
      `tE = (${o} + 4×${m} + ${p}) / 6 = ${o + 4 * m + p} / 6 = ${te} días.`,
      `SD = (P − O) / 6 = (${p} − ${o}) / 6 = ${sd} días.`,
    ],
  };
}

export function generateEmvBudgetProblem(seed: number): ParametricQuestion {
  const rng = mulberry32(seed);
  const baseEst = randInt(rng, 40, 80) * 1000;
  const p1 = randInt(rng, 2, 5) * 10; // %
  const i1 = randInt(rng, 5, 12) * 1000;
  const p2 = randInt(rng, 1, 4) * 10;
  const i2 = randInt(rng, 4, 9) * 1000;
  const mgmt = randInt(rng, 5, 10) * 1000;

  const emv1 = Math.round((p1 / 100) * i1);
  const emv2 = Math.round((p2 / 100) * i2);
  const contingency = emv1 + emv2;
  const costBaseline = baseEst + contingency;
  const totalBudget = costBaseline + mgmt;

  const correct = `Línea Base = S/ ${costBaseline.toLocaleString('en-US')} (Total = S/ ${totalBudget.toLocaleString('en-US')})`;
  const options = uniqueDistractors(correct, [
    `Línea Base = S/ ${baseEst.toLocaleString('en-US')} (Total = S/ ${(baseEst + mgmt).toLocaleString('en-US')})`,
    `Línea Base = S/ ${totalBudget.toLocaleString('en-US')} (Total = S/ ${(totalBudget + contingency).toLocaleString('en-US')})`,
    `Línea Base = S/ ${(baseEst + i1 + i2).toLocaleString('en-US')} (Total = S/ ${(baseEst + i1 + i2 + mgmt).toLocaleString('en-US')})`,
  ]);

  return {
    id: `emv-${seed}`,
    domain: 'EMV',
    title: 'Clase 7 · EMV, Contingencia y Línea Base de Costos',
    prompt: `Estimación base = S/ ${baseEst}. Amenaza 1: ${p1}% prob. × S/ ${i1}. Amenaza 2: ${p2}% prob. × S/ ${i2}. Reserva de gestión = S/ ${mgmt}. ¿Cuál es la Línea Base (BAC) y el Presupuesto Total?`,
    formulaHint: { lhs: 'EMV', num: 'Probabilidad × Impacto' },
    options,
    correctAnswer: correct,
    steps: [
      `EMV 1 = ${p1}% × ${i1} = S/ ${emv1}. EMV 2 = ${p2}% × ${i2} = S/ ${emv2}.`,
      `Reserva de Contingencia = ${emv1} + ${emv2} = S/ ${contingency}.`,
      `Cost Baseline (BAC) = Base + Contingencia = ${baseEst} + ${contingency} = S/ ${costBaseline}.`,
      `Presupuesto Total = Línea Base + Reserva de Gestión = ${costBaseline} + ${mgmt} = S/ ${totalBudget}.`,
    ],
  };
}

export function generateEvmProblem(seed: number): ParametricQuestion {
  const rng = mulberry32(seed);
  const bac = randInt(rng, 8, 14) * 10000;
  const pv = Math.round(bac * (randInt(rng, 5, 7) / 10));
  const ev = Math.round(pv * (randInt(rng, 75, 95) / 100));
  const ac = Math.round(ev * (randInt(rng, 108, 130) / 100));

  const cpi = Number((ev / ac).toFixed(2));
  const spi = Number((ev / pv).toFixed(2));
  const eac = Math.round(bac / (ev / ac));

  const correct = `CPI = ${cpi.toFixed(2)}, SPI = ${spi.toFixed(2)}, EAC = S/ ${eac.toLocaleString('en-US')}`;
  const options = uniqueDistractors(correct, [
    `CPI = ${(ac / ev).toFixed(2)}, SPI = ${spi.toFixed(2)}, EAC = S/ ${Math.round(bac * cpi).toLocaleString('en-US')}`,
    `CPI = ${spi.toFixed(2)}, SPI = ${cpi.toFixed(2)}, EAC = S/ ${eac.toLocaleString('en-US')}`,
    `CPI = ${cpi.toFixed(2)}, SPI = ${(pv / ev).toFixed(2)}, EAC = S/ ${(bac + (ac - ev)).toLocaleString('en-US')}`,
  ]);

  return {
    id: `evm-${seed}`,
    domain: 'EVM',
    title: 'Clase 11 · Earned Value Management (CPI, SPI, EAC)',
    prompt: `Datos a fecha de corte: BAC = S/ ${bac}, PV = S/ ${pv}, EV = S/ ${ev}, AC = S/ ${ac}. Calcula CPI, SPI y la EAC típica (BAC / CPI).`,
    formulaHint: { lhs: 'EAC', num: 'BAC', den: 'CPI = EV ÷ AC' },
    options,
    correctAnswer: correct,
    steps: [
      `CPI = EV / AC = ${ev} / ${ac} = ${cpi.toFixed(2)} (< 1 indica sobrecosto).`,
      `SPI = EV / PV = ${ev} / ${pv} = ${spi.toFixed(2)} (< 1 indica retraso).`,
      `EAC = BAC / (EV / AC) = ${bac} / ${(ev / ac).toFixed(4)} ≈ S/ ${eac}.`,
    ],
  };
}

export function generateKanbanProblem(seed: number): ParametricQuestion {
  const rng = mulberry32(seed);
  const throughput = randInt(rng, 2, 5); // items/semana
  const cycleTime = randInt(rng, 2, 4); // semanas
  const wip = throughput * cycleTime;

  const cod = randInt(rng, 4, 9) * 3;
  const size = 3;
  const wsjf = cod / size;

  const correct = `WIP = ${wip} ítems · WSJF = ${wsjf}`;
  const options = uniqueDistractors(correct, [
    `WIP = ${Math.max(1, Math.round(cycleTime / throughput))} ítems · WSJF = ${wsjf}`,
    `WIP = ${wip} ítems · WSJF = ${cod * size}`,
    `WIP = ${throughput + cycleTime} ítems · WSJF = ${wsjf + 1}`,
  ]);

  return {
    id: `kanban-${seed}`,
    domain: 'Kanban',
    title: 'Clase 13 · Ley de Little y Priorización WSJF',
    prompt: `Un tablero Kanban tiene Throughput = ${throughput} historias/semana y Cycle Time = ${cycleTime} semanas. Además, una historia tiene Cost of Delay = ${cod} y Job Size = ${size}. Calcula WIP promedio y WSJF.`,
    formulaHint: { lhs: 'WIP', num: 'Throughput × Cycle Time' },
    options,
    correctAnswer: correct,
    steps: [
      `Ley de Little: WIP ≈ Throughput × Cycle Time = ${throughput} × ${cycleTime} = ${wip} ítems en curso.`,
      `WSJF = Cost of Delay / Job Size = ${cod} / ${size} = ${wsjf}.`,
    ],
  };
}

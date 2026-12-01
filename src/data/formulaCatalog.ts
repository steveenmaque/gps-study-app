export interface FormulaCatalogItem {
  id: string;
  classTag: string;
  title: string;
  expression: {
    lhs: string;
    num: string;
    den?: string;
  };
  meaning: string;
}

export const formulaCatalog: FormulaCatalogItem[] = [
  {
    id: 'value-net',
    classTag: 'Clase 1 · Valor',
    title: 'Valor Neto Percibido',
    expression: {
      lhs: 'Valor Neto',
      num: 'Beneficios − (Costos + Disbeneficios)',
    },
    meaning:
      'El valor depende de la perspectiva de cada interesado y exige restar efectos colaterales negativos.',
  },
  {
    id: 'pert-te',
    classTag: 'Clase 6 · Cronograma',
    title: 'Estimación PERT de 3 Puntos',
    expression: {
      lhs: 'tE',
      num: 'O + 4M + P',
      den: '6',
    },
    meaning:
      'Pondera cuatro veces el escenario más probable (M) entre optimista (O) y pesimista (P); SD = (P − O) / 6.',
  },
  {
    id: 'cpm-float',
    classTag: 'Clase 6 · Ruta Crítica',
    title: 'Holgura Total (Total Float)',
    expression: {
      lhs: 'Holgura',
      num: 'LS − ES = LF − EF',
    },
    meaning:
      'Las actividades en la Ruta Crítica tienen holgura 0: cualquier atraso en ellas retrasa la fecha final del proyecto.',
  },
  {
    id: 'comm-channels',
    classTag: 'Clase 6 · Comunicaciones',
    title: 'Canales Potenciales de Comunicación',
    expression: {
      lhs: 'Canales',
      num: 'n (n − 1)',
      den: '2',
    },
    meaning:
      'Demuestra por qué agregar más personas al equipo dispara cuadráticamente la complejidad de coordinación.',
  },
  {
    id: 'emv-risk',
    classTag: 'Clase 7 · Riesgos y Reservas',
    title: 'Valor Monetario Esperado (EMV) y Cost Baseline',
    expression: {
      lhs: 'EMV',
      num: 'Probabilidad × Impacto',
    },
    meaning:
      'La suma de EMV de riesgos conocidos define la Reserva de Contingencia dentro de la Línea Base (BAC).',
  },
  {
    id: 'evm-cv-sv',
    classTag: 'Clase 11 · Valor Ganado',
    title: 'Variaciones de Costo (CV) y Cronograma (SV)',
    expression: {
      lhs: 'CV / SV',
      num: 'CV = EV − AC   |   SV = EV − PV',
    },
    meaning:
      'Valores negativos indican sobrecosto (CV < 0) o atraso frente a lo planificado (SV < 0).',
  },
  {
    id: 'evm-cpi',
    classTag: 'Clase 11 · Valor Ganado',
    title: 'Índice de Desempeño del Costo (CPI)',
    expression: {
      lhs: 'CPI',
      num: 'EV',
      den: 'AC',
    },
    meaning:
      'Mide cuántos soles de valor ganado obtienes por cada sol gastado. CPI < 1 indica sobrecosto.',
  },
  {
    id: 'evm-spi',
    classTag: 'Clase 11 · Valor Ganado',
    title: 'Índice de Desempeño del Cronograma (SPI)',
    expression: {
      lhs: 'SPI',
      num: 'EV',
      den: 'PV',
    },
    meaning:
      'Compara el avance ganado contra el valor planificado. No sustituye la lectura de la Ruta Crítica.',
  },
  {
    id: 'evm-eac',
    classTag: 'Clase 11 · Pronósticos',
    title: 'Estimación a la Conclusión (EAC típica)',
    expression: {
      lhs: 'EAC',
      num: 'BAC',
      den: 'CPI',
    },
    meaning:
      'Proyecta el costo total final asumiendo que la eficiencia de costo actual (CPI) se mantendrá. VAC = BAC − EAC.',
  },
  {
    id: 'evm-tcpi',
    classTag: 'Clase 11 · Pronósticos',
    title: 'Índice de Desempeño por Completar (TCPI)',
    expression: {
      lhs: 'TCPI',
      num: 'BAC − EV',
      den: 'BAC − AC',
    },
    meaning:
      'Indica la eficiencia de costo exigida en el trabajo restante para terminar dentro del BAC.',
  },
  {
    id: 'kanban-little',
    classTag: 'Clase 13 · Flujo Kanban',
    title: 'Ley de Little y Priorización WSJF',
    expression: {
      lhs: 'Cycle Time',
      num: 'WIP',
      den: 'Throughput',
    },
    meaning:
      'Para entregar más rápido (menor Cycle Time), reduce el WIP en lugar de saturar al equipo. WSJF = Cost of Delay ÷ Job Size.',
  },
];

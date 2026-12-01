import type { VisualNovelGraph } from '@/types/curriculum';

export const vnT3: VisualNovelGraph = {
  id: 'vn-t3',
  title: 'Simulador Tramo 3 · Riesgo, Ejecución y Contratos (C7, C9, C10)',
  subtitle:
    'Dirige a SaludConecta desde el cierre financiero de PE2 (Semana 7), cruzando el Examen Parcial hacia la Ejecución bajo incidentes (Semana 9) y la negociación contractual con proveedores (Semana 10).',
  isPilot: false,
  minDepth: 6,
  expectedEndings: 5,
  coveredClassIds: ['u2-c07', 'u3-c09', 'u3-c10'],
  initialMetrics: {
    valor: 65,
    cronograma: 60,
    presupuestoRiesgo: 60,
    confianza: 65,
  },
  startNodeId: 't3-n1',
  nodes: [
    {
      id: 't3-n1',
      step: 1,
      sceneTitle: 'Semana 7 · Cierre Financiero de PE2 antes del Examen Parcial',
      background: 'office',
      speaker: 'Lic. Marco Delgado (CFO de SaludConecta)',
      expression: 'neutral',
      narrative:
        'Faltan 48 horas para presentar el Plan Integrado PE2. El subtotal técnico de SaludConecta suma US$ 80,000, pero persisten dos amenazas fuertes (falla en pasarela de seguros y retrabajo de datos clínicos) y la gerencia pide un presupuesto defendible.',
      choices: [
        {
          choiceId: 't3-c1-emv',
          label: 'Calcular exposición por [[term:emv]] separando reserva de contingencia y gestión.',
          deltas: { valor: 10, cronograma: 0, presupuestoRiesgo: 15, confianza: 10 },
          flagsAdded: ['structured_reserves'],
          linkedClassId: 'u2-c07',
          linkedSectionId: 'u2-c07-t02',
          consequenceNote:
            'Definiste una [[term:cost_baseline]] trazable al registro de riesgos con autoridad explícita para cada reserva.',
          nextNodeId: 't3-n2',
        },
        {
          choiceId: 't3-c1-diez',
          label: 'Aplicar diez por ciento de [[term:contingency_reserve]] uniforme sobre el subtotal técnico.',
          deltas: { valor: -5, cronograma: 5, presupuestoRiesgo: -15, confianza: -5 },
          flagsAdded: ['unjustified_fixed_reserve'],
          linkedClassId: 'u2-c07',
          linkedSectionId: 'u2-c07-t02',
          consequenceNote:
            'Usaste un colchón arbitrario sin vincularlo con dueños ni disparadores del [[term:risk_register]].',
          nextNodeId: 't3-n2',
        },
        {
          choiceId: 't3-c1-omitir',
          label: 'Aprobar la línea base de US$ 80,000 dejando la [[term:management_reserve]] en directorio.',
          deltas: { valor: -10, cronograma: 10, presupuestoRiesgo: -25, confianza: -15 },
          flagsAdded: ['underfunded_baseline'],
          linkedClassId: 'u2-c07',
          linkedSectionId: 'u2-c07-t01',
          consequenceNote:
            'Caíste en falsa precisión dejando al proyecto sin colchón gobernado frente a desvíos previsibles.',
          nextNodeId: 't3-n2',
        },
      ],
    },
    {
      id: 't3-n2',
      step: 2,
      sceneTitle: 'Estrategia Make-or-Buy y Choque de Costos Cloud',
      background: 'board',
      speaker: 'Dra. Elena Paredes (Sponsor)',
      expression: 'alert',
      narrative:
        'Para el motor OCR con IA que digitaliza recetas médicas, el proveedor cloud anuncia un alza del 18 % y consumo mínimo anual. Debemos cerrar la [[term:sourcing_strategy]] dentro de PE2.',
      conditionalNarratives: [
        {
          requiredFlags: ['structured_reserves'],
          text: 'Gracias a la estructura clara de reservas aprobada ayer, el CFO respalda evaluar opciones por costo total de ciclo de vida.',
        },
        {
          requiredFlags: ['underfunded_baseline'],
          text: 'Sin reservas aprobadas, cualquier alza tarifaria amenaza de inmediato con romper la caja del proyecto.',
        },
      ],
      choices: [
        {
          choiceId: 't3-c2-tco',
          label: 'Evaluar [[term:make_or_buy]] por costo a tres años exigiendo portabilidad abierta.',
          deltas: { valor: 10, cronograma: 0, presupuestoRiesgo: 10, confianza: 10 },
          flagsAdded: ['tco_sourcing_matrix'],
          linkedClassId: 'u2-c07',
          linkedSectionId: 'u2-c07-t05',
          consequenceNote:
            'Integraste costo de ciclo de vida, privacidad clínica y estrategia de salida en el plan de abastecimiento.',
          nextNodeId: 't3-n3',
        },
        {
          choiceId: 't3-c2-barato',
          label: 'Contratar la API externa de menor tarifa optimizando el [[term:tco]] de primer año.',
          deltas: { valor: -10, cronograma: 10, presupuestoRiesgo: -10, confianza: -10 },
          flagsAdded: ['unchecked_ffp_lockin'],
          linkedClassId: 'u2-c07',
          linkedSectionId: 'u2-c07-t05',
          consequenceNote:
            'Priorizaste el precio inicial ignorando formatos cerrados y costos ocultos de migración futura.',
          nextNodeId: 't3-n3',
        },
        {
          choiceId: 't3-c2-interno',
          label: 'Desarrollar el motor OCR internamente con el equipo actual evitando [[term:vendor_lock_in]].',
          deltas: { valor: 0, cronograma: -20, presupuestoRiesgo: -10, confianza: -5 },
          flagsAdded: ['overstretched_inhouse'],
          linkedClassId: 'u2-c07',
          linkedSectionId: 'u2-c07-t06',
          consequenceNote:
            'Desalineaste recursos frente al cronograma comprometiendo la ruta crítica de PE2.',
          nextNodeId: 't3-n3',
        },
      ],
    },
    {
      id: 't3-n3',
      step: 3,
      sceneTitle: 'Semana 9 · Ejecución bajo Fuego: Error 503 y Presión de Demo',
      background: 'warroom',
      speaker: 'Ing. Sofía Ramos (QA Lead)',
      expression: 'stressed',
      narrative:
        'Superado el Examen Parcial, arranca la Ejecución real. A 72 horas de la demo ante la junta médica, la API externa de identidad falla con error 503 en 38 % de accesos y QA detecta un defecto crítico en permisos.',
      conditionalNarratives: [
        {
          requiredFlags: ['tco_sourcing_matrix'],
          text: 'El adaptador de salida que exigiste en el diseño permite aislar el fallo de identidad en un solo componente.',
        },
        {
          requiredFlags: ['unchecked_ffp_lockin'],
          text: 'Al haber elegido el proveedor barato sin SLA estricto, su mesa de soporte no responde llamadas de emergencia.',
        },
      ],
      choices: [
        {
          choiceId: 't3-c3-triage',
          label: 'Priorizar en [[term:issue_log]], usar respaldo temporal y sostener la compuerta de pruebas.',
          deltas: { valor: 10, cronograma: -5, presupuestoRiesgo: 10, confianza: 10 },
          flagsAdded: ['disciplined_qa_triage'],
          linkedClassId: 'u3-c09',
          linkedSectionId: 'u3-c09-t02',
          consequenceNote:
            'Separaste presión comercial de prioridad técnica, manteniendo el control preventivo de [[term:qa]].',
          nextNodeId: 't3-n4',
        },
        {
          choiceId: 't3-c3-forzar',
          label: 'Presentar la demo con entorno acotado y cerrar la [[term:quality_gate]] justo al terminar.',
          deltas: { valor: -15, cronograma: 10, presupuestoRiesgo: -15, confianza: -15 },
          flagsAdded: ['ignored_qa_gate'],
          linkedClassId: 'u3-c09',
          linkedSectionId: 'u3-c09-t03',
          consequenceNote:
            'Convertiste un defecto detectable temprano en exposición directa en producción.',
          nextNodeId: 't3-n4',
        },
        {
          choiceId: 't3-c3-verde',
          label: 'Mantener el [[term:rag_status]] estable ante la junta mientras el equipo resuelve hoy mismo.',
          deltas: { valor: -10, cronograma: 5, presupuestoRiesgo: -10, confianza: -20 },
          flagsAdded: ['sandbagged_status'],
          linkedClassId: 'u3-c09',
          linkedSectionId: 'u3-c09-t05',
          consequenceNote:
            'Practicaste sandbagging en el [[term:rag_status]], bloqueando el escalamiento oportuno del Sponsor.',
          nextNodeId: 't3-n4',
        },
      ],
    },
    {
      id: 't3-n4',
      step: 4,
      sceneTitle: 'Incidente de Despliegue Nocturno y Cultura de Aprendizaje',
      background: 'server',
      speaker: 'Carlos Vega (Líder SRE y Operaciones)',
      expression: 'stressed',
      narrative:
        'Durante la madrugada un script de actualización aplicó cambios simultáneos en cuatro nodos en lugar de uno por uno, degradando el portal durante 45 minutos antes de revertir.',
      conditionalNarratives: [
        {
          requiredFlags: ['ignored_qa_gate'],
          text: 'La falta de controles previos agravó la caída nocturna y multiplicó los tickets médicos al amanecer.',
        },
        {
          requiredFlags: ['sandbagged_status'],
          text: 'Como el reporte anterior mostraba todo en verde, la dirección exige explicaciones inmediatas por la sorpresa.',
        },
      ],
      choices: [
        {
          choiceId: 't3-c4-postmortem',
          label: 'Realizar análisis [[term:rca]] sin culpa e implantar liberaciones canario con reversión.',
          deltas: { valor: 10, cronograma: 5, presupuestoRiesgo: 10, confianza: 10 },
          flagsAdded: ['blameless_system_learning'],
          linkedClassId: 'u3-c09',
          linkedSectionId: 'u3-c09-t04',
          consequenceNote:
            'Transformaste el incidente en barandas automáticas y [[term:progressive_delivery]] reduciendo el [[term:blast_radius]].',
          nextNodeId: 't3-n5',
        },
        {
          choiceId: 't3-c4-culpa',
          label: 'Exigir doble firma gerencial previa en cada despliegue y sancionar el error operativo.',
          deltas: { valor: -10, cronograma: -10, presupuestoRiesgo: -5, confianza: -15 },
          flagsAdded: ['blame_culture_manual'],
          linkedClassId: 'u3-c09',
          linkedSectionId: 'u3-c09-t04',
          consequenceNote:
            'La cultura de culpa redujo la transparencia sin corregir el flujo técnico propenso a fallos.',
          nextNodeId: 't3-n5',
        },
        {
          choiceId: 't3-c4-parche',
          label: 'Estabilizar el servicio con reinicio controlado y retomar el plan de entregas del sprint.',
          deltas: { valor: -5, cronograma: 5, presupuestoRiesgo: -10, confianza: -5 },
          flagsAdded: ['skipped_learning'],
          linkedClassId: 'u3-c09',
          linkedSectionId: 'u3-c09-t06',
          consequenceNote:
            'Dejaste el conocimiento tácito sin codificar, aumentando el riesgo de repetir el mismo incidente.',
          nextNodeId: 't3-n5',
        },
      ],
    },
    {
      id: 't3-n5',
      step: 5,
      sceneTitle: 'Semana 10 · Licitación y Contrato del Módulo Analítico Externo',
      background: 'contract',
      speaker: 'Dra. Lucía Méndez (Asesora Legal y Procurement)',
      expression: 'neutral',
      narrative:
        'SaludConecta requiere contratar un integrador externo para el módulo analítico de reingresos hospitalarios, cuyo backlog aún evoluciona pero exige estricto cumplimiento de ciberseguridad y datos.',
      conditionalNarratives: [
        {
          requiredFlags: ['blameless_system_learning'],
          text: 'Gracias a las lecciones documentadas del incidente previo, Arquitectura aporta requisitos claros de observabilidad y seguridad por diseño.',
        },
      ],
      choices: [
        {
          choiceId: 't3-c5-rfp',
          label: 'Lanzar [[term:rfp]] por mejor valor con contrato por tiempo y materiales con tope.',
          deltas: { valor: 10, cronograma: 0, presupuestoRiesgo: 10, confianza: 10 },
          flagsAdded: ['aligned_contract_model'],
          linkedClassId: 'u3-c10',
          linkedSectionId: 'u3-c10-t05',
          consequenceNote:
            'Emparejaste la incertidumbre evolutiva con un contrato flexible acotado y criterios [[term:dora_eu]] de seguridad.',
          nextNodeId: 't3-n6',
        },
        {
          choiceId: 't3-c5-ffp',
          label: 'Contratar bajo modalidad [[term:ffp]] cerrado al menor costo para proteger el presupuesto.',
          deltas: { valor: -10, cronograma: 5, presupuestoRiesgo: -15, confianza: -10 },
          flagsAdded: ['unchecked_ffp_lockin'],
          linkedClassId: 'u3-c10',
          linkedSectionId: 'u3-c10-t05',
          consequenceNote:
            'Forzar precio fijo sobre un alcance ambiguo sembró el terreno para futuros conflictos contractuales.',
          nextNodeId: 't3-n6',
        },
        {
          choiceId: 't3-c5-reembolso',
          label: 'Acordar modalidad [[term:cost_reimbursable]] flexible priorizando velocidad de ajuste.',
          deltas: { valor: -5, cronograma: 5, presupuestoRiesgo: -20, confianza: -5 },
          flagsAdded: ['uncontrolled_cost_plus'],
          linkedClassId: 'u3-c10',
          linkedSectionId: 'u3-c10-t05',
          consequenceNote:
            'Retuviste todo el riesgo de costo en SaludConecta sin métricas de control sobre el proveedor.',
          nextNodeId: 't3-n6',
        },
      ],
    },
    {
      id: 't3-n6',
      step: 6,
      sceneTitle: 'Comité de Proveedores · Reclamación por Cambio de Esquema',
      background: 'retro',
      speaker: 'Director Comercial del Proveedor Integrador',
      expression: 'alert',
      narrative:
        'Un mes después de firmar, el proveedor presenta un reclamo formal por US$ 18,000 alegando cambios en el esquema de datos clínicos solicitados durante las pruebas y amenaza con pausar entregas.',
      conditionalNarratives: [
        {
          requiredFlags: ['unchecked_ffp_lockin'],
          text: 'La ambigüedad del SOW bajo precio fijo le da munición al proveedor para exigir adicionales elevados por cada ajuste.',
        },
        {
          requiredFlags: ['aligned_contract_model'],
          text: 'El registro de preguntas del RFP y las cláusulas de cambio del contrato ofrecen trazabilidad clara para analizar el reclamo.',
        },
      ],
      choices: [
        {
          choiceId: 't3-c6-adr',
          label: 'Auditar el [[term:sow]] vigente, revisar trazas y cerrar acuerdo mediante mediación.',
          deltas: { valor: 10, cronograma: 5, presupuestoRiesgo: 10, confianza: 10 },
          flagsAdded: ['resolved_via_adr'],
          linkedClassId: 'u3-c10',
          linkedSectionId: 'u3-c10-t06',
          consequenceNote:
            'Resolviste la disputa preservando la continuidad operativa y formalizando un protocolo de cambios.',
          nextNodeId: null,
        },
        {
          choiceId: 't3-c6-litigio',
          label: 'Rechazar el reclamo por escrito, suspender pagos y escalar la disputa a vía legal.',
          deltas: { valor: -15, cronograma: -20, presupuestoRiesgo: -20, confianza: -15 },
          flagsAdded: ['escalated_litigation'],
          linkedClassId: 'u3-c10',
          linkedSectionId: 'u3-c10-t06',
          consequenceNote:
            'El litigio paralizó la integración crítica y destruyó la relación colaborativa con el socio.',
          nextNodeId: null,
        },
        {
          choiceId: 't3-c6-ceder',
          label: 'Reconocer el monto adicional con ajuste al [[term:sla]] para asegurar la fecha de entrega.',
          deltas: { valor: -5, cronograma: 5, presupuestoRiesgo: -15, confianza: -5 },
          flagsAdded: ['uncontrolled_claim_payout'],
          linkedClassId: 'u3-c10',
          linkedSectionId: 'u3-c10-t06',
          consequenceNote:
            'Erosionaste el presupuesto al validar cobros informales sin control de cambios ni evidencia.',
          nextNodeId: null,
        },
      ],
    },
  ],
  endings: [
    {
      id: 'ending-t3-excelencia',
      title: 'Ejecución Resiliente y Contrato Gobernable',
      tone: 'success',
      badge: 'Final Óptimo',
      summary:
        'Cerraste PE2 con reservas justificadas por EMV y TCO, protegiste producción mediante triage y entrega progresiva sin cacería de culpables, y gobernaste al proveedor por Best Value y mediación basada en evidencia.',
      pmbokLesson:
        'Finanzas basadas en riesgo, calidad preventiva y contratos alineados con la incertidumbre forman un sistema único de entrega de valor.',
      condition: {
        minValor: 85,
        minConfianza: 80,
        minPresupuestoRiesgo: 80,
        forbiddenFlags: ['unjustified_fixed_reserve', 'ignored_qa_gate', 'unchecked_ffp_lockin'],
      },
    },
    {
      id: 'ending-t3-crisis-operativa',
      title: 'Colapso Financiero, Caída Crítica y Litigio',
      tone: 'critical',
      badge: 'Final Crítico',
      summary:
        'Presupuestar sin respaldo, saltar compuertas de calidad, ocultar problemas y escalar disputas a tribunales paralizó SaludConecta reproduciendo las peores fallas vistas en Australia, Google Cloud y EdIS.',
      pmbokLesson:
        'Cuando se rompen simultáneamente las barandas financieras, socio-técnicas y contractuales, el proyecto pierde valor, caja y confianza ejecutiva.',
      condition: {
        maxAverage: 45,
      },
    },
    {
      id: 'ending-t3-trampa-contrato',
      title: 'Atrapado en Vendor Lock-In y Disputas de Alcance',
      tone: 'warning',
      badge: 'Final Riesgo Contractual',
      summary:
        'Aunque sostuviste varios frentes técnicos, priorizar tarifas iniciales bajas y firmar precio fijo sin un SOW preciso ni salida abierta dejó a SaludConecta expuesta a sobrecostos y reclamos.',
      pmbokLesson:
        'Comprar barato o forzar FFP sobre alcance incierto no transfiere el riesgo: lo transforma en claims, lock-in y litigio diferido.',
      condition: {
        requiredFlags: ['unchecked_ffp_lockin'],
        maxValor: 75,
      },
    },
    {
      id: 'ending-t3-fragil-calidad',
      title: 'Entrega Acelerada con Deuda de Calidad',
      tone: 'warning',
      badge: 'Final Frágil',
      summary:
        'Cumpliste las demos inmediatas saltando quality gates, pero cada liberación expuso a pacientes y médicos a inestabilidad y retrabajo evitable en producción.',
      pmbokLesson:
        'En PMBOK® 8 la calidad es incorporada en el flujo, nunca una inspección prescindible para ganar unos días en el calendario.',
      condition: {
        requiredFlags: ['ignored_qa_gate'],
      },
    },
    {
      id: 'ending-t3-equilibrio-tenso',
      title: 'Operación Estable con Márgenes Ajustados',
      tone: 'mixed',
      badge: 'Final Intermedio',
      summary:
        'SaludConecta evitó un colapso mayor y cerró el tramo operando, pero reservas poco trazables, aprendizaje incompleto o concesiones costosas dejaron valor y margen financiero sobre la mesa.',
      pmbokLesson:
        'Sobrevivir a la ejecución requiere cerrar el ciclo completo: reservas con trigger, postmortems accionables y gobierno continuo del proveedor.',
      condition: {
        minAverage: 46,
      },
    },
  ],
  fallbackEndingId: 'ending-t3-equilibrio-tenso',
};

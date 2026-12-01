import type { VisualNovelGraph } from '@/types/curriculum';

export const pilotVnPreview: VisualNovelGraph = {
  id: 'pilot-vn-preview',
  title: 'Prólogo Piloto · Crisis de Go-Live en SaludConecta',
  subtitle:
    'Escenario aislado de 3 decisiones para validar el motor de novela visual en celular (sin afectar el futuro Tramo 1).',
  isPilot: true,
  minDepth: 3,
  expectedEndings: 3,
  coveredClassIds: ['u1-c01'],
  initialMetrics: {
    valor: 65,
    cronograma: 60,
    presupuestoRiesgo: 65,
    confianza: 60,
  },
  startNodeId: 'p1-n1',
  nodes: [
    {
      id: 'p1-n1',
      step: 1,
      sceneTitle: 'Comité Pre-Lanzamiento · 72 horas antes del Go-live',
      background: 'office',
      speaker: 'Dra. Elena Paredes (Sponsor)',
      expression: 'alert',
      narrative:
        'La clínica central exige activar el módulo de citas de SaludConecta este lunes para la foto institucional. Sin embargo, QA reporta errores intermitentes al sincronizar seguros médicos y el equipo operativo no ha sido capacitado.',
      choices: [
        {
          choiceId: 'c1-forzar',
          label: 'Mantener el [[term:golive]] el lunes con soporte dedicado para resolver incidencias.',
          deltas: { valor: -15, cronograma: 15, presupuestoRiesgo: -25, confianza: -15 },
          flagsAdded: ['pushed_unready_golive'],
          linkedClassId: 'u1-c01',
          linkedSectionId: 'u1-c01-case',
          consequenceNote:
            'Priorizaste la fecha sobre la preparación del sistema completo de entrega de valor.',
          nextNodeId: 'p1-n2',
        },
        {
          choiceId: 'c1-piloto',
          label: 'Iniciar un [[term:mvp]] controlado con diez médicos mientras cierran las pruebas.',
          deltas: { valor: 15, cronograma: -5, presupuestoRiesgo: 10, confianza: 15 },
          flagsAdded: ['controlled_mvp_pilot'],
          linkedClassId: 'u1-c01',
          linkedSectionId: 'u1-c01-t01',
          consequenceNote:
            'Protegiste el outcome clínico acotando el riesgo mediante entrega gradual.',
          nextNodeId: 'p1-n2',
        },
        {
          choiceId: 'c1-burocracia',
          label: 'Completar la revisión integral de los procesos formales antes de fijar nueva fecha.',
          deltas: { valor: -10, cronograma: -25, presupuestoRiesgo: 5, confianza: -10 },
          flagsAdded: ['rigid_bureaucracy'],
          linkedClassId: 'u1-c01',
          linkedSectionId: 'u1-c01-t03',
          consequenceNote:
            'Aplicaste procesos sin [[term:tailoring]], frenando la entrega sin atacar los datos.',
          nextNodeId: 'p1-n2',
        },
      ],
    },
    {
      id: 'p1-n2',
      step: 2,
      sceneTitle: 'Reacción del Área de Operaciones y Mesa de Ayuda',
      background: 'crisis',
      speaker: 'Carlos Vega (Líder de Operaciones)',
      expression: 'stressed',
      narrative:
        'El equipo de recepción médica advierte que el nuevo flujo duplica sus clics durante la atención presencial.',
      conditionalNarratives: [
        {
          requiredFlags: ['pushed_unready_golive'],
          text: 'Tras salir en vivo sin pruebas completas, la mesa de ayuda colapsó con 140 reclamos de seguros rechazados. Recepción volvió al Excel manual por desconfianza.',
        },
        {
          requiredFlags: ['controlled_mvp_pilot'],
          text: 'El piloto con 10 médicos detectó a tiempo que el formulario de seguros pedía datos redundantes. Aún estamos a tiempo de ajustar antes de escalar a toda la clínica.',
        },
        {
          requiredFlags: ['rigid_bureaucracy'],
          text: 'Mientras el equipo llena actas internas, la gerencia cuestiona por qué el presupuesto avanza sin que un solo paciente haya usado el módulo.',
        },
      ],
      choices: [
        {
          choiceId: 'c2-feedback',
          label: 'Abrir circuito de [[term:feedback]] con recepción y simplificar los pasos clave.',
          deltas: { valor: 15, cronograma: 0, presupuestoRiesgo: 10, confianza: 15 },
          flagsAdded: ['active_feedback_loop'],
          linkedClassId: 'u1-c01',
          linkedSectionId: 'u1-c01-t04',
          consequenceNote:
            'Cerraste el circuito de valor incorporando información real de operaciones.',
          nextNodeId: 'p1-n3',
        },
        {
          choiceId: 'c2-ignorar',
          label: 'Sostener el flujo acordado inicialmente para no alterar la línea de código actual.',
          deltas: { valor: -20, cronograma: 5, presupuestoRiesgo: -15, confianza: -20 },
          flagsAdded: ['ignored_disbenefits'],
          linkedClassId: 'u1-c01',
          linkedSectionId: 'u1-c01-t02',
          consequenceNote:
            'Ignoraste un [[term:disbenefit]] operativo serio que erosiona la adopción real.',
          nextNodeId: 'p1-n3',
        },
        {
          choiceId: 'c2-tercerizar',
          label: 'Reforzar recepción con personal temporal de apoyo mientras se adapta al sistema.',
          deltas: { valor: 5, cronograma: 10, presupuestoRiesgo: -20, confianza: 0 },
          flagsAdded: ['patched_with_cost'],
          linkedClassId: 'u1-c01',
          linkedSectionId: 'u1-c01-t02',
          consequenceNote:
            'Compraste tiempo a costa de presupuesto extra sin resolver la causa raíz del flujo.',
          nextNodeId: 'p1-n3',
        },
      ],
    },
    {
      id: 'p1-n3',
      step: 3,
      sceneTitle: 'Directorio de Cierre de Fase · Revisión de Valor',
      background: 'board',
      speaker: 'Comité de Portafolio',
      expression: 'neutral',
      narrative:
        'El directorio exige definir el criterio con el que reportarás el resultado de esta primera etapa ante la junta médica.',
      choices: [
        {
          choiceId: 'c3-valor',
          label: 'Reportar métricas de [[term:outcome]], ahorro en espera y plan de transferencia.',
          deltas: { valor: 15, cronograma: 5, presupuestoRiesgo: 10, confianza: 15 },
          flagsAdded: ['value_based_governance'],
          linkedClassId: 'u1-c01',
          linkedSectionId: 'u1-c01-t02',
          consequenceNote:
            'Alineaste la rendición de cuentas a las dos dimensiones de éxito de PMBOK® 8.',
          nextNodeId: null,
        },
        {
          choiceId: 'c3-output',
          label: 'Presentar avance de [[term:output]] técnico, módulos entregados y horas usadas.',
          deltas: { valor: -15, cronograma: 5, presupuestoRiesgo: -10, confianza: -15 },
          flagsAdded: ['output_only_reporting'],
          linkedClassId: 'u1-c01',
          linkedSectionId: 'u1-c01-t02',
          consequenceNote:
            'Confundiste el [[term:output]] técnico con el valor neto percibido por clínicos.',
          nextNodeId: null,
        },
        {
          choiceId: 'c3-reestructurar',
          label: 'Proponer pausar mejoras y reasignar recursos dentro del portafolio clínico.',
          deltas: { valor: 5, cronograma: -10, presupuestoRiesgo: 15, confianza: 5 },
          flagsAdded: ['portfolio_rebalance'],
          linkedClassId: 'u1-c01',
          linkedSectionId: 'u1-c01-t01',
          consequenceNote:
            'Usaste criterio de portafolio para frenar trabajo que no estaba generando valor.',
          nextNodeId: null,
        },
      ],
    },
  ],
  endings: [
    {
      id: 'ending-sustainable',
      title: 'Entrega Sostenible y Sistema Alineado',
      tone: 'success',
      badge: 'Final Óptimo',
      summary:
        'Protegiste la calidad antes de escalar, escuchaste a operaciones para eliminar disbeneficios y mediste el éxito por outcomes reales en pacientes y médicos.',
      pmbokLesson:
        'PMBOK® 8 premia el equilibrio entre eficacia de gestión, tailoring pragmático y circuito cerrado de valor.',
      condition: {
        minValor: 80,
        minConfianza: 75,
        forbiddenFlags: ['pushed_unready_golive'],
      },
    },
    {
      id: 'ending-crisis',
      title: 'Crisis de Adopción y Go-Live Fallido',
      tone: 'critical',
      badge: 'Final Crítico',
      summary:
        'Forzar la salida sin pruebas ni preparación operativa convirtió un proyecto de software en un problema de confianza y retrabajo institucional.',
      pmbokLesson:
        'Como ocurrió en Birmingham ERP, cuando fallan gobernanza, calidad y cambio, el riesgo deja de ser técnico.',
      condition: {
        maxAverage: 54,
      },
    },
    {
      id: 'ending-pyrrhic',
      title: 'Despliegue Funcional con Fricción Residual',
      tone: 'mixed',
      badge: 'Final Intermedio',
      summary:
        'El sistema sobrevivió y entregó avances parciales, pero la burocracia excesiva o parches costosos redujeron el valor neto percibido por la clínica.',
      pmbokLesson:
        'Un proyecto puede entregar outputs funcionales y aun así dejar valor sobre la mesa si descuida el tailoring o los disbeneficios.',
      condition: {
        minAverage: 55,
      },
    },
  ],
  fallbackEndingId: 'ending-pyrrhic',
};

import type { VisualNovelGraph } from '@/types/curriculum';

export const vnT2: VisualNovelGraph = {
  id: 'vn-t2',
  title: 'Simulador Tramo 2 · Definición y Plan de SaludConecta (C4–C6)',
  subtitle:
    'Toma 6 decisiones consecutivas sobre gobernanza, Business Case, interesados, alcance WBS/Backlog, ruta crítica CPM y recursos RACI antes de congelar el plan PE2.',
  isPilot: false,
  minDepth: 6,
  expectedEndings: 5,
  coveredClassIds: ['u1-c04', 'u2-c05', 'u2-c06'],
  initialMetrics: {
    valor: 65,
    cronograma: 60,
    presupuestoRiesgo: 65,
    confianza: 60,
  },
  startNodeId: 't2-n1',
  nodes: [
    {
      id: 't2-n1',
      step: 1,
      sceneTitle: 'Mesa de Iniciación · Autorización PE1 de SaludConecta',
      background: 'office',
      speaker: 'Dra. Elena Paredes (Sponsor)',
      expression: 'alert',
      narrative:
        'La clínica aprueba digitalizar el flujo de citas y receta electrónica de SaludConecta. Sin embargo, gerencia presiona para empezar a programar esta semana sin cerrar todavía los umbrales de autoridad ni el sustento de beneficios.',
      choices: [
        {
          choiceId: 't2-c1-governance',
          label: 'Fijar [[term:decision_rights]] con tolerancias y exclusiones en el acta inicial.',
          deltas: { valor: 10, cronograma: 5, presupuestoRiesgo: 10, confianza: 10 },
          flagsAdded: ['clear_governance'],
          linkedClassId: 'u1-c04',
          linkedSectionId: 'u1-c04-t01',
          consequenceNote:
            'Aplicaste "just enough governance": claridad de autoridad y límites sin burocracia excesiva.',
          nextNodeId: 't2-n2',
        },
        {
          choiceId: 't2-c1-rush',
          label: 'Firmar el [[term:project_charter]] ágil para iniciar diseño mientras se cierra el caso.',
          deltas: { valor: -10, cronograma: 10, presupuestoRiesgo: -15, confianza: -10 },
          flagsAdded: ['skipped_business_case'],
          linkedClassId: 'u1-c04',
          linkedSectionId: 'u1-c04-t02',
          consequenceNote:
            'Ganaste velocidad aparente de arranque, pero dejaste el proyecto sin criterios defendibles ni límites claros.',
          nextNodeId: 't2-n2',
        },
        {
          choiceId: 't2-c1-heavy',
          label: 'Canalizar aprobaciones de alcance e interfaz mediante el [[term:steering_committee]].',
          deltas: { valor: -5, cronograma: -15, presupuestoRiesgo: 5, confianza: -5 },
          flagsAdded: ['heavy_bureaucracy'],
          linkedClassId: 'u1-c04',
          linkedSectionId: 'u1-c04-t01',
          consequenceNote:
            'Instalaste gobernanza pesada: cada decisión cotidiana escalará al comité frenando al equipo.',
          nextNodeId: 't2-n2',
        },
      ],
    },
    {
      id: 't2-n2',
      step: 2,
      sceneTitle: 'Comité de Interesados · Resistencia Médica y Regulador',
      background: 'board',
      speaker: 'Dr. Mateo Quispe (Jefatura de Consultorios)',
      expression: 'stressed',
      narrative:
        'Tres médicos jefes advierten que el nuevo flujo aumentará su tiempo por consulta, mientras el Oficial de Protección de Datos exige revisar el consentimiento clínico antes de diseñar pantallas.',
      conditionalNarratives: [
        {
          requiredFlags: ['clear_governance'],
          text: 'Con el Charter y las tolerancias claras, el comité confía en tu mandato para ordenar las mesas de trabajo.',
        },
        {
          requiredFlags: ['skipped_business_case'],
          text: 'Sin un Benefits Plan aprobado, las áreas dudan qué problema real busca resolver SaludConecta y cuestionan la inversión.',
        },
        {
          requiredFlags: ['heavy_bureaucracy'],
          text: 'Las aprobaciones acumuladas ya retrasaron la primera sesión y los jefes médicos llegan molestos por falta de respuestas.',
        },
      ],
      choices: [
        {
          choiceId: 't2-c2-cocreate',
          label: 'Priorizar al regulador con [[term:salience_model]] y cocrear prototipos con los médicos.',
          deltas: { valor: 10, cronograma: 5, presupuestoRiesgo: 5, confianza: 15 },
          flagsAdded: ['aligned_stakeholders'],
          linkedClassId: 'u1-c04',
          linkedSectionId: 'u1-c04-t04',
          consequenceNote:
            'Involucraste realmente a los actores críticos en lugar de limitarte a enviar correos informativos.',
          nextNodeId: 't2-n3',
        },
        {
          choiceId: 't2-c2-emails',
          label: 'Mantener un boletín semanal ejecutivo con avances de diseño para no interrumpir consultas.',
          deltas: { valor: -10, cronograma: 5, presupuestoRiesgo: -10, confianza: -15 },
          flagsAdded: ['email_only_stakeholders'],
          linkedClassId: 'u1-c04',
          linkedSectionId: 'u1-c04-t04',
          consequenceNote:
            'Confundiste comunicar con involucrar: el rechazo operativo creció pese a los reportes enviados.',
          nextNodeId: 't2-n3',
        },
        {
          choiceId: 't2-c2-concede',
          label: 'Incorporar las solicitudes operativas de los jefes clínicos para asegurar su respaldo.',
          deltas: { valor: -5, cronograma: -10, presupuestoRiesgo: -15, confianza: 5 },
          flagsAdded: ['unfiltered_requests'],
          linkedClassId: 'u1-c04',
          linkedSectionId: 'u1-c04-t04',
          consequenceNote:
            'Compraste tranquilidad momentánea acumulando peticiones contradictorias sin respaldo de valor.',
          nextNodeId: 't2-n3',
        },
      ],
    },
    {
      id: 't2-n3',
      step: 3,
      sceneTitle: 'Taller de Alcance · Requisitos Funcionales, NFRs y Trazabilidad',
      background: 'office',
      speaker: 'Lucía Mendoza (Product Owner)',
      expression: 'neutral',
      narrative:
        'El equipo recopila 42 deseos de usuario redactados como "el portal debe ser rápido, intuitivo y seguro". Además, un patrocinador sugiere añadir un asistente predictivo con IA generativa.',
      conditionalNarratives: [
        {
          requiredFlags: ['aligned_stakeholders'],
          text: 'Gracias a los prototipos cocreados, los médicos validaron qué pasos realmente eliminan reprocesos en consulta.',
        },
        {
          requiredFlags: ['email_only_stakeholders'],
          text: 'Como no hubo sesiones JAD, los requisitos llegaron incompletos y llenos de contradicciones entre recepción y médicos.',
        },
        {
          requiredFlags: ['unfiltered_requests'],
          text: 'La lista creció con decenas de reportes locales que compiten por las mismas horas de ingeniería.',
        },
      ],
      choices: [
        {
          choiceId: 't2-c3-moscow',
          label: 'Priorizar por [[term:moscow]], cuantificar requisitos de latencia y trazar en matriz.',
          deltas: { valor: 10, cronograma: 5, presupuestoRiesgo: 10, confianza: 10 },
          flagsAdded: ['rigorous_scope'],
          linkedClassId: 'u2-c05',
          linkedSectionId: 'u2-c05-t02',
          consequenceNote:
            'Convertiste deseos vagos en requisitos medibles con trazabilidad hacia objetivos y pruebas.',
          nextNodeId: 't2-n4',
        },
        {
          choiceId: 't2-c3-vague',
          label: 'Mantener la lista de requisitos abierta y afinar criterios [[term:nfr]] durante el desarrollo.',
          deltas: { valor: -15, cronograma: 10, presupuestoRiesgo: -15, confianza: -10 },
          flagsAdded: ['vague_requirements'],
          linkedClassId: 'u2-c05',
          linkedSectionId: 'u2-c05-t02',
          consequenceNote:
            'Dejaste deuda de requisitos que detonará discusiones de aceptación en las pruebas finales.',
          nextNodeId: 't2-n4',
        },
        {
          choiceId: 't2-c3-gold',
          label: 'Incluir el asistente predictivo de IA en el alcance para potenciar el valor clínico.',
          deltas: { valor: -10, cronograma: -15, presupuestoRiesgo: -15, confianza: -5 },
          flagsAdded: ['added_gold_plating'],
          linkedClassId: 'u2-c05',
          linkedSectionId: 'u2-c05-t05',
          consequenceNote:
            'Introdujiste [[term:gold_plating]]: trabajo no pedido que consume plazo y multiplica el riesgo clínico.',
          nextNodeId: 't2-n4',
        },
      ],
    },
    {
      id: 't2-n4',
      step: 4,
      sceneTitle: 'Arquitectura del Trabajo · Estructura WBS, Backlog y Validación',
      background: 'warroom',
      speaker: 'Andrés Salazar (Tech Lead)',
      expression: 'alert',
      narrative:
        'La clínica exige hitos contractuales auditables por paquete, pero el equipo necesita iterar semanalmente los formularios de triaje. Debes fijar cómo estructurar el trabajo y validar entregables.',
      conditionalNarratives: [
        {
          requiredFlags: ['rigorous_scope'],
          text: 'Con la RTM y los NFRs medibles listos, resulta directo vincular entregables con pruebas objetivas.',
        },
        {
          requiredFlags: ['vague_requirements'],
          text: 'Sin criterios verificables, QA advierte que no sabe bajo qué umbral aprobar o rechazar cada pantalla.',
        },
        {
          requiredFlags: ['added_gold_plating'],
          text: 'El módulo extra de IA ya absorbió al equipo senior mientras las historias base siguen sin criterios de aceptación.',
        },
      ],
      choices: [
        {
          choiceId: 't2-c4-hybrid',
          label: 'Combinar [[term:wbs]] para hitos contractuales con lista de iteraciones y aceptación.',
          deltas: { valor: 10, cronograma: 5, presupuestoRiesgo: 10, confianza: 10 },
          flagsAdded: ['structured_hybrid_scope'],
          linkedClassId: 'u2-c05',
          linkedSectionId: 'u2-c05-t04',
          consequenceNote:
            'Conectaste gobernanza contractual arriba con entrega iterativa y criterios claros de validación abajo.',
          nextNodeId: 't2-n5',
        },
        {
          choiceId: 't2-c4-bigbang',
          label: 'Fijar el inventario cerrado de módulos y ejecutar [[term:validation]] integral al cierre.',
          deltas: { valor: -15, cronograma: 0, presupuestoRiesgo: -20, confianza: -15 },
          flagsAdded: ['deferred_validation'],
          linkedClassId: 'u2-c05',
          linkedSectionId: 'u2-c05-t05',
          consequenceNote:
            'Replicaste el riesgo del caso Sonos: acumular entregas sin validación temprana ante usuarios reales.',
          nextNodeId: 't2-n5',
        },
        {
          choiceId: 't2-c4-backlog_chaos',
          label: 'Operar únicamente con [[term:product_backlog]] flexible reordenado cada semana según demanda.',
          deltas: { valor: -5, cronograma: -10, presupuestoRiesgo: -10, confianza: -10 },
          flagsAdded: ['chaotic_backlog'],
          linkedClassId: 'u2-c05',
          linkedSectionId: 'u2-c05-t04',
          consequenceNote:
            'Sin estructura ni Definition of Done, el backlog derivó en caos sin trazabilidad contractual.',
          nextNodeId: 't2-n5',
        },
      ],
    },
    {
      id: 't2-n5',
      step: 5,
      sceneTitle: 'Sala de Planificación · Ruta Crítica CPM y Presión de Fecha',
      background: 'crisis',
      speaker: 'Sofía Castro (Líder de QA y Releases)',
      expression: 'stressed',
      narrative:
        'Al modelar el cronograma, la ruta crítica pasa por Identidad MFA, Integración HIS, Pruebas de Carga y Piloto sumando 18 días, pero la campaña médica exige adelantar 3 días la salida.',
      conditionalNarratives: [
        {
          requiredFlags: ['structured_hybrid_scope'],
          text: 'Gracias a la WBS clara, cada paquete ya tiene actividades concretas y estimaciones de tres puntos.',
        },
        {
          requiredFlags: ['deferred_validation'],
          text: 'Al haber empujado toda la UAT para el final, cualquier retraso en integración golpea directamente la fecha límite.',
        },
        {
          requiredFlags: ['chaotic_backlog'],
          text: 'Como no había actividades trazadas al alcance, recién hoy emergen dependencias ocultas con el proveedor HIS.',
        },
      ],
      choices: [
        {
          choiceId: 't2-c5-cpm',
          label: 'Analizar arrastre en red y aplicar [[term:crashing]] selectivo en tareas críticas.',
          deltas: { valor: 10, cronograma: 15, presupuestoRiesgo: -5, confianza: 10 },
          flagsAdded: ['cpm_optimized'],
          linkedClassId: 'u2-c06',
          linkedSectionId: 'u2-c06-t02',
          consequenceNote:
            'Invertiste reserva aprobada únicamente en las tareas con drag real, recuperando días sin sacrificar calidad.',
          nextNodeId: 't2-n6',
        },
        {
          choiceId: 't2-c5-fasttrack',
          label: 'Ejecutar en paralelo integración y auditoría mediante [[term:fast_tracking]] técnico.',
          deltas: { valor: -5, cronograma: 5, presupuestoRiesgo: -20, confianza: -10 },
          flagsAdded: ['risky_fast_tracking'],
          linkedClassId: 'u2-c06',
          linkedSectionId: 'u2-c06-t02',
          consequenceNote:
            'La paralelización forzada disparó retrabajo e incidencias de integración entre backend y seguridad.',
          nextNodeId: 't2-n6',
        },
        {
          choiceId: 't2-c5-guess',
          label: 'Ajustar duraciones internas con [[term:float]] estimado para cumplir la fecha comercial.',
          deltas: { valor: -15, cronograma: -15, presupuestoRiesgo: -15, confianza: -15 },
          flagsAdded: ['date_by_fiat'],
          linkedClassId: 'u2-c06',
          linkedSectionId: 'u2-c06-t01',
          consequenceNote:
            'El cronograma quedó convertido en una opinión optimista desconectada del modelo lógico.',
          nextNodeId: 't2-n6',
        },
      ],
    },
    {
      id: 't2-n6',
      step: 6,
      sceneTitle: 'Cierre de Planificación PE2 · Recursos Unicornio y Matriz RACI',
      background: 'retro',
      speaker: 'Comité Técnico PE2',
      expression: 'neutral',
      narrative:
        'Último ajuste antes de presentar PE2: el único especialista de Seguridad IAM está asignado a la vez a una tarea crítica y a otra paralela con 3 días de holgura, y nadie definió quién autoriza el rollback.',
      conditionalNarratives: [
        {
          requiredFlags: ['cpm_optimized'],
          text: 'La red CPM está limpia y muestra exactamente qué tarea paralela dispone de holgura utilizable.',
        },
        {
          requiredFlags: ['risky_fast_tracking'],
          text: 'El retrabajo generado por el solapamiento tiene al especialista IAM saturado revisando parches de urgencia.',
        },
        {
          requiredFlags: ['date_by_fiat'],
          text: 'Sin holguras calculadas, el equipo asume que todo es urgente y pelea por el tiempo del mismo especialista.',
        },
      ],
      choices: [
        {
          choiceId: 't2-c6-raci',
          label: 'Aplicar [[term:resource_smoothing]] con respaldo y fijar único aprobador en la matriz.',
          deltas: { valor: 10, cronograma: 10, presupuestoRiesgo: 10, confianza: 10 },
          flagsAdded: ['balanced_raci_capacity'],
          linkedClassId: 'u2-c06',
          linkedSectionId: 'u2-c06-t03',
          consequenceNote:
            'Resolviste el recurso unicornio usando holgura real y dejaste un único Accountable por decisión.',
          nextNodeId: null,
        },
        {
          choiceId: 't2-c6-leveling',
          label: 'Aplicar [[term:resource_leveling]] secuencial ajustando la fecha para proteger al experto.',
          deltas: { valor: 0, cronograma: -15, presupuestoRiesgo: 5, confianza: -5 },
          flagsAdded: ['extended_critical_path'],
          linkedClassId: 'u2-c06',
          linkedSectionId: 'u2-c06-t03',
          consequenceNote:
            'Evitaste la sobrecarga del especialista, pero al no usar suavizado ni backup extendiste la ruta crítica.',
          nextNodeId: null,
        },
        {
          choiceId: 't2-c6-sharedA',
          label: 'Compartir aprobación entre Seguridad y Líder Técnico en [[term:raci]] manteniendo fecha.',
          deltas: { valor: -10, cronograma: -10, presupuestoRiesgo: -15, confianza: -15 },
          flagsAdded: ['ambiguous_raci_overload'],
          linkedClassId: 'u2-c06',
          linkedSectionId: 'u2-c06-t03',
          consequenceNote:
            'Dejaste ambigüedad de mando en producción y un cronograma irreal sin descontar ceremonias ni soporte.',
          nextNodeId: null,
        },
      ],
    },
  ],
  endings: [
    {
      id: 'ending-t2-optimal',
      title: 'Plan Integrado PE2 Sólido y Gobernable',
      tone: 'success',
      badge: 'Final Óptimo',
      summary:
        'Articulaste gobernanza con tolerancias, cocreación de interesados, alcance híbrido WBS/Backlog trazado en RTM, optimización CPM basada en drag y matriz RACI con capacidad efectiva real.',
      pmbokLesson:
        'PMBOK® 8 premia la coherencia transversal: el valor autorizado en el Charter viaja intacto a requisitos medibles, ruta crítica realista y ownership único.',
      condition: {
        minValor: 85,
        minConfianza: 85,
        minPresupuestoRiesgo: 75,
        forbiddenFlags: [
          'skipped_business_case',
          'vague_requirements',
          'deferred_validation',
          'date_by_fiat',
          'added_gold_plating',
          'heavy_bureaucracy',
        ],
      },
    },
    {
      id: 'ending-t2-collapse',
      title: 'Colapso de Alcance, Cronograma y Confianza',
      tone: 'critical',
      badge: 'Final Crítico',
      summary:
        'La suma de iniciación sin Business Case, requisitos ambiguos, validación pospuesta, fechas por decreto y RACI difuso dejó el plan PE2 inejecutable ante el comité.',
      pmbokLesson:
        'Como enseñan ArriveCAN y Sonos, la prisa sin gobernanza, criterios medibles ni modelo lógico de capacidad destruye valor antes de salir a producción.',
      condition: {
        maxAverage: 45,
      },
    },
    {
      id: 'ending-t2-scope-drift',
      title: 'Alcance Inflado y Retrabajo por Gold Plating',
      tone: 'warning',
      badge: 'Final de Alcance Roto',
      summary:
        'Aunque mantuviste orden en otras etapas, incorporar funcionalidades de IA no solicitadas consumió holgura crítica, elevó costos y comprometió el foco sobre los requisitos Must.',
      pmbokLesson:
        'Tanto Gold Plating como Scope Creep erosionan el valor neto: toda idea nueva debe pasar evaluación de impacto y aprobación formal.',
      condition: {
        requiredFlags: ['added_gold_plating'],
        minAverage: 46,
      },
    },
    {
      id: 'ending-t2-delayed-governance',
      title: 'Gobernanza Pesada y Ruta Crítica Extendida',
      tone: 'warning',
      badge: 'Final Burocrático y Tardío',
      summary:
        'El exceso de firmas en comité sumado a una nivelación pasiva sin respaldos técnicos aseguró cumplimiento formal, pero empujó el cronograma mucho más allá de la ventana clínica.',
      pmbokLesson:
        'Gobernar no es acumular aprobaciones: aplica "just enough governance" y protege tus recursos unicornio con smoothing o capacitación de backup.',
      condition: {
        requiredFlags: ['heavy_bureaucracy', 'extended_critical_path'],
        minAverage: 46,
      },
    },
    {
      id: 'ending-t2-pyrrhic',
      title: 'Plan PE2 Aprobado con Fricción Residual',
      tone: 'mixed',
      badge: 'Final Intermedio',
      summary:
        'Lograste presentar un plan funcional de alcance y cronograma, pero concesiones tácticas o atajos de involucramiento dejaron riesgos latentes que exigirán vigilancia estrecha en ejecución.',
      pmbokLesson:
        'Un plan puede aprobarse formalmente y aun así arrastrar deuda de requisitos, capacidad sobreestimada o expectativas mal alineadas.',
      condition: {
        minAverage: 46,
      },
    },
  ],
  fallbackEndingId: 'ending-t2-pyrrhic',
};

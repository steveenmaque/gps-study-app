import type { VisualNovelGraph } from '@/types/curriculum';

export const vnT4: VisualNovelGraph = {
  id: 'vn-t4',
  title: 'Simulador Tramo 4 · Torre de Control, CCB y Flujo Híbrido en SaludConecta',
  subtitle:
    'Toma 6 decisiones consecutivas de monitoreo EVM, control integrado de cambios, UAT/entrega progresiva, límites WIP en Kanban y tailoring continuo bajo presión de lanzamiento.',
  isPilot: false,
  minDepth: 6,
  expectedEndings: 5,
  coveredClassIds: ['u3-c11', 'u3-c12', 'u4-c13'],
  initialMetrics: {
    valor: 65,
    cronograma: 60,
    presupuestoRiesgo: 65,
    confianza: 60,
  },
  startNodeId: 't4-n1',
  nodes: [
    {
      id: 't4-n1',
      step: 1,
      sceneTitle: 'Corte Semana 11 · Sala de Control EVM y Capacidad',
      background: 'warroom',
      speaker: 'Ing. Sofía Ramos (PMO / Controller)',
      expression: 'alert',
      narrative:
        'El corte semanal de SaludConecta arroja BAC = S/ 600k, PV = S/ 300k, EV = S/ 240k y AC = S/ 280k, lo que deja CPI = 0.86, SPI = 0.80 y un EAC proyectado de S/ 700k. Al mismo tiempo, el equipo de Datos opera al 121 % de capacidad y el Sponsor exige una fecha única inamovible de lanzamiento.',
      choices: [
        {
          choiceId: 't4-c1-forecast',
          label: 'Reportar el [[term:evm]] real, proyectar rangos P50 y P80 y aliviar carga en Datos.',
          deltas: { valor: 10, cronograma: 5, presupuestoRiesgo: 10, confianza: 10 },
          flagsAdded: ['honest_evm_forecast'],
          linkedClassId: 'u3-c11',
          linkedSectionId: 'u3-c11-t05',
          consequenceNote:
            'Transformaste datos crudos en forecast transparente P50/P80 y atacaste la sobrecarga sistémica.',
          nextNodeId: 't4-n2',
        },
        {
          choiceId: 't4-c1-rebaseline',
          label: 'Gestionar un [[term:rebaseline]] formal de costos para alinear metas al nuevo ritmo.',
          deltas: { valor: -15, cronograma: 0, presupuestoRiesgo: -15, confianza: -20 },
          flagsAdded: ['rebaseline_coverup'],
          linkedClassId: 'u3-c12',
          linkedSectionId: 'u3-c12-t05',
          consequenceNote:
            'Maquillaste una variación desfavorable sin corregir la causa raíz ni informar el riesgo real.',
          nextNodeId: 't4-n2',
        },
        {
          choiceId: 't4-c1-overtime',
          label: 'Sostener la fecha única comprometida asignando horas extra temporales en Datos.',
          deltas: { valor: -5, cronograma: 10, presupuestoRiesgo: -10, confianza: -5 },
          flagsAdded: ['sustained_overtime'],
          linkedClassId: 'u3-c11',
          linkedSectionId: 'u3-c11-t06',
          consequenceNote:
            'Compraste velocidad aparente aumentando fatiga, colas y riesgo de rotación en Datos.',
          nextNodeId: 't4-n2',
        },
      ],
    },
    {
      id: 't4-n2',
      step: 2,
      sceneTitle: 'Sesión Extraordinaria del CCB · Cambio Regulatorio y Latencia',
      background: 'board',
      speaker: 'Dra. Elena Paredes (Sponsor) y Comité CCB',
      expression: 'stressed',
      narrative:
        'Auditoría Clínica pide añadir MFA adaptativo y trazabilidad de IA antes de salir en vivo (+S/ 35k, +2 semanas, nueva librería). Simultáneamente, [[term:qc]] reporta que el buscador de citas marca 3.2 s en percentil 95 frente al criterio aprobado de ≤ 1.5 s.',
      conditionalNarratives: [
        {
          requiredFlags: ['honest_evm_forecast'],
          text: 'Gracias al tablero transparente de la semana 11, el comité ya conoce el EAC real y escucha con seriedad tus opciones.',
        },
        {
          requiredFlags: ['rebaseline_coverup'],
          text: 'Finanzas detectó inconsistencias entre el nuevo tablero verde y las facturas acumuladas, generando tensión en el comité.',
        },
        {
          requiredFlags: ['sustained_overtime'],
          text: 'Dos analistas de Datos reportaron errores por agotamiento tras la jornada extendida, elevando los hallazgos de prueba.',
        },
      ],
      choices: [
        {
          choiceId: 't4-c2-mcda',
          label: 'Evaluar vía [[term:mcda]] en el comité, corregir la latencia y lanzar por oleadas.',
          deltas: { valor: 10, cronograma: 5, presupuestoRiesgo: 10, confianza: 10 },
          flagsAdded: ['ccb_mcda_split'],
          linkedClassId: 'u3-c12',
          linkedSectionId: 'u3-c12-t02',
          consequenceNote:
            'Separaste el defecto de rendimiento de la CR y priorizaste trade-offs trazables en el CCB.',
          nextNodeId: 't4-n3',
        },
        {
          choiceId: 't4-c2-accept-all',
          label: 'Aprobar el pedido regulatorio en bloque en el [[term:ccb]] para integrarlo hoy.',
          deltas: { valor: -10, cronograma: -15, presupuestoRiesgo: -15, confianza: -10 },
          flagsAdded: ['scope_creep_uncontrolled'],
          linkedClassId: 'u3-c11',
          linkedSectionId: 'u3-c11-t03',
          consequenceNote:
            'Introdujiste scope creep multidominio sin respaldo de capacidad ni plan de regresión.',
          nextNodeId: 't4-n3',
        },
        {
          choiceId: 't4-c2-freeze',
          label: 'Congelar el alcance base actual y diferir los ajustes de latencia y MFA al poscierre.',
          deltas: { valor: -5, cronograma: 5, presupuestoRiesgo: -10, confianza: -10 },
          flagsAdded: ['rigid_freeze'],
          linkedClassId: 'u3-c12',
          linkedSectionId: 'u3-c12-t04',
          consequenceNote:
            'Confundiste control con rigidez y dejaste pasar un incumplimiento objetivo de criterios.',
          nextNodeId: 't4-n3',
        },
      ],
    },
    {
      id: 't4-n3',
      step: 3,
      sceneTitle: 'Incidencia con Proveedor API tras UAT · Riesgo en Producción',
      background: 'server',
      speaker: 'Mateo Silva (Arquitecto y Líder SRE)',
      expression: 'alert',
      narrative:
        'A diez días de la salida, el proveedor de firma digital modifica campos y límites de tasa de su API justo después de concluida la [[term:uat]] inicial. El riesgo materializado obliga a definir cómo validar y desplegar el ajuste.',
      conditionalNarratives: [
        {
          requiredFlags: ['ccb_mcda_split'],
          text: 'El equipo ya tiene priorizado el núcleo clínico gracias al acuerdo del CCB y puede concentrarse en proteger la integración.',
        },
        {
          requiredFlags: ['scope_creep_uncontrolled'],
          text: 'Con la librería nueva sumada a última hora, las dependencias técnicas de autenticación complican el entorno de pruebas.',
        },
        {
          requiredFlags: ['rigid_freeze'],
          text: 'Las clínicas usuarias siguen reclamando por la lentitud del buscador mientras llega este nuevo quiebre de API.',
        },
      ],
      choices: [
        {
          choiceId: 't4-c3-uat-canary',
          label: 'Registrar cambio, revalidar [[term:uat]] en clínica y activar despliegue canario.',
          deltas: { valor: 10, cronograma: -5, presupuestoRiesgo: 15, confianza: 10 },
          flagsAdded: ['validated_canary_ready'],
          linkedClassId: 'u3-c12',
          linkedSectionId: 'u3-c12-t07',
          consequenceNote:
            'Aseguraste evidencia de aceptación tras el cambio y acotaste el blast radius con despliegue canario.',
          nextNodeId: 't4-n4',
        },
        {
          choiceId: 't4-c3-bigbang',
          label: 'Actualizar el conector directo en todas las sedes para mantener el plazo.',
          deltas: { valor: -20, cronograma: 15, presupuestoRiesgo: -25, confianza: -20 },
          flagsAdded: ['big_bang_no_rollback'],
          linkedClassId: 'u3-c12',
          linkedSectionId: 'u3-c12-case',
          consequenceNote:
            'Ignoraste las lecciones de Fail Small dejando a todas las sedes expuestas ante una falla de configuración.',
          nextNodeId: 't4-n4',
        },
        {
          choiceId: 't4-c3-bureaucracy',
          label: 'Detener el pase treinta días hasta auditar y firmar actas de cada módulo.',
          deltas: { valor: -5, cronograma: -20, presupuestoRiesgo: 5, confianza: -5 },
          flagsAdded: ['compliance_theatre'],
          linkedClassId: 'u3-c12',
          linkedSectionId: 'u3-c12-t07',
          consequenceNote:
            'Generaste compliance theater lento que castigó el cronograma sin automatizar controles reales.',
          nextNodeId: 't4-n4',
        },
      ],
    },
    {
      id: 't4-n4',
      step: 4,
      sceneTitle: 'Tablero Kanban Atascado · IA Generativa y Ley de Little',
      background: 'office',
      speaker: 'Lucía Mendoza (Agile Coach)',
      expression: 'stressed',
      narrative:
        'Al revisar el flujo de SaludConecta descubres 24 ítems en [[term:wip]], un P85 [[term:cycle_time]] de 18 días con la columna Review saturada y 12 % de defectos escapados. Sin embargo, alguien celebra que [[term:velocity]] subió a 38 puntos e impulsa generar código con IA usando una [[term:dod]] solo manual.',
      conditionalNarratives: [
        {
          requiredFlags: ['validated_canary_ready'],
          text: 'Aunque la infraestructura canaria quedó lista, el cuello en revisiones humanas amenaza con frenar las entregas.',
        },
        {
          requiredFlags: ['big_bang_no_rollback'],
          text: 'El despliegue masivo del conector provocó intermitencias que llenaron el tablero de retrabajo urgente.',
        },
        {
          requiredFlags: ['compliance_theatre'],
          text: 'La acumulación de formularios retrasó aprobaciones y creó una cola gigante frente a Review.',
        },
      ],
      choices: [
        {
          choiceId: 't4-c4-wip-pull',
          label: 'Fijar topes [[term:wip]] en sistema de arrastre y automatizar controles de salida.',
          deltas: { valor: 10, cronograma: 10, presupuestoRiesgo: 10, confianza: 10 },
          flagsAdded: ['pull_wip_enforced'],
          linkedClassId: 'u4-c13',
          linkedSectionId: 'u4-c13-t05',
          consequenceNote:
            'Aplicaste la Ley de Little destrabando Review y blindando la DoD antes de acelerar con IA.',
          nextNodeId: 't4-n5',
        },
        {
          choiceId: 't4-c4-theatre',
          label: 'Elevar la meta de [[term:velocity]] a cincuenta puntos apoyando el código con IA.',
          deltas: { valor: -15, cronograma: 5, presupuestoRiesgo: -20, confianza: -10 },
          flagsAdded: ['agile_theatre_wip'],
          linkedClassId: 'u4-c13',
          linkedSectionId: 'u4-c13-t06',
          consequenceNote:
            'Amplificaste deuda e inestabilidad confirmando el riesgo señalado por DORA 2025.',
          nextNodeId: 't4-n5',
        },
        {
          choiceId: 't4-c4-push',
          label: 'Asignar diez historias adicionales para aprovechar toda capacidad ociosa de equipo.',
          deltas: { valor: -10, cronograma: -15, presupuestoRiesgo: -5, confianza: -5 },
          flagsAdded: ['push_overload'],
          linkedClassId: 'u4-c13',
          linkedSectionId: 'u4-c13-t05',
          consequenceNote:
            'Maximizar ocupación local bajo sistema Push disparó la multitarea y alargó aún más las colas.',
          nextNodeId: 't4-n5',
        },
      ],
    },
    {
      id: 't4-n5',
      step: 5,
      sceneTitle: 'Recta Final · Caso "Hay que salir en 8 semanas"',
      background: 'crisis',
      speaker: 'Directorio Médico y Product Owner',
      expression: 'alert',
      narrative:
        'A ocho semanas de la fecha objetivo quedan 62 ítems en el [[term:product_backlog]] y 2 integraciones externas pendientes con un equipo de 6 personas. Debes definir la arquitectura de lanzamiento híbrido para no quebrar presupuesto ni seguridad.',
      conditionalNarratives: [
        {
          requiredFlags: ['pull_wip_enforced'],
          text: 'Tras dos semanas con límites WIP y DoD reforzada, el Cycle Time comenzó a bajar y los defectos escapados cayeron.',
        },
        {
          requiredFlags: ['agile_theatre_wip'],
          text: 'La sobreproducción de código asistido sin pruebas automáticas disparó fallas de integración en la víspera del hito.',
        },
        {
          requiredFlags: ['push_overload'],
          text: 'Con decenas de tareas abiertas a medias, nadie logra cerrar una historia completa de punta a punta.',
        },
      ],
      choices: [
        {
          choiceId: 't4-c5-wsjf-hybrid',
          label: 'Priorizar Release 1 con [[term:wsjf]], compuertas fijas y activación gradual.',
          deltas: { valor: 10, cronograma: 10, presupuestoRiesgo: 10, confianza: 10 },
          flagsAdded: ['hybrid_wsjf_guardrails'],
          linkedClassId: 'u4-c13',
          linkedSectionId: 'u4-c13-case',
          consequenceNote:
            'Combinaste gobernanza híbrida firme sobre integraciones con entrega incremental de máximo valor.',
          nextNodeId: 't4-n6',
        },
        {
          choiceId: 't4-c5-all62',
          label: 'Mantener los sesenta y dos ítems en el lanzamiento con entregas en paralelo.',
          deltas: { valor: -15, cronograma: -15, presupuestoRiesgo: -15, confianza: -15 },
          flagsAdded: ['unscoped_rush'],
          linkedClassId: 'u4-c13',
          linkedSectionId: 'u4-c13-t03',
          consequenceNote:
            'Negarse a priorizar qué NO hacer condenó al equipo a una carrera inviable contra la capacidad.',
          nextNodeId: 't4-n6',
        },
        {
          choiceId: 't4-c5-waterfall',
          label: 'Replanificar en un ciclo [[term:predictive]] único integrando todo en doce meses.',
          deltas: { valor: -10, cronograma: -10, presupuestoRiesgo: 5, confianza: -10 },
          flagsAdded: ['delayed_value_waterfall'],
          linkedClassId: 'u4-c13',
          linkedSectionId: 'u4-c13-t01',
          consequenceNote:
            'Aseguraste controles formales a costa de diferir todo aprendizaje y beneficio de pacientes.',
          nextNodeId: 't4-n6',
        },
      ],
    },
    {
      id: 't4-n6',
      step: 6,
      sceneTitle: 'Retrospectiva, Postmortem y Cierre de Tramo 4',
      background: 'retro',
      speaker: 'Comité de Portafolio y Equipo SaludConecta',
      expression: 'neutral',
      narrative:
        'Durante la última puesta controlada surge una alerta menor de configuración que logra contenerse. Antes de avanzar hacia la Clase 14 de cierre formal y entrega de valor, debes definir cómo cerrar el aprendizaje y rendir cuentas del Tramo 4.',
      conditionalNarratives: [
        {
          requiredFlags: ['hybrid_wsjf_guardrails'],
          text: 'El Release 1 esencial funciona en las primeras sedes clínicas con métricas DORA estables y feedback positivo de médicos.',
        },
        {
          requiredFlags: ['big_bang_no_rollback'],
          text: 'Las clínicas todavía recuerdan la caída provocada por aquel despliegue total sin ensayo de reversión.',
        },
      ],
      choices: [
        {
          choiceId: 't4-c6-blameless',
          label: 'Conducir [[term:blameless_postmortem]], actualizar registro y cerrar de forma trazable.',
          deltas: { valor: 10, cronograma: 5, presupuestoRiesgo: 10, confianza: 10 },
          flagsAdded: ['learning_loop_closed'],
          linkedClassId: 'u3-c12',
          linkedSectionId: 'u3-c12-t06',
          consequenceNote:
            'Cerraste el Learning Loop convirtiendo hallazgos en controles medibles listos para la Clase 14.',
          nextNodeId: null,
        },
        {
          choiceId: 't4-c6-blame',
          label: 'Asignar responsabilidad directa al operador y cerrar la alerta como evento menor.',
          deltas: { valor: -15, cronograma: 0, presupuestoRiesgo: -15, confianza: -20 },
          flagsAdded: ['blame_culture'],
          linkedClassId: 'u3-c12',
          linkedSectionId: 'u3-c12-t06',
          consequenceNote:
            'Destruiste la seguridad psicológica y dejaste intacta la falla sistémica de origen.',
          nextNodeId: null,
        },
        {
          choiceId: 't4-c6-delay-learn',
          label: 'Consolidar el registro de [[term:lessons_learned]] al finalizar el trimestre próximo.',
          deltas: { valor: -5, cronograma: 5, presupuestoRiesgo: -5, confianza: -5 },
          flagsAdded: ['deferred_learning'],
          linkedClassId: 'u4-c13',
          linkedSectionId: 'u4-c13-t08',
          consequenceNote:
            'Perdiste la ventana de tailoring continuo al posponer el aprendizaje hasta un cierre lejano.',
          nextNodeId: null,
        },
      ],
    },
  ],
  endings: [
    {
      id: 'ending-hybrid-resilience',
      title: 'Sistema Híbrido Resiliente y Valor Protegido',
      tone: 'success',
      badge: 'Final Óptimo · Tramo 4 Dominado',
      summary:
        'Combinaste pronósticos EVM honestos, gobernanza MCDA en el CCB, validación UAT con entrega canaria, límites WIP en Kanban y tailoring continuo. SaludConecta llega a la Clase 14 con estabilidad DORA, expediente PE3 trazable y confianza del directorio.',
      pmbokLesson:
        'PMBOK® 8 premia la coherencia sistémica: medir para decidir, gobernar cambios con evidencia, acotar el blast radius y adaptar el flujo continuamente.',
      condition: {
        minValor: 80,
        minConfianza: 75,
        minPresupuestoRiesgo: 70,
        forbiddenFlags: ['rebaseline_coverup', 'big_bang_no_rollback', 'agile_theatre_wip'],
      },
    },
    {
      id: 'ending-cloud-collapse',
      title: 'Colapso en Producción por Despliegue Sin Contención',
      tone: 'critical',
      badge: 'Final Crítico · Falla Sistémica',
      summary:
        'Desplegar al 100 % sin pruebas de regresión ni rollback ensayado, sumado a fallas de control y falta de priorización, provocó una caída clínica severa equivalente al incidente de configuración que dio origen a Fail Small.',
      pmbokLesson:
        'Como enseñan Google Cloud y Cloudflare, la velocidad sin stop conditions, validación UAT y radio de explosión acotado convierte cambios técnicos en crisis institucionales.',
      condition: {
        requiredFlags: ['big_bang_no_rollback'],
        maxAverage: 62,
      },
    },
    {
      id: 'ending-agile-theatre',
      title: 'Agile Theatre: Alta Velocidad Aparente y Deuda Oculta',
      tone: 'warning',
      badge: 'Final Alerta · Ilusión de Métricas',
      summary:
        'Celebrar story points e impulsar código generado con IA sin limitar el WIP ni fortalecer la DoD multiplicó los defectos escapados y el retrabajo. El sistema parece ocupado pero destruye estabilidad.',
      pmbokLesson:
        'DORA 2025 y la Ley de Little advierten que sin límites WIP y DoD automatizada, la IA solo amplifica las colas y la inestabilidad existente.',
      condition: {
        requiredFlags: ['agile_theatre_wip'],
      },
    },
    {
      id: 'ending-governance-erosion',
      title: 'Erosión de Gobernanza por Maquillaje de Baselines',
      tone: 'warning',
      badge: 'Final Alerta · Trazabilidad Rota',
      summary:
        'Usar el rebaseline para borrar variaciones desfavorables quebró la credibilidad financiera ante auditoría y el Sponsor. Aunque el producto avanzó parcialmente, el sistema de control perdió auditabilidad.',
      pmbokLesson:
        'Como demostraron los informes GAO y NAO, un control sin líneas base honestas ni trazabilidad entre forecast, cambios y decisiones deja el proyecto a la deriva.',
      condition: {
        requiredFlags: ['rebaseline_coverup'],
      },
    },
    {
      id: 'ending-pragmatic-recovery',
      title: 'Recuperación Parcial con Fricción Operativa',
      tone: 'mixed',
      badge: 'Final Intermedio · Mejora en Curso',
      summary:
        'Evitaste un colapso mayor en producción, pero las concesiones entre burocracia rígida, horas extra o aprendizaje diferido redujeron la agilidad y el valor neto capturado en el Release 1.',
      pmbokLesson:
        'Un proyecto puede sobrevivir cumpliendo controles mínimos, pero solo alcanza alto valor cuando equilibra gobernanza ligera, flujo pull y mejora continua.',
      condition: {
        minAverage: 0,
      },
    },
  ],
  fallbackEndingId: 'ending-pragmatic-recovery',
};

import type { VisualNovelGraph } from '@/types/curriculum';

export const vnT1: VisualNovelGraph = {
  id: 'vn-t1',
  title: 'Simulador Tramo 1 · SaludConecta en Expansión Regional',
  subtitle:
    'Toma 6 decisiones consecutivas integrando Cadena de Valor (C1), Principios/EEFs/Ética/Gobernanza (C2) y Ciclos/Enfoques/Cadencia/Tailoring (C3).',
  isPilot: false,
  minDepth: 6,
  expectedEndings: 5,
  coveredClassIds: ['u1-c01', 'u1-c02', 'u1-c03'],
  initialMetrics: {
    valor: 60,
    cronograma: 60,
    presupuestoRiesgo: 60,
    confianza: 60,
  },
  startNodeId: 't1-n1',
  nodes: [
    {
      id: 't1-n1',
      step: 1,
      sceneTitle: 'Comité Estratégico · Definición de Valor vs. Entregables',
      background: 'board',
      speaker: 'Dra. Elena Paredes — Sponsor Ejecutiva',
      expression: 'alert',
      narrative:
        'La red clínica quiere escalar SaludConecta a doce sedes en seis meses. El directorio financiero propone medir el éxito únicamente por entregar el cien por ciento de las pantallas nuevas a tiempo, sin evaluar todavía si médicos y pacientes las adoptarán o qué carga operativa generarán.',
      choices: [
        {
          choiceId: 't1-c1-value',
          label: 'Definir Mapa de Valor con [[term:outcome]] clínico, métricas de uso y efectos posibles.',
          deltas: { valor: 10, cronograma: -5, presupuestoRiesgo: 5, confianza: 10 },
          flagsAdded: ['value_map_defined'],
          linkedClassId: 'u1-c01',
          linkedSectionId: 'u1-c01-t02',
          consequenceNote:
            'Alineaste el proyecto a la cadena causal Output → Outcome → Benefit → Value y protegiste el éxito bidimensional.',
          nextNodeId: 't1-n2',
        },
        {
          choiceId: 't1-c1-output',
          label: 'Comprometer entrega de [[term:output]] en fecha fija y evaluar la adopción tras el cierre.',
          deltas: { valor: -10, cronograma: 10, presupuestoRiesgo: -5, confianza: -5 },
          flagsAdded: ['output_trap'],
          linkedClassId: 'u1-c01',
          linkedSectionId: 'u1-c01-t02',
          consequenceNote:
            'Confundiste el [[term:output]] técnico con el valor real, abriendo la puerta a un sistema terminado que nadie adopta.',
          nextNodeId: 't1-n2',
        },
        {
          choiceId: 't1-c1-program',
          label: 'Estructurar un programa de cinco proyectos paralelos para lanzar el [[term:mvp]] regional.',
          deltas: { valor: -5, cronograma: -10, presupuestoRiesgo: -10, confianza: 0 },
          flagsAdded: ['bloated_program'],
          linkedClassId: 'u1-c01',
          linkedSectionId: 'u1-c01-t01',
          consequenceNote:
            'Multiplicaste capas de coordinación sin comprobar primero si existían sinergias reales que justificaran un programa.',
          nextNodeId: 't1-n2',
        },
      ],
    },
    {
      id: 't1-n2',
      step: 2,
      sceneTitle: 'Evaluación del Entorno · EEFs, OPAs y Visión Holística',
      background: 'office',
      speaker: 'Ing. Lucía Mendoza — Seguridad e Infraestructura',
      expression: 'stressed',
      narrative:
        'La Ley Nacional de Protección de Datos de Salud exige residencia local de historias clínicas, mientras Compras impulsa contratar al proveedor cloud más barato aunque impone cinco años de permanencia cerrada.',
      conditionalNarratives: [
        {
          requiredFlags: ['value_map_defined'],
          text: 'Gracias al Mapa de Valor aprobado, el equipo ya tiene claros los beneficios objetivos que deben protegerse frente a restricciones legales y técnicas.',
        },
        {
          requiredFlags: ['output_trap'],
          text: 'Como solo se comprometieron pantallas y fechas, varias áreas presionan para recortar análisis de arquitectura y ahorrar dinero a corto plazo.',
        },
        {
          requiredFlags: ['bloated_program'],
          text: 'Con cinco frentes abiertos al mismo tiempo, las dependencias de infraestructura se multiplicaron antes de estabilizar el producto base.',
        },
      ],
      choices: [
        {
          choiceId: 't1-c2-holistic',
          label: 'Evaluar [[term:tco]] completo, portabilidad y marco regulatorio con base en activos previos.',
          deltas: { valor: 10, cronograma: -5, presupuestoRiesgo: 10, confianza: 5 },
          flagsAdded: ['holistic_eef_aligned'],
          linkedClassId: 'u1-c02',
          linkedSectionId: 'u1-c02-t03',
          consequenceNote:
            'Aplicaste Visión holística y Sostenibilidad integrando el marco legal y reutilizando los activos de proceso internos.',
          nextNodeId: 't1-n3',
        },
        {
          choiceId: 't1-c2-cheap',
          label: 'Contratar la nube más económica a cinco años compensando el [[term:vendor_lock_in]] con ahorros.',
          deltas: { valor: -5, cronograma: 5, presupuestoRiesgo: -15, confianza: -5 },
          flagsAdded: ['vendor_lockin_risk'],
          linkedClassId: 'u1-c02',
          linkedSectionId: 'u1-c02-t01',
          consequenceNote:
            'Caíste en optimización local de Compras: el ahorro inmediato compromete el costo total de vida y la salida futura.',
          nextNodeId: 't1-n3',
        },
        {
          choiceId: 't1-c2-bypass',
          label: 'Priorizar pruebas rápidas con datos de entorno real aplazando el ajuste del [[term:eef]] legal.',
          deltas: { valor: -15, cronograma: 10, presupuestoRiesgo: -20, confianza: -15 },
          flagsAdded: ['compliance_breach'],
          linkedClassId: 'u1-c02',
          linkedSectionId: 'u1-c02-t03',
          consequenceNote:
            'Ignoraste un factor ambiental regulatorio crítico y comprometiste la ética profesional de privacidad y respeto.',
          nextNodeId: 't1-n3',
        },
      ],
    },
    {
      id: 't1-n3',
      step: 3,
      sceneTitle: 'Sala de Servidores · Calidad Incorporada, Ética y Seguridad Psicológica',
      background: 'server',
      speaker: 'Mateo Quispe — Líder Técnico de QA',
      expression: 'alert',
      narrative:
        'A diez días de la demostración clínica, QA detecta un fallo de concurrencia que duplica recetas médicas bajo carga. Un gerente comercial te pide en privado retirar ese riesgo rojo del tablero directivo porque todavía no ha ocurrido en producción.',
      conditionalNarratives: [
        {
          requiredFlags: ['holistic_eef_aligned'],
          text: 'Las pruebas automatizadas del OPA de seguridad ayudaron a detectar esta anomalía antes de llegar a consultorios reales.',
        },
        {
          requiredFlags: ['vendor_lockin_risk'],
          text: 'La arquitectura cerrada del proveedor económico está dificultando depurar el cuello de botella en los logs de recetas.',
        },
        {
          requiredFlags: ['compliance_breach'],
          text: 'El clima de presión por atajos ha vuelto tensas las revisiones técnicas y el equipo teme señalar nuevos errores.',
        },
      ],
      choices: [
        {
          choiceId: 't1-c3-ethical',
          label: 'Mantener la alerta en el tablero con evidencia técnica y activar [[term:guardrails]] de salida.',
          deltas: { valor: 5, cronograma: -5, presupuestoRiesgo: 10, confianza: 15 },
          flagsAdded: ['ethical_transparency'],
          linkedClassId: 'u1-c02',
          linkedSectionId: 'u1-c02-t02',
          consequenceNote:
            'Ejerciste Liderazgo responsable, Honestidad ética PMI y Calidad incorporada, fortaleciendo la seguridad psicológica.',
          nextNodeId: 't1-n4',
        },
        {
          choiceId: 't1-c3-hide',
          label: 'Mantener el riesgo en seguimiento interno técnico mientras se corrige antes de la reunión.',
          deltas: { valor: -10, cronograma: 5, presupuestoRiesgo: -15, confianza: -20 },
          flagsAdded: ['hidden_risk_ethical_fail'],
          linkedClassId: 'u1-c02',
          linkedSectionId: 'u1-c02-t03',
          consequenceNote:
            'Maquillar indicadores destruye la transparencia de gobernanza y viola la honestidad y responsabilidad del Código PMI.',
          nextNodeId: 't1-n4',
        },
        {
          choiceId: 't1-c3-anarchy',
          label: 'Dar autonomía directa a cada módulo para desplegar su propio parche sin filtro único.',
          deltas: { valor: -10, cronograma: 0, presupuestoRiesgo: -10, confianza: -10 },
          flagsAdded: ['no_guardrails'],
          linkedClassId: 'u1-c02',
          linkedSectionId: 'u1-c02-t02',
          consequenceNote:
            'Confundiste empoderamiento con anarquía: sin guardrails ni Definition of Done compartida crece el retrabajo.',
          nextNodeId: 't1-n4',
        },
      ],
    },
    {
      id: 't1-n4',
      step: 4,
      sceneTitle: 'Mesa de Arquitectura · Selección de Enfoque de Desarrollo',
      background: 'contract',
      speaker: 'Comité de Arquitectura y Compras',
      expression: 'neutral',
      narrative:
        'SaludConecta tiene dos realidades distintas: la integración con facturación regulada y migración de historias exige cumplimiento contractual estricto, mientras la nueva experiencia móvil de triaje tiene alta incertidumbre y necesita pruebas directas con pacientes.',
      conditionalNarratives: [
        {
          requiredFlags: ['ethical_transparency'],
          text: 'Tu transparencia previa frente al fallo de recetas fortaleció la credibilidad ante el comité para proponer una arquitectura seria.',
        },
        {
          requiredFlags: ['hidden_risk_ethical_fail'],
          text: 'Persiste un ambiente de desconfianza en el comité tras los incidentes silenciados de la semana anterior.',
        },
        {
          requiredFlags: ['no_guardrails'],
          text: 'Las integraciones sin Definition of Done dejaron módulos desalineados que complican la planificación siguiente.',
        },
      ],
      choices: [
        {
          choiceId: 't1-c4-hybrid',
          label: 'Adoptar modelo [[term:hybrid]] uniendo núcleo regulado con iteraciones móviles cortas.',
          deltas: { valor: 10, cronograma: 5, presupuestoRiesgo: 10, confianza: 5 },
          flagsAdded: ['deliberate_hybrid'],
          linkedClassId: 'u1-c03',
          linkedSectionId: 'u1-c03-t03',
          consequenceNote:
            'Asignaste el enfoque adecuado a cada componente evitando tanto la rigidez ciega como la improvisación.',
          nextNodeId: 't1-n5',
        },
        {
          choiceId: 't1-c4-purepred',
          label: 'Adoptar enfoque [[term:predictive]] integral para fijar alcance, costo y pantallas desde hoy.',
          deltas: { valor: -15, cronograma: -10, presupuestoRiesgo: -5, confianza: -5 },
          flagsAdded: ['frozen_uncertain_ux'],
          linkedClassId: 'u1-c03',
          linkedSectionId: 'u1-c03-t01',
          consequenceNote:
            'Caíste en el antipatrón predictivo de congelar requisitos inciertos, elevando el riesgo de construir algo inútil.',
          nextNodeId: 't1-n5',
        },
        {
          choiceId: 't1-c4-double',
          label: 'Mantener cronograma cascada completo en paralelo con ceremonias de flujo [[term:adaptive]].',
          deltas: { valor: -5, cronograma: -15, presupuestoRiesgo: -10, confianza: -5 },
          flagsAdded: ['double_bureaucracy'],
          linkedClassId: 'u1-c03',
          linkedSectionId: 'u1-c03-t03',
          consequenceNote:
            'Generaste doble burocracia y dos verdades paralelas entre el cronograma maestro y el Product Backlog.',
          nextNodeId: 't1-n5',
        },
      ],
    },
    {
      id: 't1-n5',
      step: 5,
      sceneTitle: 'Sala de Operaciones · Cadencia de Entrega y Focus Areas',
      background: 'warroom',
      speaker: 'Carlos Vega — Jefe de Operaciones Clínicas',
      expression: 'stressed',
      narrative:
        'El equipo técnico ya automatizó pruebas y quiere liberar cambios diarios directo a consultorios, pero enfermería y admisión advierten que no pueden capacitar al personal cada veinticuatro horas sin cometer errores en citas.',
      conditionalNarratives: [
        {
          requiredFlags: ['deliberate_hybrid'],
          text: 'Con el modelo híbrido alineado, ahora toca calibrar el ritmo de liberación para no saturar la operación diaria.',
        },
        {
          requiredFlags: ['frozen_uncertain_ux'],
          text: 'Al haber congelado el diseño sin pilotos, operaciones teme recibir un paquete rígido difícil de corregir.',
        },
        {
          requiredFlags: ['double_bureaucracy'],
          text: 'Las reuniones duplicadas ya consumen medio día del equipo y chocan con las ventanas mensuales de TI.',
        },
      ],
      choices: [
        {
          choiceId: 't1-c5-cadence',
          label: 'Separar integración continua técnica de una [[term:delivery_cadence]] quincenal por oleadas.',
          deltas: { valor: 10, cronograma: 5, presupuestoRiesgo: 5, confianza: 10 },
          flagsAdded: ['aligned_cadence'],
          linkedClassId: 'u1-c03',
          linkedSectionId: 'u1-c03-t04',
          consequenceNote:
            'Equilibraste velocidad técnica con capacidad de absorción operativa y mantuviste activas las Focus Areas.',
          nextNodeId: 't1-n6',
        },
        {
          choiceId: 't1-c5-flood',
          label: 'Habilitar entregas diarias continuas en consultorios con guías rápidas dentro del portal.',
          deltas: { valor: -10, cronograma: 10, presupuestoRiesgo: -15, confianza: -15 },
          flagsAdded: ['ops_overload'],
          linkedClassId: 'u1-c03',
          linkedSectionId: 'u1-c03-t04',
          consequenceNote:
            'Excediste la capacidad de absorción de operaciones, provocando errores de captura y rechazo del personal.',
          nextNodeId: 't1-n6',
        },
        {
          choiceId: 't1-c5-bigbang',
          label: 'Agrupar las mejoras en un lanzamiento único al sexto mes con [[term:phase_gate]] integral.',
          deltas: { valor: -10, cronograma: -5, presupuestoRiesgo: -15, confianza: -5 },
          flagsAdded: ['big_bang_risk'],
          linkedClassId: 'u1-c03',
          linkedSectionId: 'u1-c03-t04',
          consequenceNote:
            'Elegiste el antipatrón de lote gigante, postergando la validación real y concentrando todo el riesgo en un día.',
          nextNodeId: 't1-n6',
        },
      ],
    },
    {
      id: 't1-n6',
      step: 6,
      sceneTitle: 'Directorio de Escalamiento · Tailoring y Cierre de Valor',
      background: 'retro',
      speaker: 'Comité Directivo de Transformación',
      expression: 'neutral',
      narrative:
        'Para aprobar el despliegue en las doce sedes regionales, el Directorio te pide definir cómo adaptarás los procesos de PMBOK® 8 en el escalamiento y qué criterios definirán el cierre exitoso de la primera etapa.',
      conditionalNarratives: [
        {
          requiredFlags: ['aligned_cadence'],
          text: 'Las primeras oleadas mostraron adopción creciente y un flujo ordenado de lecciones aprendidas desde consultorios.',
        },
        {
          requiredFlags: ['ops_overload'],
          text: 'La mesa de ayuda acumula tickets por cambios diarios inesperados, y el directorio exige orden inmediato.',
        },
        {
          requiredFlags: ['big_bang_risk'],
          text: 'Sin entregas intermedias validadas, el comité percibe alta incertidumbre antes del gran lanzamiento final.',
        },
      ],
      choices: [
        {
          choiceId: 't1-c6-tailor',
          label: 'Ejecutar [[term:tailoring]] ajustando procesos al riesgo clínico y cerrando con beneficios.',
          deltas: { valor: 10, cronograma: 5, presupuestoRiesgo: 10, confianza: 10 },
          flagsAdded: ['fit_for_purpose_tailoring'],
          linkedClassId: 'u1-c03',
          linkedSectionId: 'u1-c03-t05',
          consequenceNote:
            'Cerraste el ciclo con tailoring trazable en 4 pasos y transferencia enfocada en outcomes y valor neto.',
          nextNodeId: null,
        },
        {
          choiceId: 't1-c6-rigid',
          label: 'Aplicar los cuarenta procesos completos del marco para asegurar respaldo ante auditorías.',
          deltas: { valor: -10, cronograma: -15, presupuestoRiesgo: -5, confianza: -5 },
          flagsAdded: ['untailored_rigidity'],
          linkedClassId: 'u1-c03',
          linkedSectionId: 'u1-c03-t05',
          consequenceNote:
            'Convertiste procesos no prescriptivos en una camisa de fuerza costosa que frena la entrega de valor.',
          nextNodeId: null,
        },
        {
          choiceId: 't1-c6-vanity',
          label: 'Aprobar el cierre de etapa con el cumplimiento del presupuesto, plazos y entrega técnica.',
          deltas: { valor: -15, cronograma: 5, presupuestoRiesgo: -10, confianza: -15 },
          flagsAdded: ['vanity_metrics'],
          linkedClassId: 'u1-c01',
          linkedSectionId: 'u1-c01-t02',
          consequenceNote:
            'Volviste a reducir el éxito bidimensional a métricas vanidosas de output sin comprobar si la clínica mejoró.',
          nextNodeId: null,
        },
      ],
    },
  ],
  endings: [
    {
      id: 'ending-crisis-sistema',
      title: 'Colapso Sistémico y Pérdida de Valor',
      tone: 'critical',
      badge: 'Colapso Sistémico',
      summary:
        'La suma de atajos normativos, enfoque desalineado, sobrecarga operativa y métricas vanidosas replicó los errores de Birmingham y Virtual Case File: SaludConecta acumuló deuda técnica, rechazo médico y crisis ejecutiva.',
      pmbokLesson:
        'Un proyecto falla sistémicamente cuando ignora la cadena de valor, los EEFs regulatorios y el ajuste entre enfoque, cadencia y capacidad operativa.',
      condition: {
        maxAverage: 44,
      },
    },
    {
      id: 'ending-brecha-etica',
      title: 'Crisis Ética y Ruptura de Gobernanza',
      tone: 'critical',
      badge: 'Falla Ética y Transparencia',
      summary:
        'Aunque parte del despliegue avanzó técnicamente, ocultar el riesgo rojo de recetas duplicadas destruyó la seguridad psicológica y la confianza del directorio cuando el incidente salió a la luz.',
      pmbokLesson:
        'El Código de Ética PMI y el Principio 4 exigen honestidad y accountability: gobernar con indicadores maquillados deja ciego al patrocinador.',
      condition: {
        requiredFlags: ['hidden_risk_ethical_fail'],
        minAverage: 45,
      },
    },
    {
      id: 'ending-maestro-valor',
      title: 'Escalamiento Ejemplar Centrado en Valor y Tailoring',
      tone: 'success',
      badge: 'Dirección Ejemplar',
      summary:
        'Conectaste el Mapa de Valor con los 6 principios, respetaste EEFs legales sin lock-in, protegiste la transparencia ética, diseñaste un híbrido sin doble burocracia y calibraste cadencia y tailoring para escalar a las doce sedes con adopción real.',
      pmbokLesson:
        'PMBOK® 8 premia la coherencia integral: mindset de principios + gobernanza con guardrails + enfoque híbrido y tailoring fit-for-purpose.',
      condition: {
        minValor: 85,
        minConfianza: 85,
        minAverage: 80,
        requiredFlags: ['fit_for_purpose_tailoring'],
        forbiddenFlags: ['hidden_risk_ethical_fail', 'compliance_breach'],
      },
    },
    {
      id: 'ending-burocracia-trampa',
      title: 'Trampa Burocrática: Cumplimiento Rígido sin Agilidad',
      tone: 'warning',
      badge: 'Trampa Burocrática',
      summary:
        'Evitaste fallas éticas graves y el sistema sobrevivió técnicamente, pero imponer los 40 procesos sin tailoring asfixió al equipo, disparó los tiempos de aprobación y redujo la agilidad clínica.',
      pmbokLesson:
        'PMBOK® 8 advierte que sus 40 procesos no son prescriptivos: sin tailoring (Add, Modify, Remove, Blend, Align), el rigor se vuelve desperdicio.',
      condition: {
        requiredFlags: ['untailored_rigidity'],
        minAverage: 45,
      },
    },
    {
      id: 'ending-pirrico-hibrido',
      title: 'Despliegue Funcional con Fricción Residual',
      tone: 'mixed',
      badge: 'Entrega Parcial con Fricción',
      summary:
        'SaludConecta logró operar en varias clínicas gracias a decisiones rescatables en el camino, pero las concesiones de lock-in, cadencia desalineada o medición incompleta de outcomes dejaron valor sobre la mesa.',
      pmbokLesson:
        'Entregar software operativo no basta para alcanzar la excelencia: cada trade-off descuidado en principios, cadencia o valor genera disbeneficios persistentes.',
      condition: {
        minAverage: 45,
      },
    },
  ],
  fallbackEndingId: 'ending-pirrico-hibrido',
};

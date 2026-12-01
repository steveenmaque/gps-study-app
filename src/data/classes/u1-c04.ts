import type { ClassContent } from '@/types/curriculum';

export const classU1C04: ClassContent = {
  id: 'u1-c04',
  week: 4,
  unitId: 'U1',
  title: 'Clase 4 · Gobernanza e Interesados en la Iniciación (Cierre PE1)',
  subtitle:
    'Derechos de decisión, Business Case, beneficios y criterios de éxito, Project Charter y análisis/involucramiento de interesados para cerrar la Unidad 1.',
  sourcePdf: 'clase04.pdf',
  totalSlides: 72,
  learningOutcomes: [
    'Diseñar una arquitectura de gobernanza ligera ("just enough governance") con derechos de decisión, tolerancias y ruta de escalamiento.',
    'Formular un Business Case sólido con análisis de alternativas, beneficios medibles, disbeneficios y criterios de éxito defendibles.',
    'Redactar un Project Charter de alto nivel que autorice el proyecto y delimite la autoridad entre Sponsor y Project Manager sin confundirse con el plan detallado.',
    'Identificar y priorizar interesados mediante Stakeholder Register, Matriz Poder–Interés y Modelo de Saliencia, diseñando estrategias de involucramiento real.',
    'Integrar los entregables de las Semanas 1 a 4 en el primer hito integrador (PE1) y diagnosticar fallas reales de iniciación mediante el caso ArriveCAN.',
  ],
  bridgeIn:
    'En la Clase 3 definimos qué ciclo de vida (predictivo, adaptativo o híbrido), qué cadencia de entrega y qué nivel de [[term:tailoring]] necesita un proyecto de software. Ahora cerramos la Unidad 1 (PE1) respondiendo las preguntas previas a cualquier ejecución: quién tiene autoridad para decidir y escalar, por qué la iniciativa merece inversión ([[term:business_case]]), qué la autoriza formalmente ([[term:project_charter]]) y quiénes pueden impulsar o bloquear su valor ([[term:stakeholder]]).',
  sections: [
    {
      id: 'u1-c04-t00',
      order: 0,
      title: 'Inicio: Ruta de Aprendizaje y Cierre de la Unidad I (PE1)',
      badge: 'Diapositivas 4–5',
      estimatedMinutes: 3,
      sourceSlides: [4, 5],
      summaryLead:
        'Ubicamos las seis capacidades que construye la Clase 4 y cómo sus artefactos cierran la Unidad 1 mediante el entregable integrador PE1.',
      explanation: [
        'La Semana 4 marca el cierre de la Unidad 1 del curso y articula seis paradas formativas: (1) diseñar la arquitectura de gobernanza (quién decide, quién responde y cómo se escala), (2) argumentar el [[term:business_case]], (3) definir outcomes, beneficios y criterios de éxito verificables, (4) autorizar con un [[term:project_charter]] claro, (5) identificar, analizar y priorizar interesados, y (6) consolidar todo en la base del Proyecto Integrador (PE1).',
        'A diferencia de una lectura aislada de formatos, el taller de esta semana exige coherencia transversal entre el Acta de Constitución, la propuesta de valor, la estructura de gobernanza, el registro inicial de interesados y el enfoque con [[term:tailoring]] definido en la Clase 3.',
      ],
      keyBullets: [
        {
          label: 'Meta de la sesión',
          detail: 'Construir suficiente claridad antes de comprometer presupuesto y esfuerzo significativos.',
        },
        {
          label: 'Evidencia PE1',
          detail: 'Project Charter + propuesta de valor + gobernanza + registro de interesados + enfoque y tailoring.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Paquete PE1 de SaludConecta antes de iniciar planificación detallada',
        body: 'Antes de contratar horas de desarrollo para la red de clínicas de SaludConecta, el equipo presenta en PE1 su Business Case (ahorro en reprocesos de citas), su Charter firmado por la dirección médica, sus umbrales de escalamiento y el mapa de médicos, recepcionistas y auditores de datos.',
      },
      diagrams: [],
    },
    {
      id: 'u1-c04-t01',
      order: 1,
      title: 'Tema 1: Iniciación y Dominio de Gobernanza (Decision Rights y Guardrails)',
      badge: 'Diapositivas 7–14, 16–17',
      estimatedMinutes: 9,
      sourceSlides: [7, 8, 9, 10, 11, 12, 13, 14, 16, 17],
      summaryLead:
        'Autorizar temprano no significa saberlo todo, sino diseñar una estructura de decisiones, rendición de cuentas y supervisión suficiente para proteger el valor sin paralizar al equipo.',
      explanation: [
        'El área de enfoque [[term:initiating]] ([[term:pmbok]] 8, Guide §2.1.6.1) busca definir un nuevo proyecto o fase, alinear propósito y expectativas, establecer autoridad y contexto, e identificar interesados clave. Antes de comprometer recursos debe responder cinco preguntas críticas: ¿por qué ahora?, ¿qué valor buscamos?, ¿quién patrocina?, ¿qué restricciones existen? y ¿qué tan reversible es la decisión?',
        'Dentro de esta etapa opera el Dominio de Gobernanza, compuesto por cuatro pilares: Alineamiento (conectar objetivos con estrategia y valor), Decisiones (quién aprueba, prioriza, escala o detiene), [[term:accountability]] (hacer visible quién responde por resultados, recursos y riesgos) y [[term:oversight]] (mecanismos de seguimiento, métricas, compuertas y [[term:feedback]]). Gobernar bien no significa acumular más firmas, sino reducir ambigüedad.',
        'La clase contrasta dos modelos: la Gobernanza Pesada (donde todo escala al [[term:sponsor]], los reportes son tardíos y el riesgo se oculta por miedo) frente a la Gobernanza Efectiva, guiada por el principio "just enough governance": controles mínimos necesarios para proteger valor, con delegación explícita, escalamiento temprano y autonomía dentro de [[term:guardrails]]. Dependiendo del entorno, puede tomar forma de Gobernanza Estructurada (comité, [[term:phase_gate]] formales y fuerte trazabilidad en entornos regulados) o Autogobierno Guiado (equipos autónomos con objetivos compartidos y límites claros en entornos ágiles).',
        'La clave operativa de la gobernanza reside en definir [[term:decision_rights]] explícitos mediante una tabla de autoridad (qué decide el Equipo, qué decide el PM dentro de tolerancias, y qué escala al Sponsor o [[term:steering_committee]], como cambios que alteran el Business Case, riesgos críticos de cumplimiento o cancelación). Mecanismos concretos como Stage Gates, [[term:ram]]/[[term:raci]], rutas de escalamiento, tolerancias cuantificadas y tableros de decisión aseguran que la gobernanza articule los otros seis dominios (Alcance, Cronograma, Finanzas, Interesados, Recursos y Riesgo).',
      ],
      keyBullets: [
        {
          label: 'Just enough governance',
          detail: 'Equilibrio entre control suficiente para resguardar el valor y agilidad sin cuellos de botella burocráticos.',
        },
        {
          label: 'Cadena de decisiones',
          detail: 'Estrategia → Business Case → Project Charter → Plan/Ejecución → Control → Cierre. El Charter no reemplaza al Business Case.',
        },
        {
          label: 'Structured vs. Self-Governance',
          detail: 'Estructurada reduce riesgo regulatorio; autogobernada acelera entrega pero exige guardrails estrictos para no fragmentarse.',
        },
        {
          label: 'Tolerancias explícitas',
          detail: 'Ejemplo ERP nube: hasta +5 % de variación decide el PM; >5 % escala al Sponsor; Sev1 de seguridad detiene el despliegue (stop-the-line).',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Arquitectura de decisión de una página para SaludConecta',
        body: 'El Tech Lead y el equipo deciden el backlog de cada sprint dentro de los guardrails clínicos. El PM puede aprobar ajustes de presupuesto hasta +5 % usando reserva de contingencia o mover hasta 3 días una tarea no crítica. Todo cambio que afecte la Ley de Protección de Datos de Salud o supere +5 % de costo escala al Steering Committee (Directora Médica + CTO + DPO), y ningún pase a producción ocurre sin aprobar el Gate de pruebas y rollback.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Sin umbrales claros, todo issue se vuelve crisis política',
        standardView:
          'PMBOK® 8 describe mecanismos formales de gobernanza, comités directivos y compuertas de revisión entre fases.',
        practicalView:
          'No diseñes más de 5 niveles de aprobación ni conviertas al Sponsor en el aprobador de tareas cotidianas. Si el PM "coordina" pero no puede decidir dentro de tolerancias preacordadas, cualquier incidencia técnica terminará estancada esperando una reunión ejecutiva.',
      },
      diagrams: [],
      miniExercise: {
        title: 'Decision Rights en acción (Diapositiva 12)',
        instructions: 'Determina qué nivel organizacional tiene la autoridad final de decisión en cada escenario.',
        choices: ['Equipo de entrega', 'Project Manager', 'Sponsor / Steering Committee'],
        items: [
          {
            id: 'c4-gov-1',
            statement: 'Priorizar el orden técnico de tareas dentro de la iteración actual sin alterar metas externas.',
            answer: 'Equipo de entrega',
            rationale: 'El equipo decide la organización del trabajo de la iteración mientras el PM facilita y el comité queda informado.',
          },
          {
            id: 'c4-gov-2',
            statement: 'Aprobar una variación de +3 % en esfuerzo que permanece dentro de la tolerancia de +5 % fijada en el Charter.',
            answer: 'Project Manager',
            rationale: 'Los cambios dentro de tolerancias preaprobadas son facultad directa del PM para evitar burocracia.',
          },
          {
            id: 'c4-gov-3',
            statement: 'Autorizar un cambio de alcance que duplica el presupuesto y modifica la viabilidad del Business Case.',
            answer: 'Sponsor / Steering Committee',
            rationale: 'Toda alteración al Business Case o fuera de tolerancias excede al PM y corresponde al Sponsor o Comité Directivo.',
          },
        ],
      },
    },
    {
      id: 'u1-c04-t02',
      order: 2,
      title: 'Tema 2: Caso de Negocio (Business Case), Beneficios y Criterios de Éxito',
      badge: 'Diapositivas 19–33',
      estimatedMinutes: 10,
      sourceSlides: [19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33],
      summaryLead:
        'Antes de enamorarnos de una tecnología o herramienta, el Business Case demuestra por qué vale la pena invertir, qué alternativas se compararon y con qué métricas verificaremos el valor neto.',
      explanation: [
        'Según [[term:pmbok]] 8, el [[term:business_case]] es un estudio documentado de viabilidad económica y estratégica que sustenta la validez de los beneficios que el proyecto pretende entregar. Debe responder cinco preguntas esenciales: cuál es el problema u oportunidad, qué alternativas existen (incluida la línea base de "no hacer nada"), qué [[term:value]] se espera, cuánto cuesta ([[term:capex]], [[term:opex]], transición y sostenimiento) con sus riesgos, y cómo sabremos si valió la pena.',
        'Los proyectos nacen por cinco impulsores habituales: Regulación, Necesidad del usuario, Estrategia, Tecnología (obsolescencia) u Oportunidad de mercado. Un error grave es arrancar por la solución ("comprar tal software porque es moderno") en vez de comparar opciones: no hacer nada (riesgo operativo permanece), mejorar lo actual (menor disrupción, posible deuda técnica), comprar SaaS (rapidez frente a [[term:vendor_lock_in]] y OPEX recurrente) o desarrollar internamente (control y diferenciación frente a tiempo y capacidad).',
        'La clase enfatiza no confundir Costo (inversión total), Beneficio (ganancia positiva por el [[term:outcome]]) y Valor (exceso de beneficios financieros y no financieros sobre la inversión, ponderando [[term:disbenefit]] como dependencia de proveedor, capacitación o pérdida temporal de productividad). Para que los beneficios no queden en promesas vagas, el [[term:benefits_plan]] asigna a cada beneficio un indicador concreto, línea base (baseline), meta (target), horizonte de medición y propietario (owner).',
        'Finalmente, los criterios de éxito traducen esa promesa en umbrales verificables en cinco dimensiones: Entrega (alcance y calidad), Desempeño (tiempo/costo), Adopción (uso real), Beneficios ([[term:kpi]] del estado futuro) y Estratégico (riesgo y cumplimiento). Así pasamos de criterios débiles ("sistema funcionando", "usuarios satisfechos") a criterios defendibles ("99.9 % de disponibilidad + 95 % de transacciones sin error; NPS de 42 a ≥65 en 6 meses"), tal como ilustran los casos de matrícula universitaria y SOC+SIEM.',
      ],
      keyBullets: [
        {
          label: 'Análisis de 4 opciones',
          detail: 'Comparar siempre No hacer vs. Mejorar actual vs. Comprar SaaS vs. Desarrollar propio antes de decidir.',
        },
        {
          label: 'Benefits Management Plan',
          detail: 'Un beneficio sin métrica, baseline, target, fecha de medición y owner es una aspiración, no un compromiso.',
        },
        {
          label: 'Disbeneficios explícitos',
          detail: 'La gobernanza madura expone los costos ocultos (lock-in, capacitación, curva de caída inicial) en la balanza de valor.',
        },
        {
          label: 'Fórmula de 1 frase',
          detail: '"Debido a [problema], proponemos [iniciativa] para lograr [outcomes/beneficios medibles], justificando [inversión] y considerando [riesgos]."',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Business Case y Criterios Defendibles de SaludConecta',
        body: 'Problema: 28 % de inasistencias por reprogramación telefónica manual. Opciones evaluadas: mantener central telefónica (descartada), comprar SaaS genérico (alto OPEX y lock-in de datos clínicos) vs. desarrollar módulo web/móvil integrado a la agenda actual (elegida). Beneficio medible en Benefits Plan: reducir ausentismo de 28 % a ≤12 % en 4 meses (Owner: Gerente de Operaciones Médicas). Disbeneficio asumido: 2 semanas de adaptación en recepción y costo de mantenimiento en nube. Criterio defendible: disponibilidad ≥99.9 % en horario pico y ≥80 % de reprogramaciones digitales exitosas.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Un proyecto barato puede destruir valor',
        standardView:
          'El Business Case compara costos de inversión frente a beneficios financieros y no financieros esperados.',
        practicalView:
          'Desconfía de proyectos justificados solo porque "cuestan poco" o "están de moda". Si el software cuesta poco pero genera alta fricción operativa y cero adopción, el valor neto es negativo. Exige baseline actual y dueño del beneficio antes de firmar el Charter.',
      },
      diagrams: [],
      miniExercise: {
        title: 'De criterios débiles a criterios defendibles (Diapositiva 30)',
        instructions: 'Evalúa si cada criterio propuesto cumple el estándar de ser medible y orientado a valor.',
        choices: ['Criterio débil', 'Criterio defendible'],
        items: [
          {
            id: 'c4-bc-1',
            statement: '"Entregar el portal de citas funcionando en la fecha prometida y sin pasarse del presupuesto."',
            answer: 'Criterio débil',
            rationale: 'Solo mide output y desempeño de proceso, pero omite calidad operativa, adopción real y beneficio generado.',
          },
          {
            id: 'c4-bc-2',
            statement: '"Reducir tiempo de registro de 18 a ≤5 minutos con 99.9 % de disponibilidad y ≥95 % de transacciones sin error a 90 días."',
            answer: 'Criterio defendible',
            rationale: 'Combina línea base, umbral cuantitativo, calidad de servicio, plazo de verificación y beneficio real.',
          },
          {
            id: 'c4-bc-3',
            statement: '"Lograr que los médicos y pacientes queden muy satisfechos con el nuevo sistema."',
            answer: 'Criterio débil',
            rationale: 'Carece de indicador, baseline, meta numérica y momento de medición (por ejemplo, NPS de 40 a ≥65 a 6 meses).',
          },
        ],
      },
    },
    {
      id: 'u1-c04-t03',
      order: 3,
      title: 'Tema 3: Project Charter (Acta de Constitución) y Autoridad Sponsor–PM',
      badge: 'Diapositivas 35–53',
      estimatedMinutes: 10,
      sourceSlides: [35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53],
      summaryLead:
        'El Project Charter convierte la justificación estratégica del Business Case en una autorización formal con objetivos medibles, exclusiones protectoras, hitos de gobernanza y autoridad delegada.',
      explanation: [
        'El [[term:project_charter]] es la salida central del proceso Initiate Project or Phase (alimentado por Business Case, Benefits Plan, acuerdos, [[term:eef]] y [[term:opa]]). Autoriza formalmente el proyecto o fase, lo vincula con la estrategia, nombra al [[term:sponsor]] y al Project Manager, otorga autoridad para comprometer recursos y fija objetivos y restricciones de alto nivel. Igualmente vital es saber qué NO hace: no contiene el cronograma detallado, no reemplaza al Plan de Dirección del Proyecto, no detalla todos los requisitos ni congela los cambios.',
        'La tríada documental se ordena por propósito y nivel: el Business Case responde "¿por qué debemos invertir?" (estratégico, dueño: Sponsor/negocio); el Project Charter responde "¿autorizamos qué, para qué y con qué autoridad?" (alto nivel, dueño: Sponsor + PM); y el Project Management Plan responde "¿cómo ejecutaremos, monitorearemos y cerraremos?" (detallado e integrado, dueño: PM + equipo).',
        'Para PE1, el Charter de una página integra ocho componentes: propósito y justificación clara, objetivos medibles (con baseline y target), alcance de alto nivel con exclusiones explícitas (mecanismo de gobernanza contra expectativas irreales), hitos como compuertas de decisión ([[term:phase_gate]]), orden de magnitud financiero con reglas de tolerancia, supuestos (verdaderos por validar) frente a restricciones (límites fijos de fecha, presupuesto o regulación), riesgos que condicionan la autorización, y criterios de aprobación y cancelación.',
        'Finalmente, el Charter delimita roles complementarios: el Sponsor es dueño del valor de largo plazo, autoriza trade-offs estratégicos y remueve barreras organizacionales; el PM integra el trabajo para lograr outcomes, decide dentro de los límites delegados y prepara opciones cuando se excede la tolerancia. Revisar el Charter entre pares busca detectar ambigüedades antes de que se transformen en conflictos contractuales o de alcance.',
      ],
      keyBullets: [
        {
          label: 'Exclusiones en el Charter',
          detail: 'Declarar qué NO se autoriza desde el día 1 previene presiones de alcance implícito antes de planificar.',
        },
        {
          label: 'Supuestos vs. Restricciones',
          detail: 'Supuesto: "API disponible en octubre" (hay que validarlo). Restricción: "Go-live antes del 1 de febrero" (límite no negociable).',
        },
        {
          label: 'Sponsor vs. PM',
          detail: 'El Sponsor posee el valor y decide fuera de tolerancias; el PM gestiona el proyecto y protege la trazabilidad.',
        },
        {
          label: '6 errores frecuentes',
          detail: 'Copiar el Business Case sin autorizar, objetivos vagos, alcance exhaustivo prematuro, PM sin autoridad, olvidar interesados y confundir output con beneficio.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Fragmento crítico del Project Charter de SaludConecta',
        body: 'Propósito: reducir ausentismo y reprocesos de citas ambulatorias integrando agenda web, pagos y notificaciones. Incluye: portal paciente, integración SSO clínico y pruebas de carga. Excluye: reemplazo del HIS contable y compra de tablets médicas. Supuesto: la API del HIS estará documentada en semana 6. Restricción: datos clínicos alojados en región local por norma sanitaria y presupuesto máximo S/ 480k. Criterio de salida: Go-live autorizado solo con UAT ≥95 % aprobado y cero brechas críticas de seguridad.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Un hito no es una tarea de cero días decorativa',
        standardView:
          'El Project Charter incluye una lista de hitos de alto nivel y supuestos iniciales.',
        practicalView:
          'No conviertas el Charter en un plan detallado antes de descubrir los detalles técnicos, pero tampoco lo dejes en frases vacías. Tus hitos deben representar compuertas de decisión reales (Gate Arquitectura, Gate UAT, Go/No-Go) con evidencia explícita para aprobar o cancelar.',
      },
      diagrams: [],
      miniExercise: {
        title: 'Supuestos vs. Restricciones en el Charter (Diapositiva 44)',
        instructions: 'Clasifica cada enunciado de iniciación de SaludConecta según corresponda a Supuesto o Restricción.',
        choices: ['Supuesto', 'Restricción'],
        items: [
          {
            id: 'c4-ch-1',
            statement: 'Los datos personales de pacientes no pueden salir de servidores ubicados en Perú por ley sanitaria.',
            answer: 'Restricción',
            rationale: 'Es una limitación obligatoria externa que restringe las opciones de arquitectura nube.',
          },
          {
            id: 'c4-ch-2',
            statement: 'Las jefaturas médicas destinarán 20 % de su jornada semanal para validar flujos durante el piloto.',
            answer: 'Supuesto',
            rationale: 'Se toma como verdadero para planificar el proyecto, pero debe validarse porque su incumplimiento genera riesgo.',
          },
          {
            id: 'c4-ch-3',
            statement: 'El presupuesto máximo autorizado por el directorio asciende a S/ 480,000.',
            answer: 'Restricción',
            rationale: 'Fija un techo financiero explícito que limita el espacio de solución del equipo.',
          },
        ],
      },
    },
    {
      id: 'u1-c04-t04',
      order: 4,
      title: 'Tema 4: Dominio de Interesados, Poder–Interés y Estrategia de Involucramiento',
      badge: 'Diapositivas 55–69, 71–72',
      estimatedMinutes: 10,
      sourceSlides: [55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 71, 72],
      summaryLead:
        'Un interesado puede no tocar nunca la aplicación y aun así tener el poder de detener el proyecto. Identificarlos, analizar su poder y diseñar intervenciones reales determina si el valor será aceptado.',
      explanation: [
        'El Dominio de Interesados organiza siete procesos (Identify Stakeholders; Plan, Manage y Monitor tanto Stakeholder Engagement como Communications). Un [[term:stakeholder]] va mucho más allá del usuario final: incluye actores internos, externos (proveedores, socios), órganos de gobernanza (auditoría, comités), reguladores y beneficiarios indirectos. Para no olvidar actores invisibles se deben revisar seis fuentes: Business Case, organigrama, contratos (dueños de SLA), arquitectura (dueños de datos), riesgo/cumplimiento y el journey del usuario.',
        'Toda identificación inicial se consolida en el [[term:stakeholder_register]] (actor, rol/interés, poder, impacto, expectativa clave y estrategia). Luego priorizamos la intensidad de gestión con la Matriz Poder–Interés: alto poder/alto interés (Gestionar de cerca), alto poder/bajo interés (Mantener satisfecho), bajo poder/alto interés (Mantener informado con demos y capacitación) y bajo poder/bajo interés (Monitorear), recordando que la matriz es una foto dinámica que cambia según la fase.',
        'Cuando el esquema bidimensional resulta insuficiente (por ejemplo, un regulador cuyo interés diario es bajo pero puede clausurar el servicio de inmediato), se aplica el [[term:salience_model]], que evalúa simultáneamente Poder, Legitimidad y Urgencia. Complementariamente, la Matriz de Evaluación de Involucramiento ubica a cada actor entre cinco estados (Unaware, Resistant, Neutral, Supportive, Leading) comparando su nivel actual (C) frente al deseado (D), porque no todos necesitan llegar a Leading sino al nivel suficiente para no bloquear el éxito.',
        'Finalmente, la clase subraya dos distinciones vitales: (1) Comunicar no equivale a involucrar (un usuario puede recibir cien correos de avance y seguir boicoteando el sistema); involucrar significa cocrear, pilotar y resolver conflictos reales sin etiquetar la resistencia como "problema del usuario". (2) Un Sponsor ausente no es un fallo de comunicación, es un riesgo grave de gobernanza. Con estos bloques cerramos PE1 integrando en una narrativa trazable los siete elementos de la Unidad 1.',
      ],
      keyBullets: [
        {
          label: 'Matriz Poder–Interés',
          detail: 'Gestionar de cerca (A/A), Mantener satisfecho (A/B), Mantener informado (B/A) y Monitorear (B/B). Cambia en el tiempo.',
        },
        {
          label: 'Modelo de Saliencia',
          detail: 'Combina Poder + Legitimidad + Urgencia para priorizar reguladores, auditores o crisis emergentes.',
        },
        {
          label: 'Comunicar ≠ Involucrar',
          detail: 'Comunicar entrega datos (dashboards, actas); involucrar cambia actitudes y decisiones (cocreación, demos, pilotos).',
        },
        {
          label: 'Trato a usuarios resistentes',
          detail: 'Secuencia profesional: escuchar → validar impacto en carga → cocrear → pilotar → medir → ajustar.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Stakeholder Register e Intervención en SaludConecta',
        body: 'El Jefe de Recepción aparece inicialmente como Resistant (alto impacto operativo, poder medio) porque teme duplicar digitación en hora pico: su estrategia no es enviarle un manual por correo, sino cocrear con él el formulario de triaje en un piloto de 5 días. Al Oficial de Datos (DPO) se le evalúa por Modelo de Saliencia (alta legitimidad y urgencia normativa) y se le consulta desde el Gate de diseño para validar consentimiento digital. Al Sponsor médico se le mantiene en Leading mediante decision briefs quincenales.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Un stakeholder informado puede seguir saboteando el proyecto',
        standardView:
          'PMBOK® 8 distingue los procesos de comunicaciones de los procesos de involucramiento de interesados.',
        practicalView:
          'Si tu "plan de stakeholders" es una tabla de correos semanales, vas rumbo a una crisis de adopción. Ante usuarios clave que dicen "el sistema anterior funciona", investiga si hay pérdida real de tiempo o miedo a perder control y resuélvelo cocreando el flujo antes de salir a vivo.',
      },
      diagrams: ['stakeholder-matrix'],
      miniExercise: {
        title: 'Estrategia en la Matriz Poder–Interés (Diapositivas 60–62)',
        instructions: 'Elige la estrategia o modelo más adecuado para gestionar a cada actor de SaludConecta.',
        choices: ['Gestionar de cerca', 'Mantener satisfecho', 'Mantener informado', 'Aplicar Modelo de Saliencia'],
        items: [
          {
            id: 'c4-st-1',
            statement: 'Directora Médica (Sponsor) con alto poder de aprobación e interés cotidiano directo en reducir las colas clínicas.',
            answer: 'Gestionar de cerca',
            rationale: 'Alto poder y alto interés exigen cocreación continua, decision briefs y escalamiento temprano.',
          },
          {
            id: 'c4-st-2',
            statement: 'Pacientes frecuentes que usan la app pero carecen de autoridad formal para aprobar contratos o presupuesto.',
            answer: 'Mantener informado',
            rationale: 'Bajo poder formal y alto interés se atienden eficazmente con pilotos, FAQs, demos y comunicación clara.',
          },
          {
            id: 'c4-st-3',
            statement: 'Autoridad nacional de protección de datos que no sigue el día a día del proyecto pero puede multar o frenar el lanzamiento por urgencia normativa.',
            answer: 'Aplicar Modelo de Saliencia',
            rationale: 'Cuando el interés cotidiano parece bajo pero concurren poder, legitimidad y urgencia, la Saliencia evita subestimarlo.',
          },
        ],
      },
    },
  ],
  closingCase: {
    id: 'u1-c04-case',
    title: 'Caso Real de Cierre: ArriveCAN (Canadá) — Urgencia vs. Gobernanza',
    subtitle: 'Cómo una aplicación nacida bajo emergencia sanitaria acumuló $59.5M sin acuerdo formal de roles ni trazabilidad de costos y pruebas (2020–2024)',
    sourceSlides: [2, 3, 15, 70],
    context:
      'Durante la pandemia, Canadá desarrolló la aplicación móvil y web ArriveCAN para gestionar declaraciones sanitarias de viajeros en fronteras entre abril de 2020 y octubre de 2022. En 2024, la Oficina del Auditor General de Canadá publicó el Informe 1 sobre ArriveCAN revelando que el costo estimado alcanzó aproximadamente $59.5 millones sin poder determinar el monto exacto, con 177 versiones liberadas y un fallo de actualización que instruyó erróneamente a 10,000 viajeros a guardar cuarentena.',
    whatWentWrong:
      'El informe concluyó fallas reiteradas en prácticas básicas de gestión, contratación, diseño, supervisión y [[term:accountability]]. Durante más de un año no existió un acuerdo formal entre las dos agencias principales (CBSA y PHAC) sobre quién lideraba ni quién respondía por decisiones técnicas o sanitarias; los contratos carecían de entregables claros, un contratista incluso participó en definir requisitos de una licitación posterior, y las 177 entregas salieron a vivo con escasa evidencia de pruebas. La urgencia justificaba simplificar burocracia, pero nunca eliminar la gobernanza ni la trazabilidad mínima.',
    sixLenses: [
      {
        code: 'G',
        name: 'Gobernanza y Accountability',
        question: '¿Quién decide? ¿Quién responde?',
        diagnosis:
          'Más de un año sin acuerdo formal entre CBSA y PHAC dejó difusa la cadena de mando sobre cambios, gastos y arquitectura.',
        linkedSectionId: 'u1-c04-t01',
      },
      {
        code: 'V',
        name: 'Valor y Business Case',
        question: '¿Cómo se justificó y controló la inversión?',
        diagnosis:
          'La ausencia de línea base financiera e indicadores de costos impidió siquiera determinar el costo real exacto frente al beneficio sanitario.',
        linkedSectionId: 'u1-c04-t02',
      },
      {
        code: 'A',
        name: 'Autorización y Contratos',
        question: '¿Qué límites y reglas de integridad existían?',
        diagnosis:
          'Sin un mandato de Charter claro ni entregables contractuales precisos, surgieron conflictos de interés y ampliación descontrolada de gastos.',
        linkedSectionId: 'u1-c04-t03',
      },
      {
        code: 'I',
        name: 'Interesados Multi-agencia',
        question: '¿Estaban alineados agencias, proveedores y viajeros?',
        diagnosis:
          'CBSA, PHAC, PSPC (compras), contratistas y viajeros (alto impacto, bajo poder) operaron desalineados hasta escalar ante el Parlamento y la ciudadanía.',
        linkedSectionId: 'u1-c04-t04',
      },
      {
        code: 'C',
        name: 'Calidad y Gates de Release',
        question: '¿Qué compuerta protegía cada versión?',
        diagnosis:
          'Se liberaron 177 versiones con mínima evidencia de pruebas; la falla de un release afectó a 10,000 viajeros enviados erróneamente a cuarentena.',
        linkedSectionId: 'u1-c04-t01',
      },
      {
        code: 'R',
        name: 'Riesgo y Supervisión',
        question: '¿Existía supervisión proporcional a la urgencia?',
        diagnosis:
          'Se confundió velocidad de entrega con ausencia de controles esenciales de auditoría, trazabilidad y separación de roles en compras.',
        linkedSectionId: 'u1-c04-t03',
      },
    ],
    takeaways: [
      'Urgencia justifica simplificar procesos (tailoring), nunca eliminar accountability, trazabilidad o gates de calidad.',
      'La iniciación no es "llenar el acta": es construir claridad sobre por qué existe, quién patrocina, qué significa éxito y quién puede bloquearlo.',
      'El Business Case justifica la inversión; el Project Charter la autoriza con límites y autoridad explícitos.',
      'En proyectos multi-organización, un acuerdo formal de gobernanza y decision rights es indispensable desde el inicio.',
      'Los interesados con bajo poder formal pero alto impacto (como los usuarios o ciudadanos) pueden detonar crisis institucionales si se ignoran.',
    ],
    linkedSectionIds: ['u1-c04-t01', 'u1-c04-t02', 'u1-c04-t03', 'u1-c04-t04'],
  },
  bridgeOut:
    'Con el paquete PE1 cerrado (Gobernanza, Business Case, Charter e Interesados), iniciamos la Unidad 2 en la Clase 5 entrando al Dominio de Alcance: cómo transformar necesidades en requisitos verificables, definir fronteras y construir una EDT/WBS, VBS o Product Backlog coherente para PE2.',
  mediaCards: [
    {
      id: 'media-c4-1',
      title: 'Mapa rápido: Business Case vs. Project Charter vs. Plan de Gestión',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Guía para no mezclar los tres documentos clave entre la idea estratégica y la planificación detallada.',
      keyPoints: [
        'Business Case (Sponsor/Negocio): responde "¿por qué invertir?" con opciones, costos, riesgos y beneficios.',
        'Project Charter (Sponsor + PM): responde "¿qué autorizamos, con qué límites y qué autoridad tiene el PM?".',
        'Project Management Plan (PM + Equipo): responde "¿cómo ejecutaremos, controlaremos y cerraremos el trabajo?".',
      ],
    },
    {
      id: 'media-c4-2',
      title: 'Checklist PE1: Coherencia de Unidad 1 en 7 piezas',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Verificación rápida antes de entregar tu PE1: menos páginas, máxima trazabilidad entre piezas.',
      keyPoints: [
        '¿Cada objetivo del Charter enlaza directamente a un beneficio medible (baseline + target + owner) del Business Case?',
        '¿Tus exclusiones iniciales y tolerancias de escalamiento protegen al PM sin sobrecargar al Sponsor?',
        '¿El Stakeholder Register distingue estrategias de involucramiento real frente a simples envíos informativos?',
      ],
    },
  ],
  excludedSlides: [
    {
      slide: 1,
      reason: 'cover',
      note: 'Portada de la Clase 4: Gobernanza e Interesados en la iniciación y presentación inicial del caso disparador ArriveCAN.',
    },
    {
      slide: 6,
      reason: 'divider',
      note: 'Separador visual de sección 1: Iniciación y Gobernanza.',
    },
    {
      slide: 18,
      reason: 'divider',
      note: 'Separador visual de sección 2: Caso de Negocio, Beneficios y Éxito.',
    },
    {
      slide: 34,
      reason: 'divider',
      note: 'Separador visual de sección 3: Project Charter / Acta de Constitución.',
    },
    {
      slide: 54,
      reason: 'divider',
      note: 'Separador visual de sección 4: Dominio de Interesados.',
    },
  ],
};

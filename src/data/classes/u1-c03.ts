import type { ClassContent } from '@/types/curriculum';

export const classU1C03: ClassContent = {
  id: 'u1-c03',
  week: 3,
  unitId: 'U1',
  title: 'Clase 3 · Ciclos de Vida, Enfoques, Focus Areas y Tailoring',
  subtitle:
    'Ciclos de vida y phase gates, el espectro predictivo–adaptativo–híbrido, cadencia de entrega, las 5 Focus Areas de PMBOK® 8 y tailoring deliberado.',
  sourcePdf: 'clase03.pdf',
  totalSlides: 68,
  learningOutcomes: [
    'Distinguir con precisión ciclo de vida, fase, enfoque de desarrollo, cadencia de entrega y focus areas.',
    'Seleccionar entre enfoque predictivo, adaptativo o híbrido usando criterios de entregable, proyecto y organización.',
    'Aplicar las cinco áreas de enfoque de PMBOK® 8 sin confundirlas con fases secuenciales del proyecto.',
    'Adaptar el enfoque y los procesos mediante el proceso de tailoring en cuatro pasos y cinco acciones.',
    'Transferir la justificación de enfoque, cadencia y tailoring al Proyecto Integrador del curso.',
  ],
  bridgeIn:
    'En la Clase 2 consolidamos el mindset de los 6 principios, el análisis de EEFs/OPAs, la ética profesional y la gobernanza con roles claros. Ahora en la Clase 3 respondemos cómo estructurar la entrega: qué ciclo de vida trazar, qué enfoque de desarrollo elegir, a qué cadencia liberar y cómo hacer tailoring.',
  sections: [
    {
      id: 'u1-c03-t00',
      order: 0,
      title: 'Inicio: Cinco Piezas Distintas, Ciclos de Vida y Phase Gates',
      badge: 'Diapositivas 4–6, 8–13',
      estimatedMinutes: 8,
      sourceSlides: [4, 5, 6, 8, 9, 10, 11, 12, 13],
      summaryLead:
        'Antes de elegir metodologías, debemos separar cinco conceptos que suelen mezclarse: ciclo de vida, fase, enfoque de desarrollo, cadencia y focus areas, entendiendo además cómo evolucionan la incertidumbre y el costo del cambio.',
      explanation: [
        'La Clase 3 aterriza directamente en el Proyecto Integrador (PE1): recibimos la declaración inicial aprobada, el mapa de valor, la complejidad alta y los interesados preliminares de las semanas 1 y 2, y producimos un informe de selección de enfoque más el [[term:tailoring]] inicial. Para hacerlo con rigor, [[term:pmbok]] 8 separa cinco ideas que no son equivalentes: (1) Ciclo de vida es cómo se organiza todo el proyecto de inicio a cierre; (2) Fase es un conjunto de actividades relacionadas que culminan en un resultado o hito; (3) Enfoque de desarrollo es cómo se crea y evoluciona el producto o resultado; (4) [[term:delivery_cadence]] es la frecuencia con que se entrega valor o incrementos; y (5) [[term:focus_areas]] son los focos donde se concentran las acciones de dirección durante el ciclo.',
        'Un ciclo de vida del proyecto es la serie de fases que atraviesa desde el inicio hasta el cierre (por ejemplo: Inicio → Descubrimiento → Construcción → Transición → Cierre, o en la modernización de un sistema legacy: Descubrir → Diseñar → Construir → Migrar con [[term:cutover]] y [[term:rollback]] → Estabilizar → Cerrar). Un proyecto puede tener tres, cinco o más fases según el contexto, y el nombre de las fases NO determina automáticamente si dentro trabajaremos de forma predictiva, adaptativa o híbrida.',
        'Entre fases suelen ubicarse compuertas de fase o [[term:phase_gate]] (por ejemplo, tras Viabilidad, Diseño o Implementación). Un phase gate NO es burocracia ornamental: es una decisión de inversión y riesgo que permite aprobar, rechazar, pausar, reformular o exigir condiciones antes de comprometer más presupuesto. En software, un gate típico valida arquitectura aprobada, seguridad verificada o preparación operativa para producción.',
        'También conviene recordar dos distinciones críticas: primero, el ciclo de vida del proyecto es temporal, mientras que el ciclo de vida del producto continúa años después del cierre generando o destruyendo valor en operación. Segundo, a lo largo del tiempo la incertidumbre baja conforme aprendemos, pero el costo de cambiar sube exponencialmente: elegir enfoque es decidir cómo administrar esa curva. Por último, PMBOK® 8 advierte expresamente que las Focus Areas (cómo dirigimos) NO deben confundirse con las Fases del proyecto (cómo organizamos el trabajo en el tiempo), pues dentro de una sola fase de construcción planificamos, ejecutamos y controlamos al mismo tiempo.',
      ],
      keyBullets: [
        {
          label: '5 conceptos distintos',
          detail: 'Ciclo de vida (recorrido), Fase (tramo), Enfoque (cómo construir), Cadencia (ritmo), Focus Areas (gestión).',
        },
        {
          label: 'Phase Gate = decisión de inversión',
          detail: 'Evalúa riesgo y viabilidad entre fases para continuar, ajustar, pausar o cancelar.',
        },
        {
          label: 'Proyecto ≠ Producto',
          detail: 'El proyecto termina al entregar y transferir; el producto sigue vivo años en operaciones.',
        },
        {
          label: 'Fases ≠ Focus Areas',
          detail: 'En una fase de diseño o construcción conviven planificación, ejecución y monitoreo.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Ciclo de vida y Phase Gates en la modernización de SaludConecta',
        body: 'Para reemplazar la agenda legada de la clínica, SaludConecta estructura cinco fases: Descubrimiento, Diseño, Construcción, Migración y Cierre. Al terminar Diseño se aplica un Gate de Arquitectura y Privacidad (verifica cumplimiento de historia clínica antes de programar en masa); tras Construcción viene un Gate de Seguridad y UAT antes del cutover del fin de semana. Cuando el proyecto cierra, la plataforma SaludConecta continúa su ciclo de vida como producto operado por TI clínica.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Un Phase Gate sirve para detener errores caros a tiempo',
        standardView:
          'Los phase gates verifican entregables al cierre de cada fase para autorizar el paso a la siguiente.',
        practicalView:
          'Si todos los gates de tu empresa terminan siempre en "aprobado automáticamente" para no incomodar al patrocinador, ese gate es puro teatro. Un gate sano tiene criterios objetivos Go/No-Go y autoridad real para exigir correcciones o pausar la inversión.',
      },
      diagrams: ['lifecycle-spectrum'],
      miniExercise: {
        title: 'Diferenciación conceptual rápida (Diapositivas 6 y 13)',
        instructions: 'Relaciona cada descripción con la pieza exacta del marco de PMBOK® 8.',
        choices: ['Ciclo de vida', 'Phase Gate', 'Enfoque de desarrollo', 'Cadencia de entrega', 'Focus Area'],
        items: [
          {
            id: 'c3-t0-1',
            statement: 'Serie completa de fases desde la autorización inicial hasta la transferencia y cierre.',
            answer: 'Ciclo de vida',
            rationale: 'Organiza el recorrido completo del proyecto desde el inicio hasta su cierre.',
          },
          {
            id: 'c3-t0-2',
            statement: 'Punto de control tras la fase de diseño para decidir si se aprueba, ajusta o pausa la inversión.',
            answer: 'Phase Gate',
            rationale: 'Actúa como compuerta de decisión sobre riesgo, arquitectura e inversión entre fases.',
          },
          {
            id: 'c3-t0-3',
            statement: 'Frecuencia con la que se liberan incrementos utilizables al usuario, por ejemplo cada dos semanas.',
            answer: 'Cadencia de entrega',
            rationale: 'Define el ritmo temporal de entrega y retorno de feedback, independiente del nombre de las fases.',
          },
          {
            id: 'c3-t0-4',
            statement: 'Agrupación práctica de acciones de dirección como Planning o Monitoring & Controlling dentro de cualquier fase.',
            answer: 'Focus Area',
            rationale: 'Organiza acciones de dirección de proyectos de manera dinámica, no como etapas rígidas.',
          },
        ],
      },
    },
    {
      id: 'u1-c03-t01',
      order: 1,
      title: 'El Espectro Predictivo y Cuándo Conviene Planificar por Adelantado',
      badge: 'Diapositivas 15–23',
      estimatedMinutes: 8,
      sourceSlides: [15, 16, 17, 18, 19, 20, 21, 22, 23],
      summaryLead:
        'Predictivo, adaptativo e híbrido forman un espectro continuo y no tres religiones: el enfoque predictivo maximiza previsibilidad cuando los requisitos son estables, la regulación es alta y cambiar tarde resulta muy costoso.',
      explanation: [
        'En el espectro de desarrollo, un extremo busca mayor anticipación ([[term:predictive]]) y el otro mayor aprendizaje ([[term:adaptive]]), con combinaciones deliberadas en el medio ([[term:hybrid]]). Un mismo proyecto puede usar enfoques distintos en componentes diferentes e incluso cambiar de enfoque si el contexto cambia.',
        'La idea central del enfoque predictivo es definir gran parte del alcance y del plan antes de ejecutar el grueso del trabajo (planificación front-loaded), apoyándose en una [[term:baseline]] formal y gestión disciplinada de cambios. Esto se traduce en planificar temprano las seis dimensiones clave: alcance (requisitos, [[term:wbs]], criterios de aceptación), cronograma (actividades, dependencias, ruta crítica), finanzas (estimaciones, presupuesto, reservas), recursos (roles, disponibilidad, adquisiciones), riesgos (identificación, análisis y respuestas) y gobernanza (gates, cambios, reportes y escalamiento).',
        '¿Cuándo tiene buen ajuste el predictivo? Cuando los requisitos son estables o contratables, la tecnología es conocida y probada, el riesgo es controlable por diseño previo, la regulación exige alta trazabilidad, cambiar en ejecución es costoso y la entrega se organiza en hitos definidos. Dos ejemplos clásicos lo ilustran: implementar una plataforma bajo contrato público (con [[term:sow]] previo, baseline integrada, control de cambios ante [[term:ccb]] y acta de conformidad) y construir físicamente un data center (diseño eléctrico/HVAC → procura de UPS y racks → obra civil → pruebas de failover → certificación). Nótese, sin embargo, que el software que correrá dentro de ese data center bien podría desarrollarse de manera adaptativa.',
        'Es vital evitar sus cinco antipatrones: congelar requisitos inciertos solo para llenar el plan, documentar sin validar con usuarios, postergar el [[term:feedback]] hasta el final, medir el éxito solo por cumplir el plan ignorando el valor, y castigar cambios legítimos del negocio. Predictivo NO significa "cero cambios", sino gobernar los cambios contra una línea base explícita. Y frente a casos complejos como migrar un core bancario con ventana de [[term:cutover]] de 8 horas y cientos de interfaces bajo regulación estricta, el contexto suele empujar hacia un híbrido con núcleo predictivo (migración/cutover) y validación iterativa en herramientas de apoyo o UX.',
      ],
      keyBullets: [
        {
          label: 'Predictivo = maximizar previsibilidad',
          detail: 'Trabajo temprano para reducir ambigüedad cuando requisitos, tecnología y contratos son estables.',
        },
        {
          label: 'Riesgo típico del predictivo',
          detail: 'Confundir un plan muy detallado con certeza real: el plan puede ser preciso y estar equivocado.',
        },
        {
          label: 'Fortalezas',
          detail: 'Trazabilidad fuerte, presupuesto/plazo explícitos, claridad contractual y facilidad de auditoría.',
        },
        {
          label: 'Antipatrón fatal',
          detail: 'Congelar requisitos ambiguos al día 1 y descubrir en el mes 10 que no sirven al usuario.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Zona predictiva en SaludConecta: infraestructura y cumplimiento regulatorio',
        body: 'El enlace de SaludConecta con el servidor nacional de facturación electrónica y el cutover de migración histórica de 200 mil pacientes tienen requisitos legales estables, alto costo de falla y ventana de transición nocturna de 6 horas. Por eso el equipo gestiona esos entregables de modo predictivo: especificación cerrada de interfaces, ensayo previo de rollback, presupuesto fijo y aprobación formal en Change Control Board.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Planificar por adelantado no equivale a prohibir cambios',
        standardView:
          'El enfoque predictivo define alcance, tiempo y costo temprano con control formal de cambios frente a la línea base.',
        practicalView:
          'Un error frecuente en estudiantes es pensar que en predictivo "no se aceptan cambios". Si la ley tributaria cambia a mitad de proyecto, hay que incorporar el cambio; la diferencia es que pasa por análisis de impacto multidimensional y reajuste de la línea base en vez de colarse informalmente.',
      },
      diagrams: ['lifecycle-spectrum'],
      miniExercise: {
        title: 'Decisión de enfoque: Migración de Core Bancario (Diapositiva 23)',
        instructions: 'Evalúa los tres escenarios ante un core bancario regulado con cutover de 8 horas.',
        choices: ['100% Predictivo', 'Híbrido con fuerte componente predictivo', '100% Adaptativo'],
        items: [
          {
            id: 'c3-pred-1',
            statement: 'La migración de datos y la ventana de cutover requieren trazabilidad regulatoria rígida, mientras las herramientas auxiliares y pantallas internas admiten ciclos de prueba iterativos.',
            answer: 'Híbrido con fuerte componente predictivo',
            rationale: 'Asegura certeza donde el cambio es destructivo (cutover/regulación) y agilidad donde conviene aprender rápido.',
          },
          {
            id: 'c3-pred-2',
            statement: 'Pretender definir tardíamente el plan de transición del core bancario sprint a sprint sin baseline previa ante el regulador.',
            answer: '100% Adaptativo',
            rationale: 'Inviable bajo regulación estricta y ventana crítica de 8 horas donde una falla requiere rollback preacordado.',
          },
        ],
      },
    },
    {
      id: 'u1-c03-t02',
      order: 2,
      title: 'Enfoque Adaptativo: Iterativo, Incremental y Disciplina de Aprendizaje',
      badge: 'Diapositivas 24–32',
      estimatedMinutes: 8,
      sourceSlides: [24, 25, 26, 27, 28, 29, 30, 31, 32],
      summaryLead:
        'El enfoque adaptativo maximiza el aprendizaje cuando la incertidumbre es alta, combinando iteración e incrementos con disciplina de visión, backlog, Definition of Done y cadencia de feedback.',
      explanation: [
        'Cuando los requisitos emergen mientras los usuarios interactúan con el sistema, planificar dieciocho meses al detalle es construir a ciegas. El enfoque [[term:adaptive]] responde con ciclos cortos, [[term:feedback]] frecuente y repriorización continua. Pero cuidado: adaptativo NO significa improvisación. Sin visión del producto, priorización rigurosa y disciplina técnica, solo se produce caos más rápido.',
        'Es indispensable distinguir tres términos que suelen confundirse: (1) Iterativo refina una solución varias veces hasta acertar (prototipo UX → prueba → rediseño); (2) Incremental agrega partes funcionales paso a paso (módulo de matrícula → pagos → reportes); y (3) Adaptativo combina aprendizaje iterativo con entregas incrementales y repriorización continua del [[term:product_backlog]] según el valor observado. Algo iterativo por sí solo no es necesariamente ágil si el alcance no se reprioriza con el usuario.',
        'En la anatomía adaptativa la planificación NO desaparece: cambia su horizonte y se vuelve más frecuente (plan breve → construir → revisar → aprender → repriorizar). Su mecánica descansa en seis engranajes: una Visión orientadora, un Product Backlog ordenado por valor, Iteraciones acotadas en tiempo (timebox de aprendizaje), Reviews para recoger feedback real del resultado, Retrospectivas para mejorar el proceso del equipo y Métricas de flujo, valor y calidad. La cadencia genera un ritmo de decisión multinivel: diaria (sincronizar), semanal (refinar/demostrar), por sprint (incremento usable) y por release (valor al usuario).',
        'Dos ejemplos ilustran su potencia: una app móvil estudiantil lanzada por incrementos ([[term:mvp]] login+horario → notificaciones → trámites → pagos → analítica UX) validando adopción real tras cada release, y un asistente de IA para mesa de ayuda basado en hipótesis ("reducirá tiempo sin degradar precisión") validado mediante pilotos controlados antes de decidir continuar, pivotar o detener. Sus antipatrones clásicos —llamados [[term:agile_theatre]]— incluyen decir "no planificamos porque somos ágiles", aceptar cambios sin criterio de valor, omitir la [[term:dod]], quitar autonomía real al equipo y entregar rápido sin medir si generó [[term:outcome]].',
      ],
      keyBullets: [
        {
          label: 'Iterativo vs. Incremental vs. Adaptativo',
          detail: 'Iterativo refina; Incremental suma piezas; Adaptativo combina ambos y reprioriza el backlog según valor.',
        },
        {
          label: 'Planificación en adaptativo',
          detail: 'No desaparece: se vuelve continua y de horizonte corto (plan breve en cada iteración + roadmap).',
        },
        {
          label: 'Cadencia = ritmo de decisión',
          detail: 'Ciclos más cortos aceleran el feedback, pero exigen mayor automatización de pruebas y disciplina.',
        },
        {
          label: 'Antipatrón de agilidad falsa',
          detail: 'Renunciar a DoD, visión o medición de outcomes convierte la agilidad en improvisación costosa.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Experimento adaptativo en el triaje digital de SaludConecta',
        body: 'El equipo no sabía qué formato de triaje previo a la videoconsulta completarían los pacientes mayores sin abandonar el flujo. En lugar de especificar 40 preguntas por adelantado, aplicaron enfoque adaptativo: lanzaron un MVP de 5 preguntas en una sola especialidad, midieron tasa de abandono en dos semanas, rediseñaron el flujo en la siguiente iteración y repriorizaron el backlog según el feedback real de pacientes y enfermeras.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Agilidad exige más disciplina técnica, no menos',
        standardView:
          'Los enfoques adaptativos acogen cambios frecuentes y entregan valor en iteraciones cortas.',
        practicalView:
          'Muchos equipos creen que "ser ágil" significa saltarse la documentación, la arquitectura y la Definition of Done. En realidad, liberar cada dos semanas sin pruebas automatizadas ni criterios claros de calidad multiplica la deuda técnica hasta paralizar el producto al cuarto sprint.',
      },
      diagrams: [],
      miniExercise: {
        title: 'Distingue Iterativo, Incremental y Adaptativo (Diapositiva 25)',
        instructions: 'Clasifica cada práctica de desarrollo de software según lo que realmente cambia.',
        choices: ['Iterativo', 'Incremental', 'Adaptativo'],
        items: [
          {
            id: 'c3-adap-1',
            statement: 'Construir un prototipo de interfaz de citas, probarlo con cinco pacientes y rediseñarlo tres veces antes de fijar el diseño final.',
            answer: 'Iterativo',
            rationale: 'Se refina repetidamente una misma solución mediante pruebas sucesivas hasta mejorar su ajuste.',
          },
          {
            id: 'c3-adap-2',
            statement: 'Entregar primero el módulo de registro, en el siguiente hito el de pagos y luego el de reportes analíticos.',
            answer: 'Incremental',
            rationale: 'Se van agregando piezas funcionales completas que amplían progresivamente la capacidad del sistema.',
          },
          {
            id: 'c3-adap-3',
            statement: 'Entregar incrementos cada dos semanas, medir adopción real y reordenar todo el backlog según lo aprendido con los usuarios.',
            answer: 'Adaptativo',
            rationale: 'Combina aprendizaje iterativo, entregas incrementales y repriorización continua dirigida por valor.',
          },
        ],
      },
    },
    {
      id: 'u1-c03-t03',
      order: 3,
      title: 'Enfoque Híbrido y Criterios de Selección (Entregables, Proyecto, Organización)',
      badge: 'Diapositivas 33–43',
      estimatedMinutes: 10,
      sourceSlides: [33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43],
      summaryLead:
        'Un enfoque híbrido no mezcla prácticas al azar: asigna deliberadamente el enfoque adecuado a cada componente tras evaluar los entregables, el proyecto y la organización.',
      explanation: [
        'En la práctica profesional de software y TI, casi ningún proyecto complejo es 100 % puro. Un enfoque [[term:hybrid]] asigna trabajo predictivo a los componentes con alta certeza, regulación o costo de cambio, y trabajo adaptativo a los componentes con alta incertidumbre que requieren [[term:feedback]] temprano, integrándolos bajo una gobernanza común. Existen cuatro patrones híbridos frecuentes: (1) Adaptive → Predictive (descubrir con iteraciones y desplegar con rollout controlado); (2) Simultáneo (infraestructura predictiva en paralelo con software adaptativo); (3) Predictivo dominante (plan formal con un módulo experimental); y (4) Adaptativo dominante (producto iterativo sujeto a compuertas regulatorias o contractuales).',
        'Los ejemplos reales aclaran cómo conviven: en un [[term:erp]], el contrato y presupuesto son predictivos, la configuración funcional es adaptativa, la migración de datos es predictiva (reconciliación y cutover), las integraciones son híbridas y la capacitación avanza por oleadas iterativas. En un proyecto de ciberseguridad SOC/SIEM, la arquitectura, licencias y compliance se ejecutan de forma predictiva, mientras los casos de uso, reglas de correlación y tableros se afinan adaptativamente. Asimismo, un producto digital puede desarrollarse en sprints cortos y luego liberarse con rollout predictivo por oleadas, ventanas de cambio, plan de [[term:rollback]] y criterios Go/No-Go.',
        'Sin embargo, el híbrido mal diseñado dispara seis errores fatales: (1) Doble burocracia (sumar todos los documentos predictivos más todas las ceremonias ágiles); (2) Roles contradictorios entre PM, [[term:product_owner]], [[term:sponsor]] y comité; (3) Dos verdades paralelas (el cronograma maestro dice una fecha y el backlog dice otra); (4) Métricas incompatibles (% de tareas frente a valor entregado sin puente); (5) Cadencias que chocan (releases mensuales frente a compras semestrales); y (6) Tailoring implícito ("somos híbridos" sin documentar qué se adaptó ni por qué).',
        'Para elegir con rigor entre predictivo, adaptativo o híbrido, evaluamos tres filtros en cascada: (1) Mirar los entregables (tangibilidad, criticidad si falla, costo del cambio tardío, necesidad de feedback del usuario, interdependencia entre sistemas, madurez tecnológica); (2) Mirar el proyecto (complejidad, tamaño y cantidad de equipos/proveedores, nivel de riesgo, fecha fija inamovible, tolerancia presupuestal a experimentar, frecuencia de involucramiento de interesados); y (3) Mirar la organización (cultura autónoma vs. jerárquica, gates obligatorios, tipo de contrato fijo vs. capacidad, madurez del equipo, evidencia regulatoria exigida y soporte de herramientas).',
      ],
      keyBullets: [
        {
          label: '4 patrones híbridos',
          detail: 'Adaptive → Predictive · Simultáneo · Predictivo dominante · Adaptativo dominante.',
        },
        {
          label: '6 errores del híbrido',
          detail: 'Doble burocracia, roles en conflicto, "dos verdades", métricas desconectadas, cadencias chocando y tailoring implícito.',
        },
        {
          label: '3 lentes de selección',
          detail: 'Características de los entregables + perfil del proyecto + realidad de la organización.',
        },
        {
          label: 'Regla de evaluación',
          detail: 'La calidad de la justificación contextual vale mucho más que la etiqueta metodológica.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Arquitectura híbrida y prevención de "dos verdades" en SaludConecta',
        body: 'SaludConecta adopta el patrón Simultáneo + Adaptive→Predictive: los contratos con proveedores cloud, la seguridad de datos clínicos y las ventanas de cutover siguen un cronograma predictivo con gates formales; mientras tanto, el portal de pacientes y la app médica se construyen en sprints quincenales. Para evitar "dos verdades" y doble burocracia, el PM y el Product Owner mantienen un único Roadmap conectado al Product Backlog, donde cada hito contractual agrupa incrementos validados.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Híbrido exige diseño explícito, o duplica el trabajo',
        standardView:
          'El enfoque híbrido combina prácticas predictivas y adaptativas según las necesidades de cada componente.',
        practicalView:
          'El peor error que veo en proyectos universitarios y corporativos es declarar "somos híbridos" para hacer Scrum en el código mientras la PMO exige llenar 15 actas en cascada cada semana. Si adoptas híbrido, define explícitamente qué artefactos eliminas, quién manda en el backlog vs. el presupuesto y cómo se sincronizan las cadencias.',
      },
      diagrams: ['lifecycle-spectrum'],
      miniExercise: {
        title: 'Taller rápido de selección de enfoque (Diapositiva 43)',
        instructions: 'Selecciona el enfoque más defendible para cada caso según sus señales de contexto.',
        choices: ['Predictivo', 'Adaptativo o Híbrido', 'Híbrido'],
        items: [
          {
            id: 'c3-sel-a',
            statement: 'A) Data center físico de contingencia con especificaciones eléctricas claras, alta regulación y fecha fija.',
            answer: 'Predictivo',
            rationale: 'Requisitos físicos estables, tecnología probada, costo altísimo de retrabajo y alta trazabilidad regulatoria.',
          },
          {
            id: 'c3-sel-b',
            statement: 'B) Asistente de IA para estudiantes con hipótesis de valor incierta, riesgo de sesgo y feedback crítico en campo.',
            answer: 'Adaptativo o Híbrido',
            rationale: 'Exige experimentos cortos y validación frecuente con usuarios, pudiendo incorporar gates éticos y de privacidad.',
          },
          {
            id: 'c3-sel-c',
            statement: 'C) Implementación de un ERP institucional que combina contrato formal, migración de datos, configuración funcional y adopción.',
            answer: 'Híbrido',
            rationale: 'Contrato y migración requieren rigor predictivo; configuración funcional y adopción por oleadas exigen ciclos iterativos.',
          },
        ],
      },
    },
    {
      id: 'u1-c03-t04',
      order: 4,
      title: 'Cadencia de Entrega y las Cinco Focus Areas de PMBOK® 8',
      badge: 'Diapositivas 45–50, 52–59',
      estimatedMinutes: 10,
      sourceSlides: [45, 46, 47, 48, 49, 50, 52, 53, 54, 55, 56, 57, 58, 59],
      summaryLead:
        'La cadencia marca el ritmo con que el proyecto convierte trabajo en feedback y valor, mientras las cinco Focus Areas articulan dinámicamente la dirección del proyecto sin convertirse en etapas rígidas.',
      explanation: [
        'La [[term:delivery_cadence]] es la frecuencia con que el proyecto entrega incrementos utilizables al cliente o usuario, definiendo tres variables: frecuencia (semanal, quincenal, mensual, trimestral), valor evaluable y velocidad de [[term:feedback]]. La cadencia de gestión (por ejemplo, reporte semanal) y la cadencia de entrega (por ejemplo, release mensual) no tienen que ser iguales. Existen cinco patrones principales: Única (un big-bang al final), Por hitos (diseño, build, aceptación), Periódica (releases mensuales regulares), On demand (cuando un cambio priorizado está listo) y Continua (despliegue SaaS/DevOps automatizado).',
        'Cadencia no es sinónimo de enfoque: un proyecto predictivo puede entregar en varias oleadas, y uno adaptativo puede agrupar sprints en un release mayor. Diseñar la cadencia exige equilibrar cuatro trade-offs: Velocidad vs. Estabilidad (más releases exigen mayor automatización), Feedback vs. Costo (entregar seguido tiene overhead de pruebas y coordinación), Riesgo vs. Tamaño de lote (lotes pequeños limitan el daño de un fallo) y Negocio vs. Tecnología (la frecuencia útil depende de cuánto cambio pueden absorber usuarios y operaciones). Si ignoras estos equilibrios surgen antipatrones graves: releases técnicos sin usuario listo, lote gigante dependiente de una sola fecha final, entregas tan frecuentes que saturan a operaciones, cadencias incompatibles entre proveedor y negocio, feedback ornamental que no cambia decisiones, o releases llenos de funciones sin [[term:outcome]].',
        'En paralelo a la cadencia operan las cinco [[term:focus_areas]] de [[term:pmbok]] 8 —evolución no secuencial de los antiguos grupos de procesos— que funcionan como lentes dinámicos de gestión: (1) [[term:initiating]] alinea propósito, valor esperado, límites iniciales e interesados antes de comprometer más recursos mediante [[term:business_case]], [[term:project_charter]] y [[term:stakeholder_register]]; (2) [[term:planning]] transforma intención en ruta de acción mediante [[term:progressive_elaboration]] y planificación por olas (rolling wave), usando roadmaps, backlog o líneas base según el enfoque; (3) [[term:executing]] coordina personas y proveedores, gestiona calidad preventiva, comunica, resuelve incidentes, captura conocimiento y protege el valor.',
        'Completan el ciclo dinámico: (4) [[term:monitoring_controlling]], que sigue la tríada Observar estado real → Analizar variaciones frente a valor, métricas o baselines → Controlar decidiendo corregir, cambiar, escalar o aceptar; y (5) [[term:closing]], que va mucho más allá de firmar un acta: acepta entregables y outcomes, transfiere operación y soporte, cierra contratos y recursos, archiva evidencia, captura lecciones aprendidas y evalúa si el proyecto logró los beneficios y el valor prometidos. Mientras en un proyecto predictivo Initiating y Planning pesan fuerte al inicio y M&C atraviesa el ciclo, en un proyecto adaptativo Planning, Executing y M&C se repiten intensamente dentro de cada iteración.',
      ],
      keyBullets: [
        {
          label: '5 patrones de cadencia',
          detail: 'Única · Por hitos · Periódica · On demand · Continua (automatizada).',
        },
        {
          label: '4 trade-offs de cadencia',
          detail: 'Velocidad/estabilidad · Feedback/costo · Riesgo/tamaño de lote · Capacidad de absorción del usuario.',
        },
        {
          label: '5 Focus Areas dinámicas',
          detail: 'Initiating · Planning (rolling wave) · Executing · Monitoring & Controlling · Closing (transferir y evaluar valor).',
        },
        {
          label: 'Comportamiento según enfoque',
          detail: 'Predictivo concentra Planning al arranque; Adaptativo ejecuta Planning–Executing–M&C en cada iteración.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Cadencia por oleadas y Focus Areas vivas en SaludConecta',
        body: 'Aunque los ingenieros de SaludConecta integran código diariamente, el PM fija una cadencia de entrega periódica mensual en tres oleadas: Mes 2 piloto en una sede, Mes 4 despliegue al 30 % de consultorios y Mes 6 cobertura total, respetando la capacidad de capacitación de enfermería. En cada ciclo mensual se reactivan las Focus Areas: Planning refina el backlog del mes (rolling wave), Executing coordina pruebas con usuarios, Monitoring & Controlling compara la tasa de citas completadas contra la meta y Closing parcial transfiere cada módulo estable a mesa de ayuda.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Que el equipo pueda desplegar cada hora no significa que el usuario deba recibir cambios cada hora',
        standardView:
          'Las prácticas modernas permiten entregas periódicas, bajo demanda o continuas según la madurez técnica.',
        practicalView:
          'Separar despliegue técnico de liberación al usuario evita saturar a las áreas operativas. En sistemas clínicos, financieros o universitarios, lanzar cambios de pantalla cada dos días genera rechazo y errores de captura; alinea tu cadencia de negocio al ritmo real de absorción y soporte.',
      },
      diagrams: [],
    },
    {
      id: 'u1-c03-t05',
      order: 5,
      title: 'Tailoring Deliberado, Suitability Filter y Evidencia de Semana 3',
      badge: 'Diapositivas 62–68',
      estimatedMinutes: 7,
      sourceSlides: [62, 63, 64, 65, 66, 67, 68],
      summaryLead:
        'La excelencia en gestión no consiste en aplicar un enfoque puro de libro, sino en seleccionar, justificar y adaptar deliberadamente ciclo, procesos y participación humana al contexto real del proyecto.',
      explanation: [
        'Ningún proyecto ocurre en el mismo entorno ni exige el mismo rigor documental. El [[term:tailoring]] existe para que la gestión sea "fit for purpose" según seis factores: contexto (industria, cultura, regulación), escala (tamaño, duración, presupuesto), criticidad (impacto de una falla), complejidad (dependencias e incertidumbre), equipo (habilidades y autonomía) y valor buscado por el negocio. Hacer tailoring NO significa "usar menos PMBOK" ni recortar controles por pereza; significa aplicar lo necesario con intención explícita y trazabilidad.',
        '¿Qué podemos adaptar? Tres dimensiones completas: (1) Ciclo de vida y enfoque de desarrollo (fases, gates y mezcla predictivo/adaptativo/híbrido); (2) Procesos y artefactos; y (3) Engagement de personas (niveles de empowerment, comunicación e integración del equipo). El proceso formal de tailoring de [[term:pmbok]] 8 sigue cuatro pasos continuos: Paso 1 Seleccionar enfoque inicial (predictivo, adaptativo o híbrido); Paso 2 Adaptar a la organización (políticas, compliance, cultura); Paso 3 Adaptar al proyecto (tamaño, criticidad, complejidad); y Paso 4 Mejora continua (inspeccionar, aprender y volver a adaptar durante la ejecución, porque el tailoring no termina en la semana 1).',
        'Para adaptar procesos con precisión se usan cinco acciones concretas: ADD (agregar más rigor donde el riesgo o la regulación lo exigen), MODIFY (ajustar entradas, salidas o técnicas existentes), REMOVE (eliminar pasos o documentos que generan costo sin valor), BLEND (combinar elementos útiles de prácticas predictivas y ágiles) y ALIGN (unificar definiciones y métricas consistentes entre equipos). El [[term:suitability_filter]] convierte señales del contexto en decisiones concretas: requisitos inciertos → más adaptativo; regulación o criticidad alta → más gates y validación; equipo experto y autónomo → más empowerment; contrato rígido con proveedor → más planificación contractual; cambio costoso → más diseño previo; feedback barato → más iteraciones.',
        'Como entregable semanal del Proyecto Integrador (Semana 3, insumo directo para PE1), ningún equipo puede limitarse a escribir "usaremos Scrum" o "será híbrido". Debe presentar seis elementos justificados: (1) Enfoque elegido, (2) Evidencia de fit con al menos 6 criterios del contexto, (3) Cadencia de entregas, (4) Manifestación de las 5 Focus Areas en su ciclo, (5) Tailoring inicial especificando qué se agrega, modifica, remueve, combina o alinea, y (6) Riesgos propios de la decisión de enfoque elegida.',
      ],
      keyBullets: [
        {
          label: '4 pasos del Tailoring',
          detail: '1) Enfoque inicial → 2) Adaptar a organización → 3) Adaptar al proyecto → 4) Mejora continua en marcha.',
        },
        {
          label: '5 acciones de proceso',
          detail: 'Add (agregar) · Modify (modificar) · Remove (remover) · Blend (combinar) · Align (alinear).',
        },
        {
          label: 'Suitability Filter',
          detail: 'Traduce señales objetivas (incertidumbre, regulación, costo de cambio, madurez) en diseño metodológico.',
        },
        {
          label: 'Entregable Semana 3',
          detail: 'Enfoque + ≥6 criterios de fit + cadencia + 5 Focus Areas + acciones de tailoring + riesgos del enfoque.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Matriz de Tailoring (Add/Modify/Remove/Blend/Align) en SaludConecta',
        body: 'Aplicando el Suitability Filter, SaludConecta justifica su tailoring inicial así: ADD (agrega un gate obligatorio de privacidad clínica y pruebas de carga antes de pasar a producción); MODIFY (simplifica el formato de solicitud de cambio para ajustes menores de UX); REMOVE (elimina informes diarios extensos en papel reemplazándolos por tablero en vivo); BLEND (combina backlog priorizado por valor en sprints con hitos contractuales de integración); y ALIGN (unifica el criterio de "terminado" entre el equipo interno y el proveedor externo).',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Justificar por qué descartas o agregas rigor demuestra madurez PMP',
        standardView:
          'The Guide §3 describe el proceso de tailoring en cuatro pasos y cinco acciones sobre procesos.',
        practicalView:
          'Cuando un auditor o patrocinador pregunta por qué no llenaron cierto documento, responder "porque somos ágiles" suena improvisado. Responder "lo removimos en nuestro tailoring porque su riesgo está cubierto por pruebas automatizadas y contrato marco, y a cambio agregamos un quality gate de seguridad" demuestra dominio profesional.',
      },
      diagrams: [],
    },
  ],
  closingCase: {
    id: 'u1-c03-case',
    title: 'Caso Real de Cierre: FBI Virtual Case File → Sentinel (2001–2012)',
    subtitle: 'Por qué abandonar US$170 millones y corregir rumbo hacia Sentinel enseña que no "gana ágil", sino el ajuste entre enfoque, contexto y gobernanza',
    sourceSlides: [2, 3, 60],
    context:
      'El FBI emprendió dos intentos consecutivos para modernizar su sistema de gestión de expedientes (DOJ OIG, 2005–2012). Entre 2001 y 2005 desarrolló Virtual Case File (VCF) gastando US$170 millones hasta abandonarlo sin un sistema usable. Entre 2005 y 2010 lanzó Sentinel bajo fases formales alcanzando US$451 millones con retrasos, sobrecostos y solo parte del alcance entregado, hasta que en 2010 el FBI asumió gestión directa con enfoque ágil y logró desplegarlo a todos los usuarios el 1 de julio de 2012.',
    whatWentWrong:
      'Virtual Case File colapsó por requisitos débiles y mal controlados, ausencia de continuidad gerencial y supervisión insuficiente que impidieron frenar a tiempo una arquitectura inviable. Sentinel inicial, aun cambiando de proyecto, repitió rigideces contractuales y fases largas que retrasaron el feedback real hasta acumular US$451M y entregas parciales. El giro de 2010 no funcionó por la etiqueta mágica "Agile", sino porque el FBI retomó la gobernanza directa, acortó los ciclos de planificación y construcción, aumentó las pruebas frecuentes y mejoró el monitoreo. La lección central de la Clase 3 es contundente: la pregunta nunca es "¿qué metodología es mejor?", sino "¿qué combinación de ciclo, enfoque, cadencia y gobernanza encaja con este contexto?".',
    sixLenses: [
      {
        code: '1',
        name: 'Enfoque y Ajuste',
        question: '¿El enfoque elegido encajaba con la incertidumbre de requisitos del FBI?',
        diagnosis:
          'VCF intentó definir y construir un sistema complejo con requisitos inestables sin validación iterativa temprana; recién en 2010 Sentinel adoptó ciclos ágiles que permitieron aprender y completar el alcance crítico.',
        linkedSectionId: 'u1-c03-t03',
      },
      {
        code: '2',
        name: 'Gobernanza y Continuidad',
        question: '¿Quién ejercía supervisión efectiva sobre proveedores y decisiones?',
        diagnosis:
          'En VCF faltó continuidad gerencial y oversight directo sobre el contratista; el punto de quiebre en Sentinel ocurrió cuando el FBI asumió la gestión directa y recuperó los derechos de decisión.',
        linkedSectionId: 'u1-c03-t00',
      },
      {
        code: '3',
        name: 'Planning (Focus Area)',
        question: '¿Cómo se planificaron requisitos y prioridades?',
        diagnosis:
          'VCF sufrió requisitos débiles y mal controlados en un horizonte largo; Sentinel post-2010 pasó a priorización continua por valor y horizontes cortos de planificación.',
        linkedSectionId: 'u1-c03-t04',
      },
      {
        code: '4',
        name: 'Executing y Cadencia',
        question: '¿Con qué frecuencia se validaron incrementos reales con agentes usuarios?',
        diagnosis:
          'La larga espera sin sistema usable destruyó la confianza en VCF; el giro a incrementos y pruebas frecuentes en Sentinel permitió entregar valor utilizable en julio de 2012.',
        linkedSectionId: 'u1-c03-t02',
      },
      {
        code: '5',
        name: 'Monitoring & Controlling',
        question: '¿Cómo se atendieron las señales tempranas de desvío y riesgo?',
        diagnosis:
          'En VCF las alertas de problemas quedaron sin resolución eficaz hasta perder US$170M; en Sentinel se reforzó el monitoreo, aunque persistieron retrasos y riesgos que exigieron gestión activa.',
        linkedSectionId: 'u1-c03-t04',
      },
      {
        code: '6',
        name: 'Tailoring Deliberado',
        question: '¿Se adaptaron procesos y rigor a la criticidad de seguridad del FBI?',
        diagnosis:
          'En un entorno federal altamente regulado, el éxito de Sentinel requirió combinar agilidad en el desarrollo con controles de seguridad, cumplimiento y gobernanza pública mediante tailoring.',
        linkedSectionId: 'u1-c03-t05',
      },
    ],
    takeaways: [
      'Ciclo de vida (fases), enfoque de desarrollo, cadencia de entrega y focus areas son piezas distintas que deben diseñarse en conjunto.',
      'Predictivo maximiza previsibilidad cuando requisitos y tecnología son estables; adaptativo maximiza aprendizaje ante incertidumbre.',
      'Híbrido no es improvisar: asigna el enfoque adecuado a cada componente evitando doble burocracia y "dos verdades".',
      'La cadencia equilibra velocidad, estabilidad, costo de pruebas, tamaño de lote y capacidad de absorción operativa.',
      'Las 5 Focus Areas (Initiating, Planning, Executing, M&C, Closing) interactúan dinámicamente y no equivalen a fases.',
      'Tailoring en 4 pasos y 5 acciones (Add, Modify, Remove, Blend, Align) convierte el contexto en una decisión justificable.',
    ],
    linkedSectionIds: ['u1-c03-t00', 'u1-c03-t01', 'u1-c03-t02', 'u1-c03-t03', 'u1-c03-t04', 'u1-c03-t05'],
  },
  bridgeOut:
    'Con las Clases 1, 2 y 3 completas cerramos el Tramo 1 (Valor, Principios, Gobernanza, Ciclos, Enfoques y Tailoring). Ya estás listo para enfrentar el Simulador Tramo 1 y luego avanzar en la Clase 4 hacia Gobernanza Formal, Business Case, Project Charter y Gestión de Interesados para cerrar el PE1.',
  mediaCards: [
    {
      id: 'media-c3-1',
      title: 'Mapa comparativo: Predictivo vs. Adaptativo vs. Híbrido y sus Antipatrones',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Resumen ejecutivo para elegir enfoque con evidencia de entregable, proyecto y organización sin caer en errores clásicos.',
      keyPoints: [
        'Predictivo: ideal con alcance contratable y cambio caro; antipatrón = congelar requisitos inciertos.',
        'Adaptativo: ideal para aprender con usuarios; antipatrón = olvidar visión, DoD y medición de outcomes.',
        'Híbrido: combina ambos por componente; antipatrón = doble burocracia y "dos verdades" entre cronograma y backlog.',
      ],
    },
    {
      id: 'media-c3-2',
      title: 'Chuleta de Tailoring: 4 Pasos y 5 Acciones sobre Procesos (PMBOK® 8 Guide §3)',
      durationLabel: 'Lectura 1 min · Offline',
      summary:
        'Fórmula rápida para justificar cualquier adaptación metodológica en exámenes o en tu entregable PE1.',
      keyPoints: [
        '4 Pasos: 1) Enfoque inicial → 2) Adaptar a organización → 3) Adaptar al proyecto → 4) Mejora continua.',
        '5 Acciones: Add (rigor por riesgo) · Modify (ajustar inputs/outputs) · Remove (quitar desperdicio) · Blend (integrar) · Align (consistencia).',
      ],
    },
  ],
  excludedSlides: [
    { slide: 1, reason: 'cover', note: 'Portada de la Clase 3: Ciclos de vida, enfoques, cadencia, focus areas y tailoring.' },
    { slide: 7, reason: 'divider', note: 'Separador visual de sección 1: Ciclos de vida del proyecto.' },
    { slide: 14, reason: 'divider', note: 'Separador visual de sección 2: Enfoques de desarrollo.' },
    { slide: 44, reason: 'divider', note: 'Separador visual de sección 3: Cadencia de entrega.' },
    { slide: 51, reason: 'divider', note: 'Separador visual de sección 4: Cinco áreas de enfoque.' },
    { slide: 61, reason: 'divider', note: 'Separador visual de sección 5: Tailoring.' },
  ],
};

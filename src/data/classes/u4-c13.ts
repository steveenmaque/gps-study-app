import type { ClassContent } from '@/types/curriculum';

export const classU4C13: ClassContent = {
  id: 'u4-c13',
  week: 13,
  unitId: 'U4',
  title: 'Clase 13 · Gestión Adaptativa, Kanban, DORA y Gobernanza Híbrida',
  subtitle:
    'Del enfoque al sistema de entrega: backlog, priorización por valor (WSJF), release e iteration planning, Kanban y Ley de Little, métricas de flujo, DoD, CI/CD y tailoring continuo.',
  sourcePdf: 'clase13.pdf',
  totalSlides: 84,
  learningOutcomes: [
    'Seleccionar y justificar un patrón predictivo, adaptativo o híbrido (H1–H3) según incertidumbre, feedback y regulación.',
    'Estructurar un Product Backlog accionable diferenciando claramente Acceptance Criteria de Definition of Done (DoD).',
    'Priorizar trabajo por valor utilizando MoSCoW, matriz Valor × Esfuerzo, Cost of Delay y WSJF sin caer en matemática teatral.',
    'Gestionar flujo de extremo a extremo con Kanban, sistemas pull, límites WIP, Ley de Little y Diagramas de Flujo Acumulativo.',
    'Integrar métricas ágiles, DORA, CI/CD, entrega progresiva y tailoring continuo basado en evidencia.',
  ],
  bridgeIn:
    'En la Clase 12 cerramos el expediente PE3 dominando el [[term:ccb]], la validación [[term:uat]], la replanificación híbrida y la entrega progresiva para reducir el [[term:blast_radius]]. Al iniciar la Unidad 4 en la Clase 13, diseñamos el sistema completo de entrega adaptativa e híbrida para que el equipo aprenda más rápido de lo que cambia el entorno sin sacrificar calidad ni gobernanza.',
  sections: [
    {
      id: 'u4-c13-t00',
      order: 0,
      title: 'Inicio: ¿Qué Significa "Ser Ágil" y Dónde Encaja en PMBOK® 8?',
      badge: 'Diapositivas 4–6',
      estimatedMinutes: 5,
      sourceSlides: [4, 5, 6],
      summaryLead:
        'Un equipo no es adaptativo por repetir ceremonias de Scrum o pegar tarjetas en un tablero; lo es cuando ajusta su sistema de trabajo según evidencia, contexto y valor.',
      explanation: [
        'El debate de apertura reúne seis miradas complementarias: el Project Manager recuerda que la agilidad no elimina compromisos ni trazabilidad; el Product Owner enfatiza ordenar el backlog por impacto y no por volumen; el Agile Coach ubica la adaptación en ciclos cortos de [[term:feedback]]; el Arquitecto/[[term:devsecops]] advierte que la arquitectura y la observabilidad condicionan la cadencia; Risk/Compliance señala que en sectores regulados conviene un modelo [[term:hybrid]] (controles fijos + entrega iterativa); y UX recuerda que sin feedback temprano de usuarios, "iterar" solo significa repetir supuestos.',
        'El consenso resume la postura del curso: un equipo no es adaptativo por usar Scrum o [[term:kanban]], sino cuando ajusta su forma de trabajo con base en evidencia, contexto y [[term:value]]. En esa línea, la Semana 13 exige construir el modelo adaptativo o híbrido del proyecto integrador junto con la justificación de su [[term:tailoring]] continuo.',
        '[[term:pmbok]] 8 no impone un marco ágil específico; en su lugar aporta seis anclajes estructurales (Secciones 3–5): ciclos de vida ([[term:predictive]], [[term:adaptive]], [[term:hybrid]]), [[term:delivery_cadence]] (única, múltiple, periódica o continua), alcance iterativo ([[term:product_backlog]], historias, criterios de aceptación y [[term:dod]]), proceso de tailoring en cuatro pasos, herramientas visuales/de refinamiento y enfoque prioritario en valor y feedback.',
      ],
      keyBullets: [
        {
          label: 'Agilidad real ≠ Ceremonias',
          detail: 'Adaptar forma de trabajo según evidencia y valor, no imitar rituales mecánicamente.',
        },
        {
          label: 'PMBOK® 8 agnóstico',
          detail: 'Provee criterios para seleccionar, combinar y adaptar prácticas Scrum, Kanban o DevOps.',
        },
        {
          label: 'Evidencia Semana 13',
          detail: 'Modelo adaptativo/híbrido justificado + registro de tailoring continuo.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Por qué SaludConecta adopta agilidad con controles regulatorios',
        body: 'El equipo de SaludConecta no adopta Scrum "porque está de moda". Necesita iterar rápido en la usabilidad de videoconsultas para médicos y pacientes, pero manteniendo controles fijos de privacidad clínica, cifrado e interoperabilidad con seguros. Así nace un diseño híbrido gobernado por evidencia.',
      },
      diagrams: [],
    },
    {
      id: 'u4-c13-t01',
      order: 1,
      title: 'Tema 1: Del Enfoque al Sistema de Entrega, Cadencia y Multinivel',
      badge: 'Diapositivas 8–15',
      estimatedMinutes: 8,
      sourceSlides: [8, 9, 10, 11, 12, 13, 14, 15],
      summaryLead:
        'Adaptativo no significa "sin plan" ni Híbrido significa "mitad Scrum, mitad cascada": la arquitectura de entrega responde a incertidumbre, feedback y restricciones.',
      explanation: [
        'Los enfoques forman un espectro continuo: Predictivo (alta previsibilidad, requisitos estables, compliance estricto), Híbrido (combinación intencional de líneas base selectivas con backlog iterativo y compuertas) y Adaptativo (alta incertidumbre, descubrimiento continuo y entregas incrementales). Un enfoque adaptativo tiene buen "fit" cuando los requisitos emergen, el feedback es frecuente, la entrega puede fraccionarse, la tecnología evoluciona y el equipo es pequeño y empoderado; en cambio, resulta contraproducente si las interfaces son rígidas, el acceso a usuarios es escaso o la regulación exige compuertas formales.',
        '[[term:pmbok]] 8 reconoce tres patrones formales de hibridación: H1 Predictivo dominante (elementos adaptativos reducen puntos de fricción), H2 Contribución equilibrada y H3 Adaptativo dominante (elementos predictivos puntuales protegen restricciones). De hecho, el OECD Digital Government Outlook 2026 advierte que el sector público digital fracasa cuando mantiene presupuestos rígidos "upfront" y sugiere modelos híbridos con entregas por etapas y revisión continua de riesgos.',
        'Para diseñar la [[term:delivery_cadence]] (Single, Multiple, Periodic o Continuous) evitamos confundir tres conceptos: Iteración (timebox para producir un incremento usable y aprender), Release (paquete de valor puesto a disposición del usuario tras una o varias iteraciones) y Deployment (movimiento técnico de código a un entorno, que puede quedar oculto sin ser release). Todo esto se articula en cinco horizontes de planificación rolling wave: Visión → Roadmap → [[term:release_plan]] → Plan de Iteración → Flujo Diario.',
      ],
      keyBullets: [
        {
          label: 'Patrones H1 · H2 · H3',
          detail: 'Desde predictivo con toques ágiles hasta adaptativo con compuertas regulatorias fijas.',
        },
        {
          label: 'Iteración ≠ Release ≠ Deploy',
          detail: 'Iteración construye e inspecciona; Release entrega valor al usuario; Deploy mueve código técnico.',
        },
        {
          label: 'Rolling Wave (5 niveles)',
          detail: 'El detalle crece al acortarse el horizonte: Visión, Roadmap, Release, Iteración y Flujo diario.',
        },
        {
          label: 'OECD 2026',
          detail: 'Proyectos digitales públicos requieren entrega iterativa por etapas sin perder control de inversión.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Patrón híbrido H3 y cadencia de SaludConecta',
        body: 'SaludConecta opera bajo patrón H3 (adaptativo dominante con controles predictivos para hitos de auditoría sanitaria y presupuesto anual). Trabaja con iteraciones periódicas de 2 semanas, realiza deployments continuos detrás de feature flags hacia preproducción y ejecuta un Release mensual validado para médicos y pacientes.',
      },
      diagrams: [],
    },
    {
      id: 'u4-c13-t02',
      order: 2,
      title: 'Tema 2: Backlog, Historias de Usuario y Acceptance Criteria vs. DoD',
      badge: 'Diapositivas 17–24',
      estimatedMinutes: 8,
      sourceSlides: [17, 18, 19, 20, 21, 22, 23, 24],
      summaryLead:
        'El Product Backlog no es un depósito infinito de tickets, sino un mecanismo vivo de decisión sobre qué valor construir después.',
      explanation: [
        'La arquitectura típica del trabajo adaptativo desciende desde Visión → Épicas → Funcionalidades → [[term:user_story]] → Tareas técnicas. Es clave distinguir el [[term:product_backlog]] (lista completa, única y priorizada del producto que evoluciona continuamente por valor, riesgo y dependencias) del Iteration/Sprint Backlog (subconjunto comprometido para el ciclo actual según capacidad y meta). Un backlog saludable recorre seis etapas continuas: Capturar → Refinar (elaboración progresiva) → Ordenar → Seleccionar → Entregar con calidad → Aprender.',
        'Una [[term:user_story]] ("Como [usuario] quiero [capacidad] para [beneficio]") sigue el modelo de las 3C: Card (recordatorio breve), Conversation (diálogo sobre contexto y trade-offs) y Confirmation (criterios observables). Para que un ítem sea accionable requiere valor claro, claridad del problema, criterios verificables, tamaño manejable dentro de la cadencia, dependencias visibles y riesgos explícitos.',
        'Uno de los errores más frecuentes en examen y práctica es confundir [[term:acceptance_criteria]] con [[term:dod]]: los Criterios de Aceptación son específicos de cada historia ("¿esta función hace lo acordado en Given-When-Then?"), mientras que la Definition of Done es el contrato común de calidad aplicable a todo incremento para considerarlo liberable (pruebas automatizadas, análisis SAST/SCA sin críticos, code review, telemetría, feature flag/rollback, documentación y despliegue reproducible). Si el backlog se vuelve infinito, todo es "urgente", las historias son enormes o la DoD es débil, la agilidad colapsa.',
      ],
      keyBullets: [
        {
          label: 'Product vs. Sprint Backlog',
          detail: 'El primero ordena todo el horizonte del producto; el segundo compromete un ciclo según capacidad.',
        },
        {
          label: '3C de User Story',
          detail: 'Card (tarjeta breve) + Conversation (alineamiento) + Confirmation (criterios observables).',
        },
        {
          label: 'Acceptance Criteria ≠ DoD',
          detail: 'Criterios verifican la funcionalidad particular; DoD garantiza la calidad transversal de entrega.',
        },
        {
          label: '6 antipatrones de backlog',
          detail: 'Backlog infinito, prioridad política, historias gigantes, refinamiento tardío, deuda oculta y DoD débil.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Diferenciando criterios y DoD en la historia de receta digital',
        body: 'Historia: "Como médico quiero emitir receta con firma digital para evitar papel". Acceptance Criteria (específico): dado un médico autenticado, cuando firma la receta, el PDF incluye QR verificable y llega al paciente en ≤ 5 s. DoD (global en SaludConecta): pruebas de integración en verde, escaneo SAST limpio, code review aprobado, logs de auditoría y rollback probado.',
      },
      diagrams: [],
      miniExercise: {
        title: 'Backlog saludable, Criterios de Aceptación y DoD (Diapositivas 18–24)',
        instructions: 'Identifica a qué concepto o antipatrón corresponde cada situación del proyecto.',
        choices: ['Criterio de Aceptación específico', 'Definition of Done transversal', 'Antipatrón de backlog'],
        items: [
          {
            id: 'c13-ex1-1',
            statement: 'Todo incremento debe superar pruebas automatizadas, análisis SAST sin hallazgos críticos, code review y contar con telemetría antes de pasar a Done.',
            answer: 'Definition of Done transversal',
            rationale: 'La DoD es el checklist común de calidad exigido a todos los entregables para ser liberables.',
          },
          {
            id: 'c13-ex1-2',
            statement: 'Dado un estudiante matriculado, cuando consulta su horario en el portal, entonces visualiza curso, aula y docente actualizados.',
            answer: 'Criterio de Aceptación específico',
            rationale: 'Describe el comportamiento esperado de una historia concreta en formato observable.',
          },
          {
            id: 'c13-ex1-3',
            statement: 'El backlog acumula 420 pedidos antiguos sin depurar y todas las gerencias marcan sus ítems como prioridad urgente.',
            answer: 'Antipatrón de backlog',
            rationale: 'Combina backlog infinito y prioridad política, anulando la toma de decisiones reales.',
          },
        ],
      },
    },
    {
      id: 'u4-c13-t03',
      order: 3,
      title: 'Tema 3: Priorización por Valor, Cost of Delay y WSJF',
      badge: 'Diapositivas 26–30',
      estimatedMinutes: 7,
      sourceSlides: [26, 27, 28, 29, 30],
      summaryLead:
        'Como la capacidad siempre es finita, priorizar no es decir a todo que sí con fechas distintas: es decidir conscientemente qué NO hacer ahora.',
      explanation: [
        'En [[term:pmbok]] 8 el valor abarca seis dimensiones más allá del ingreso económico: experiencia del usuario, resultado de negocio, reducción de riesgo, aprendizaje de hipótesis, cumplimiento regulatorio (compliance) y sostenibilidad operativa. Elegimos la técnica de priorización más simple que resuelva el dilema: [[term:moscow]] (Must, Should, Could, Won’t), matriz Valor × Esfuerzo, relación Valor / Riesgo, Cost of Delay, [[term:wsjf]] y ranking explícito 1..N que obliga a deshacer empates.',
        'La matriz Valor × Esfuerzo divide el trabajo en cuatro cuadrantes claros: Alto Valor / Bajo Esfuerzo (prioridad natural o quick wins), Alto Valor / Alto Esfuerzo (dividir y secuenciar para validar hipótesis pronto), Bajo Valor / Bajo Esfuerzo (solo si habilitan resultados mayores) y Bajo Valor / Alto Esfuerzo (eliminar o cuestionar de raíz).',
        'Cuando el tiempo importa y comparamos ítems heterogéneos usamos [[term:wsjf]] (Weighted Shortest Job First): WSJF = Cost of Delay / Job Size, donde Cost of Delay suma valor de negocio + criticidad temporal + reducción de riesgo/oportunidad. Sin embargo, la clase advierte no convertir WSJF en "matemática teatral": los puntajes existen para provocar buenas conversaciones de negocio, nunca para justificar decisiones sin criterio.',
      ],
      keyBullets: [
        {
          label: '6 dimensiones de valor',
          detail: 'Usuario, negocio, reducción de riesgo, aprendizaje, compliance y sostenibilidad.',
        },
        {
          label: 'Matriz Valor × Esfuerzo',
          detail: 'Priorizar quick wins, dividir grandes apuestas de alto valor y descartar bajo valor + alto esfuerzo.',
        },
        {
          label: 'Fórmula WSJF',
          detail: 'Cost of Delay (valor + urgencia temporal + riesgo) dividido entre Job Size (tamaño relativo).',
        },
        {
          label: 'Sin matemática teatral',
          detail: 'Los números ordenan el debate; el Product Owner decide considerando dependencias y compliance.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Ordenando el backlog de SaludConecta con Valor/Esfuerzo y MoSCoW',
        body: 'Entre cinco funcionalidades candidatas —Pago en línea (Valor 9, Esfuerzo 6, Must), Autenticación MFA (Valor 8, Esfuerzo 5, Must), Dashboard BI (Valor 7, Esfuerzo 4, Should), Chatbot IA (Valor 6, Esfuerzo 8, Could) y Dark Mode (Valor 3, Esfuerzo 2, Could)— el equipo prioriza primero MFA y Pago en línea por criticidad y ratio valor/esfuerzo, sigue con Dashboard BI como quick win analítico y difiere Chatbot IA y Dark Mode.',
      },
      diagrams: [],
      miniExercise: {
        title: 'Práctica 1 · Priorizando por valor y WSJF (Diapositivas 27–30)',
        instructions: 'Elige la decisión de priorización más coherente con las técnicas de clase.',
        choices: ['Dashboard BI (ratio 1.75) y MFA (Must regulatorio)', 'Chatbot IA (Valor 6 / Esfuerzo 8)', 'Eliminar o cuestionar'],
        items: [
          {
            id: 'c13-ex2-1',
            statement: 'En la tabla de la diapositiva 30, ¿qué ítem del cuadrante Should destaca como quick win de alto ratio valor/esfuerzo frente al Chatbot IA?',
            answer: 'Dashboard BI (ratio 1.75) y MFA (Must regulatorio)',
            rationale: 'Dashboard BI logra 7/4 = 1.75 y MFA es Must habilitador de seguridad (8/5 = 1.60), superando ampliamente al Chatbot IA (6/8 = 0.75).',
          },
          {
            id: 'c13-ex2-2',
            statement: 'En la matriz Valor × Esfuerzo, ¿qué acción recomienda la diapositiva 28 para iniciativas de Bajo Valor y Alto Esfuerzo?',
            answer: 'Eliminar o cuestionar',
            rationale: 'Consumir alta capacidad en algo de bajo impacto destruye el retorno del equipo; debe descartarse.',
          },
        ],
      },
    },
    {
      id: 'u4-c13-t04',
      order: 4,
      title: 'Tema 4: Release Planning, Iteration Planning y Capacity vs. Velocity',
      badge: 'Diapositivas 32–36',
      estimatedMinutes: 6,
      sourceSlides: [32, 33, 34, 35, 36],
      summaryLead:
        'Planificar adaptativamente no es planificar menos: es planificar en horizontes distintos y proyectar fechas honestas basadas en capacidad real y percentiles.',
      explanation: [
        'Un [[term:release_plan]] proyecta expectativas de fechas, funcionalidades y outcomes a través de múltiples iteraciones (por ejemplo: R1 Fundaciones en iteraciones 1–2; R2 Matrícula en 3–4; R3 Autoservicio en 5–6; R4 IA en 7–8). Para construirlo se necesitan seis entradas mínimas: visión/outcome objetivo, backlog ordenado y suficientemente refinado, capacidad real, dependencias técnicas/externas, riesgos y cadencia definida.',
        'Al descender a Iteration Planning recorremos cinco pasos: fijar el objetivo del ciclo (qué outcome perseguimos), seleccionar ítems según prioridad y capacidad, clarificar criterios de aceptación y dependencias, trazar cómo abordar el trabajo y explicitar riesgos o contingencias. No prometemos exactitud absoluta; creamos una apuesta transparente y viable.',
        'Es crucial separar Capacity de [[term:velocity]]: Capacity es la disponibilidad real del equipo en ESTE ciclo (cambia por vacaciones, soporte, formación o incidencias), mientras que Velocity es la tasa histórica de trabajo aceptado por iteración. La velocidad sirve únicamente para pronosticar al mismo equipo —JAMÁS para comparar equipos entre sí— y cuando contamos con datos históricos, un pronóstico en rango probabilístico (P50 / P75 / P85) resulta mucho más honesto que una fecha mágica.',
      ],
      keyBullets: [
        {
          label: 'Release Plan multi-ciclo',
          detail: 'Agrupa iteraciones orientadas a un outcome liberable y verificable por usuarios.',
        },
        {
          label: 'Capacity ≠ Velocity',
          detail: 'Capacity mide disponibilidad real actual; Velocity mide tendencia histórica del mismo equipo.',
        },
        {
          label: 'Prohibido comparar Velocity',
          detail: 'Cada equipo calibra su escala de story points; compararlos destruye la transparencia.',
        },
        {
          label: 'Forecast P50 / P75 / P85',
          detail: 'Comunica rangos realistas basados en el desempeño observado del flujo.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Ajustando la capacidad real de SaludConecta antes del feriado',
        body: 'El equipo de SaludConecta promedia una Velocity histórica de 34 puntos por sprint de 2 semanas. Sin embargo, para la iteración 5 un desarrollador tiene vacaciones y otro cubre guardia de soporte de producción: la Capacity real cae un 25 %. En lugar de comprometer 34 puntos y fracasar, comprometen 25 puntos alineados al Release 2.',
      },
      diagrams: [],
    },
    {
      id: 'u4-c13-t05',
      order: 5,
      title: 'Tema 5: Kanban, Pull System, Límites WIP, Ley de Little y CFD',
      badge: 'Diapositivas 38–44',
      estimatedMinutes: 9,
      sourceSlides: [38, 39, 40, 41, 42, 43, 44],
      summaryLead:
        'Kanban no es "pegar post-its en columnas": es operar un sistema de arrastre (pull) con límites WIP para atacar cuellos de botella y acelerar el flujo.',
      explanation: [
        'Un tablero [[term:kanban]] visualiza el flujo de valor (por ejemplo, Ready → In Progress [WIP ≤ 2] → Review [WIP ≤ 3] → Test [WIP ≤ 2] → Done), pero su motor real es ser un [[term:pull_system]]: cada etapa solo "tira" nuevo trabajo cuando tiene capacidad disponible bajo su límite [[term:wip]]. Mientras un sistema Push maximiza la ocupación local llenando colas, un sistema Pull maximiza el flujo global reduciendo esperas.',
        'Limitar el WIP transforma la dinámica del equipo: WIP demasiado alto dispara multitarea, pérdida de contexto y feedback lento; WIP limitado fuerza la colaboración (cuando no puedes iniciar un ticket nuevo, ayudas a destrabar el cuello de botella); WIP demasiado bajo puede subutilizar capacidad si hay mucha variabilidad. Matemáticamente, la [[term:littles_law]] explica por qué bajar WIP reduce tiempos de espera: WIP ≈ Throughput × Cycle Time. Si tienes 12 ítems en curso y completas 3 ítems por semana, tu Cycle Time promedio ronda las 4 semanas.',
        'En un flujo extremo a extremo, el cuello de botella manda el ritmo del sistema entero: si Review acumula 8 ítems esperando mientras Build tiene 3, acelerar la programación solo agranda la pila en Review sin entregar más valor. Para diagnosticarlo visualmente usamos el [[term:cfd]] (Cumulative Flow Diagram): cuando una banda intermedia se ensancha verticalmente, revela acumulación exacta de trabajo en esa etapa y ordena la intervención inmediata.',
      ],
      keyBullets: [
        {
          label: 'Push vs. Pull',
          detail: 'Push llena de trabajo para que nadie "esté libre"; Pull prioriza terminar lo ya empezado.',
        },
        {
          label: 'Ley de Little',
          detail: 'Cycle Time ≈ WIP / Throughput. Reducir WIP acorta directamente el tiempo de entrega.',
        },
        {
          label: 'Cuello de botella manda',
          detail: 'Optimizar etapas previas al cuello de botella solo acumula inventario bloqueado.',
        },
        {
          label: 'Lectura del CFD',
          detail: 'Banda ensanchada = acumulación de cola; pendiente de Done = throughput real.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Destrabando Review y Test en SaludConecta con límites WIP',
        body: 'En SaludConecta, el tablero muestra 15 historias en curso y 9 acumuladas esperando Code Review y QA, elevando el Cycle Time a 5 semanas. Al aplicar límites WIP (In Progress ≤ 4, Review ≤ 3, Test ≤ 3), los desarrolladores dejan de abrir historias nuevas y ayudan en revisiones y automatización de pruebas: en dos semanas el WIP baja a 8 y el throughput sube.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Un tablero Kanban sin límites WIP es decoración',
        standardView:
          'PMBOK® 8 incluye tableros Kanban y controles visuales para gestionar trabajo en flujo.',
        practicalView:
          'Muchos equipos dicen "usamos Kanban" porque tienen columnas To Do / Doing / Done en Jira con 28 tarjetas en Doing. Sin límites WIP explícitos y sin la regla de ayudar al cuello de botella cuando la columna está llena, eso no es Kanban: es caos visualizado.',
      },
      diagrams: ['kanban-dora-flow'],
    },
    {
      id: 'u4-c13-t06',
      order: 6,
      title: 'Tema 6: Métricas Ágiles, Goodhart y DORA 2025',
      badge: 'Diapositivas 46–51',
      estimatedMinutes: 7,
      sourceSlides: [46, 47, 48, 49, 50, 51],
      summaryLead:
        'Medir sirve para decidir mejor, nunca para vigilar personas; cuando una métrica se vuelve objetivo de premio o castigo, el equipo aprende a manipularla.',
      explanation: [
        'Un tablero ágil equilibrado combina seis familias de métricas: Flujo (WIP, [[term:throughput]], [[term:cycle_time]], [[term:lead_time]]), Predictibilidad (SLE y percentiles P50/P85), Progreso (burnup, burndown, CFD), Calidad (defectos escapados, retrabajo), Entrega ([[term:dora_metrics]]) y Valor (adopción, conversión, satisfacción y outcome). Es esencial distinguir Lead Time (desde que se solicita la necesidad hasta que el usuario la recibe y usa) frente a Cycle Time (desde que el equipo inicia el trabajo activo hasta que queda terminado).',
        'Asimismo, Throughput (ítems completados por unidad de tiempo) ofrece la gran ventaja de ser observable y no depender de estimaciones subjetivas en story points como Velocity. Para visualizar avance frente a cambios de alcance preferimos gráficos Burnup (muestra línea de trabajo realizado frente a línea de alcance total, revelando si el alcance creció) junto al Burndown clásico.',
        'La diapositiva 50 alerta contra seis métricas peligrosas cuando se convierten en metas rígidas: Velocity usada como KPI (inflar puntos sin entregar valor), Utilización al 100 % (dispara colas), Líneas de código, Tickets cerrados por volumen, Conteo de defectos sin severidad y "On time" logrado recortando calidad. Como concluye DORA 2025 (90 % de adopción de IA y >80 % percibe más productividad), la IA amplifica el sistema existente: no midas "cuánto código generó la IA", mide flujo, estabilidad, calidad y outcomes reales.',
      ],
      keyBullets: [
        {
          label: 'Lead Time vs. Cycle Time',
          detail: 'Lead Time mide la espera completa desde la solicitud; Cycle Time mide la ejecución activa.',
        },
        {
          label: 'Throughput > Velocity para flujo',
          detail: 'Throughput cuenta ítems reales terminados sin depender de calibraciones de story points.',
        },
        {
          label: 'Ventaja del Burnup',
          detail: 'Separa el progreso real del equipo de las ampliaciones de alcance del negocio.',
        },
        {
          label: 'No medir código generado con IA',
          detail: 'DORA 2025 exige medir flujo, estabilidad, rework y adopción de usuarios.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Diagnóstico por métricas en SaludConecta (Práctica 5)',
        body: 'El tablero mensual de SaludConecta presume que Velocity subió a 38 puntos, pero WIP escaló a 24, P85 Cycle Time subió a 18 días, los defectos escapados llegaron al 12 % y la adopción de la nueva función cayó al 9 %. El PM demuestra que Velocity es un espejismo: lo urgente es limitar WIP, reforzar la DoD para frenar escapes y validar por qué los médicos no adoptan la funcionalidad.',
      },
      diagrams: [],
    },
    {
      id: 'u4-c13-t07',
      order: 7,
      title: 'Tema 7: DoD Fuerte, CI/CD, DevSecOps y Gobernanza Híbrida',
      badge: 'Diapositivas 53–57',
      estimatedMinutes: 7,
      sourceSlides: [53, 54, 55, 56, 57],
      summaryLead:
        'La velocidad sostenible no nace de trabajar más horas: nace de lotes pequeños, controles automatizados en el pipeline y una gobernanza híbrida que separa lo fijo de lo adaptable.',
      explanation: [
        'Una [[term:dod]] sólida funciona como contrato interno de calidad en seis capas: código (review y estándares), pruebas (unitarias, integración, end-to-end), seguridad (SAST, SCA, gestión de secretos), operación (logs, métricas, alertas), despliegue (reproducible y con rollback) y documentación (release notes y runbook). Una DoD débil acumula deuda invisible; una DoD fuerte habilita entregas frecuentes sin sobresaltos.',
        'Esa calidad incorporada se automatiza mediante [[term:cicd]]: Continuous Integration (integrar y probar cambios pequeños frecuentemente), Continuous Delivery (mantener incrementos validados listos para producción en todo momento) y Continuous Deployment (liberar automáticamente si superan todas las compuertas). Al unirlo con entrega progresiva (Feature Flags, Canary, Blue-Green, A/B Testing) y [[term:devsecops]] (seguridad integrada desde Plan y Code hasta Observe, no como aduana tardía al final), el riesgo técnico baja drásticamente.',
        'Sobre esa base técnica se asienta la Gobernanza Híbrida (diapositiva 57): definimos explícitamente un núcleo Fijo y no negociable (regulación, arquitectura crítica, seguridad mínima, límites presupuestales y gates regulatorios) y un espacio Adaptable (backlog, orden de funcionalidades, diseño UX, experimentos y cadencia interna), conectando ambos mediante ciclos cortos, evidencia frecuente y escalamiento por tolerancias.',
      ],
      keyBullets: [
        {
          label: 'DoD en 6 dimensiones',
          detail: 'Código, pruebas, seguridad, observabilidad operativa, deploy/rollback y documentación.',
        },
        {
          label: 'CI vs. CD vs. Deployment',
          detail: 'Integración frecuente → listo para liberar → liberación automática tras superar compuertas.',
        },
        {
          label: 'DevSecOps continuo',
          detail: 'Seguridad como capacidad diaria dentro del pipeline, no como bloqueo burocrático final.',
        },
        {
          label: 'Gobernanza híbrida',
          detail: 'Núcleo fijo de presupuesto/regulación/seguridad + autonomía adaptativa sobre el backlog.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Arquitectura de gobernanza híbrida en SaludConecta',
        body: 'En SaludConecta los controles fijos son presupuesto anual aprobado, cifrado de datos clínicos, cumplimiento de privacidad y gates de arquitectura/seguridad. Dentro de esas barandas, el equipo opera en sprints de 2 semanas con CI/CD, escaneo SAST automático y libertad para ajustar pantallas UX según feedback semanal de enfermeras y médicos.',
      },
      diagrams: ['hybrid-governance'],
    },
    {
      id: 'u4-c13-t08',
      order: 8,
      title: 'Tema 8: Tailoring Continuo, IA Generativa y Caso Universitario',
      badge: 'Diapositivas 59–69',
      estimatedMinutes: 8,
      sourceSlides: [59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69],
      summaryLead:
        'El tailoring no ocurre una sola vez en la semana 1: es un ciclo vivo de diagnóstico por señales, experimentos en retrospectiva y registro de decisiones.',
      explanation: [
        '[[term:pmbok]] 8 estructura el [[term:tailoring]] (§3.4) en cuatro pasos continuos: (1) Seleccionar enfoque inicial, (2) Adaptar a la organización, (3) Adaptar al proyecto y (4) Mejora continua. Sabemos que nuestro enfoque necesita adaptación cuando aparecen seis señales claras: sube el Cycle Time, escapan defectos a producción, el backlog envejece sin feedback, los interesados esperan demasiado, crece el WIP o fallan los lanzamientos.',
        'Para responder con rigor aplicamos la Retrospectiva (Keep / Stop / Continue) convirtiendo ideas en experimentos medibles dentro de un Tailoring Decision Log: por ejemplo, si sube el Cycle Time → probar reducir WIP de Test de 4 a 2 → hipótesis: menos cola → métrica: P85 Cycle Time en 2 semanas. Si la IA generativa acelera el refinamiento o pruebas, el equipo mantiene control humano explícito para contener alucinaciones, deuda de revisión y sobreproducción de código.',
        'Las diapositivas 64–69 muestran cómo transformar un plan predictivo rígido (12 meses, requisitos cerrados al inicio, UAT al mes 10 y Go-live único) en una arquitectura híbrida realista (Caso Plataforma Universitaria con IA): se preservan gates de presupuesto, ciberseguridad y fecha regulatoria de matrícula, mientras se introduce backlog por valor, iteraciones de 2 semanas, releases mensuales, demos frecuentes, tablero Kanban para soporte y una DoD verificable para datos personales y cloud.',
      ],
      keyBullets: [
        {
          label: '4 pasos de Tailoring',
          detail: 'Seleccionar enfoque → adaptar a organización → adaptar a proyecto → mejora continua.',
        },
        {
          label: 'Tailoring Decision Log',
          detail: 'Conecta señal observada + cambio propuesto + hipótesis + métrica + fecha de revisión.',
        },
        {
          label: 'IA en trabajo adaptativo',
          detail: 'Útil para pruebas, resúmenes y criterios; exige DoD fuerte y revisión humana contra deuda.',
        },
        {
          label: 'Rediseño híbrido práctico',
          detail: 'Mantener gates regulatorios y reemplazar UAT al mes 10 por demos y releases tempranos.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Tailoring Decision Log vivo en SaludConecta',
        body: 'Tras notar que el P85 Cycle Time subió de 8 a 14 días y aumentaron los defectos de integración, el equipo registra dos decisiones en su Tailoring Log: (1) bajar WIP de Pruebas de 5 a 2 durante 2 semanas esperando reducir colas y (2) incorporar análisis SAST automático y demo semanal con un médico líder para bajar el envejecimiento del backlog.',
      },
      diagrams: [],
    },
    {
      id: 'u4-c13-t09',
      order: 9,
      title: 'Tema 9: Evidencia Semana 13, Agile Theatre y Matriz de Decisión',
      badge: 'Diapositivas 71–79, 82–84',
      estimatedMinutes: 7,
      sourceSlides: [71, 72, 73, 74, 75, 76, 77, 78, 79, 82, 83, 84],
      summaryLead:
        'Cerramos distinguiendo agilidad genuina de "Agile Theatre" y conectando cada decisión de diseño del proyecto integrador con evidencia medible y valor.',
      explanation: [
        'La diapositiva 75 denuncia seis antipatrones clásicos de [[term:agile_theatre]]: dailies de 45 minutos convertidos en reporte burocrático, sprints con alcance anual fijo donde no se adapta nada, usar Velocity como KPI de castigo, tableros Kanban sin límites WIP, Product Owners sin autoridad real para priorizar y DoD reducida a "compila en mi máquina". En la evaluación del curso no se premia "qué tan ágil suena" la presentación, sino la trazabilidad completa: Contexto/Restricción → Decisión de enfoque → Práctica → Métrica → Evidencia → Valor.',
        'La Matriz Rápida de Decisión (diapositiva 76) consolida cuándo elegir Predictivo, Híbrido o Adaptativo cruzando seis factores: estabilidad de requisitos, frecuencia de feedback, nivel de compliance, posibilidad de entrega incremental, estilo de gobernanza y riesgo tecnológico. De este modo, el entregable de la Semana 13 exige nueve bloques concretos: resumen ejecutivo, rationale del enfoque, cadencia y releases, backlog priorizado, Kanban con WIP justificados, métricas de flujo/calidad/valor, DoD verificable, decisiones de tailoring basadas en evidencia y riesgos/gates de gobernanza.',
        'Concluye así el Tramo 4 técnico-operativo (Clases 11, 12 y 13), recordando diez ideas fuerza —entre ellas que priorizar es decidir qué no hacer, Kanban gestiona flujo y el tailoring es continuo— y abriendo camino hacia la Clase 14, dedicada al cierre formal, transferencia a operaciones y evaluación final de valor.',
      ],
      keyBullets: [
        {
          label: '6 signos de Agile Theatre',
          detail: 'Daily largo, sprint rígido, gaming de velocity, Kanban sin WIP, PO sin mandato y DoD débil.',
        },
        {
          label: 'Cadena de trazabilidad',
          detail: 'Restricción → Enfoque → Práctica → Métrica → Evidencia → Valor entregado.',
        },
        {
          label: '9 bloques de Semana 13',
          detail: 'Del resumen ejecutivo y rationale hasta Kanban/WIP, DoD, Tailoring Log y gates.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Evitando el Agile Theatre en la entrega de Semana 13',
        body: 'Antes de exponer su avance de Semana 13, el equipo de SaludConecta verifica su checklist: el Product Owner tiene autoridad real dentro del presupuesto tope, los límites WIP tienen justificación matemática por Ley de Little, la DoD incluye pruebas automatizadas y rollback, y el Tailoring Log demuestra cambios reales respaldados por métricas de flujo.',
      },
      diagrams: [],
    },
  ],
  closingCase: {
    id: 'u4-c13-case',
    title: 'Caso Integrador de Cierre: DORA 2025 & Caso "Hay que salir en 8 semanas"',
    subtitle:
      'Cómo diseñar un sistema híbrido realista bajo presión extrema de tiempo cuando la IA acelera el código pero la DoD y el flujo siguen débiles',
    sourceSlides: [2, 81],
    context:
      'La Clase 13 abre con el hallazgo DORA 2025 (90 % de profesionales ya usa IA, más del 80 % percibe mayor productividad, pero solo 59 % ve impacto positivo en calidad porque la IA amplifica las fortalezas y debilidades del sistema existente) y cierra con el caso integrador "Hay que salir en 8 semanas": un Sponsor exige lanzar en 8 semanas con 62 ítems en el backlog, 2 integraciones externas críticas, un equipo de 6 personas, un P85 Cycle Time actual de 11 días y una DoD limitada únicamente a pruebas manuales.',
    whatWentWrong:
      'Intentar meter los 62 ítems en 8 semanas con un P85 Cycle Time de 11 días, 2 dependencias externas y pruebas manuales es matemáticamente inviable y garantiza colapso de calidad o fracaso del lanzamiento. Además, introducir IA generativa para producir más código sin fortalecer la DoD ni limitar el WIP solo amplificaría el retrabajo y la inestabilidad. La solución profesional exige rediseñar el sistema completo en 1 página: patrón híbrido (gates fijos para las 2 integraciones y seguridad + iteraciones cortas), recorte agresivo del Release 1 mediante WSJF/MoSCoW, límites WIP estrictos para bajar el Cycle Time, automatización mínima de la DoD (pruebas críticas, SAST, rollback), 5 métricas accionables y 2 decisiones de tailoring verificables.',
    sixLenses: [
      {
        code: 'G',
        name: 'Gobernanza',
        question: '¿Qué compuertas fijas y autoridad de prioridad se requieren en 8 semanas?',
        diagnosis:
          'Se fijan Governance Gates obligatorios para las 2 integraciones externas y seguridad, dando al Product Owner mandato real para recortar el Release 1 mínimo viable.',
        linkedSectionId: 'u4-c13-t07',
      },
      {
        code: 'V',
        name: 'Valor',
        question: '¿Cómo entregar valor en 8 semanas con 62 ítems pendientes?',
        diagnosis:
          'Aplicando MoSCoW y WSJF para priorizar un Release 1 mínimo enfocado en el outcome principal y diferir los ítems secundarios a releases posteriores.',
        linkedSectionId: 'u4-c13-t03',
      },
      {
        code: 'C',
        name: 'Calidad',
        question: '¿Sobrevive el sistema con una DoD de solo pruebas manuales?',
        diagnosis:
          'No. Antes de acelerar con IA o fechas cortas se debe fortalecer la DoD con pruebas automatizadas críticas, revisión de código, telemetría y rollback reproducible.',
        linkedSectionId: 'u4-c13-t02',
      },
      {
        code: 'R',
        name: 'Riesgo',
        question: '¿Cómo mitigar las 2 integraciones externas y el P85 de 11 días?',
        diagnosis:
          'Atacando las integraciones desde la semana 1 en iteraciones tempranas con entornos simulados y feature flags para acotar el riesgo de integración tardía.',
        linkedSectionId: 'u4-c13-t04',
      },
      {
        code: 'I',
        name: 'Interesados',
        question: '¿Cómo alinear expectativas del Sponsor sin prometer lo imposible?',
        diagnosis:
          'Presentando evidencia transparente de capacidad (6 personas, P85 de 11 días), rangos probabilísticos y demos semanales para decidir trade-offs.',
        linkedSectionId: 'u4-c13-t06',
      },
      {
        code: 'C',
        name: 'Cambio',
        question: '¿Qué decisiones de tailoring y flujo destraban las 8 semanas?',
        diagnosis:
          'Establecer límites WIP bajos en Kanban (Ley de Little) y registrar 2 experimentos de tailoring medidos cada semana sobre Cycle Time y defectos escapados.',
        linkedSectionId: 'u4-c13-t05',
      },
    ],
    takeaways: [
      'La IA amplifica el sistema que ya tienes: sin DoD ni flujo controlado, más código produce más inestabilidad.',
      'Híbrido es una decisión de diseño intencional (H1/H2/H3), nunca una mezcla accidental.',
      'Priorizar es decidir qué NO hacer usando Valor × Esfuerzo, MoSCoW o WSJF sin matemática teatral.',
      'Limitar WIP en un sistema Pull reduce directamente el Cycle Time según la Ley de Little.',
      'Distingue siempre Acceptance Criteria (propios del ítem) de DoD (contrato transversal de calidad).',
      'Evita el Agile Theatre demostrando tailoring continuo respaldado por métricas reales.',
    ],
    linkedSectionIds: [
      'u4-c13-t02',
      'u4-c13-t03',
      'u4-c13-t04',
      'u4-c13-t05',
      'u4-c13-t06',
      'u4-c13-t07',
    ],
  },
  bridgeOut:
    'Con el diseño adaptativo e híbrido en marcha, la Clase 14 completará el ciclo de vida en la Unidad 4 abordando la aplicación responsable de IA, el cierre formal del proyecto o fase, la transferencia ordenada a operaciones y la sustentación final de beneficios y valor (PE4).',
  mediaCards: [
    {
      id: 'media-c13-1',
      title: 'Fórmula y regla mental de Kanban: Ley de Little en 30 segundos',
      durationLabel: 'Lectura 1 min · Offline',
      summary:
        'Cómo explicar con precisión por qué limitar el trabajo en curso acelera las entregas del equipo.',
      keyPoints: [
        'WIP ≈ Throughput × Cycle Time → por lo tanto, Cycle Time ≈ WIP / Throughput.',
        'Si 12 historias corren en paralelo y completas 3 por semana, cada historia tarda ~4 semanas.',
        'Al reducir el WIP a la mitad y colaborar en el cuello de botella, el Cycle Time cae drásticamente.',
      ],
    },
    {
      id: 'media-c13-2',
      title: 'Detector rápido de Agile Theatre para tu sustentación',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Seis preguntas de autochequeo antes de presentar el modelo híbrido de Semana 13.',
      keyPoints: [
        '¿Tu Product Owner puede repriorizar realmente o todo viene impuesto sin trade-offs?',
        '¿Tu tablero Kanban tiene límites WIP numéricos y regla explícita cuando una columna se llena?',
        '¿Tu DoD incluye pruebas automatizadas, seguridad y rollback o solo dice "funciona en local"?',
      ],
    },
  ],
  excludedSlides: [
    { slide: 1, reason: 'cover', note: 'Portada de la Clase 13: Gestión adaptativa e híbrida aplicada a software/TI.' },
    { slide: 3, reason: 'agenda', note: 'Agenda de los 8 bloques de la sesión 13.' },
    { slide: 7, reason: 'divider', note: 'Separador de sección 1: Del enfoque al sistema de entrega.' },
    { slide: 16, reason: 'divider', note: 'Separador de sección 2: Backlog.' },
    { slide: 25, reason: 'divider', note: 'Separador de sección 3: Priorizar por valor.' },
    { slide: 31, reason: 'divider', note: 'Separador de sección 4: Release Planning e Iteration Planning.' },
    { slide: 37, reason: 'divider', note: 'Separador de sección 5: Kanban.' },
    { slide: 45, reason: 'divider', note: 'Separador de sección 6: Métricas ágiles.' },
    { slide: 52, reason: 'divider', note: 'Separador de sección 7: DoD, calidad incorporada y entrega continua.' },
    { slide: 58, reason: 'divider', note: 'Separador de sección 8: Tailoring continuo.' },
    { slide: 70, reason: 'divider', note: 'Separador de sección 9: Integración con el Proyecto de Curso.' },
    { slide: 80, reason: 'bibliography', note: 'Referencias complementarias: PMI 2025, DORA 2025, OECD 2026, Scrum/Kanban.' },
  ],
};

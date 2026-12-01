import type { ClassContent } from '@/types/curriculum';

export const classU2C07: ClassContent = {
  id: 'u2-c07',
  week: 7,
  unitId: 'U2',
  title: 'Clase 7 · Finanzas, Riesgo, Sourcing e Integración (Cierre PE2)',
  subtitle:
    'Estimación de costos, CapEx/OpEx, TCO, línea base y reservas, análisis cualitativo y cuantitativo de riesgos (EMV y Monte Carlo), estrategia Make-or-Buy y consistencia integral del plan.',
  sourcePdf: 'clase07.pdf',
  totalSlides: 77,
  learningOutcomes: [
    'Distinguir con precisión costo, precio, presupuesto, flujo de caja, CapEx, OpEx y TCO en proyectos de software.',
    'Construir una línea base de costos separando estimaciones base, reserva de contingencia y reserva de gestión con autoridad explícita.',
    'Identificar, redactar (causa → evento → efecto) y priorizar riesgos mediante análisis cualitativo contextual y cuantitativo (EMV, árboles de decisión, Monte Carlo).',
    'Diseñar respuestas a amenazas y oportunidades asignando Risk Owner, Action Owner, disparadores y backlog ajustado al riesgo.',
    'Justificar decisiones Make-or-Buy con criterios ponderados, TCO, riesgos de terceros (lock-in, DORA) y modelos contractuales.',
    'Detectar contradicciones entre alcance, cronograma, recursos, finanzas, riesgo y abastecimiento para defender el plan integrado PE2.',
  ],
  bridgeIn:
    'En la Clase 6 diseñaste la red de precedencias (PDM), calculaste la ruta crítica (CPM) y balanceaste la carga de recursos (RACI, leveling y smoothing). Ahora damos el paso decisivo para cerrar el Plan Integrado PE2 antes del Examen Parcial de la Semana 8: ¿cuánto cuesta realmente sostener ese cronograma cuando la tecnología, los proveedores y el futuro no son deterministas?',
  sections: [
    {
      id: 'u2-c07-t00',
      order: 0,
      title: 'Inicio: Mesa de Decisión y Propósito de la Clase 7',
      badge: 'Diapositivas 4–6',
      estimatedMinutes: 4,
      sourceSlides: [4, 5, 6],
      summaryLead:
        'Planificar bajo incertidumbre exige unir finanzas, riesgo y abastecimiento como un solo sistema de decisiones coherentes para defender PE2.',
      explanation: [
        'La Clase 7 abre con una mesa de decisión donde cinco especialistas exponen por qué los planes aislados fracasan: el CFO advierte que un presupuesto sin flujo de caja ni reservas es una ilusión; el Risk Manager recuerda que un riesgo no registrado no desaparece sino que se convierte en sorpresa; el líder de [[term:procurement]] subraya que comprar barato no equivale a comprar [[term:value]]; el Arquitecto alerta que la deuda técnica es un pasivo financiero diferido; y el Project Manager sintetiza que si los planes no están alineados, no existe un plan integrado.',
        'Dentro del sílabo de la Semana 7, esta sesión cierra la Unidad 2 y consolida la evidencia del segundo entregable integrador (PE2): un plan coherente de alcance, cronograma, finanzas, recursos, comunicaciones, riesgo, calidad y abastecimiento. Al terminar, debes poder defender PE2 ante preguntas cruzadas sobre costos, reservas, exposición al riesgo y contratación de terceros.',
      ],
      keyBullets: [
        {
          label: 'Pregunta guía',
          detail: '¿Cuánto cuesta realmente entregar valor cuando el futuro no es determinista?',
        },
        {
          label: 'Visión sistémica',
          detail: 'Finanzas, Riesgo y Sourcing no son documentos separados: cada decisión en uno altera a los otros dos.',
        },
        {
          label: 'Meta de la semana',
          detail: 'Consolidar y auditar la consistencia cruzada de PE2 antes del Examen Parcial.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'El triángulo de decisión antes de cerrar PE2 en SaludConecta',
        body: 'El equipo de SaludConecta quiere sumar videoconsulta HD y firma digital antes de fin de año. Finanzas pregunta cuándo vencerán las facturas de nube, Riesgo advierte una posible caída de la API de identidad, y Arquitectura evalúa si integrar un proveedor externo o programar el módulo interno. Decidirlo por separado rompería la línea base.',
      },
      diagrams: [],
    },
    {
      id: 'u2-c07-t01',
      order: 1,
      title: 'Tema 1: Dominio de Finanzas — Costos, CapEx/OpEx, TCO y Estimación',
      badge: 'Diapositivas 8–18',
      estimatedMinutes: 10,
      sourceSlides: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
      summaryLead:
        'Estimar costos en software no es lanzar una cifra exacta sin respaldo, sino aproximar con transparencia los recursos monetarios de todo el ciclo de vida.',
      explanation: [
        'El Dominio de Desempeño de Finanzas en [[term:pmbok]] 8 gestiona ingresos, costos, presupuesto, reservas y viabilidad financiera a lo largo del ciclo de vida mediante cuatro procesos: Plan Financial Management (reglas de moneda, precisión, umbrales, tratamiento [[term:capex]]/[[term:opex]] y autoridad de reservas), Estimate Costs (aproximar recursos monetarios), Develop Budget (agregar estimaciones en una línea base autorizada) y Monitor & Control Finances (que profundizaremos en la Unidad 3).',
        'En gestión financiera profesional es crítico no confundir cuatro conceptos: Costo (recursos consumidos para producir el trabajo), Precio (monto cobrado o pagado que incluye margen, impuestos y riesgo), Presupuesto (estimación autorizada para el proyecto) y Flujo de caja o Cash Flow (momento exacto en que entra o sale el dinero). Un proyecto viable en costo total puede volverse inviable si los desembolsos exigidos por un proveedor ocurren antes de tener fondos disponibles.',
        'Asimismo, debes distinguir [[term:capex]] (inversión capitalizable en activos de largo plazo como desarrollo elegible, hardware o implementación inicial) de [[term:opex]] (gasto operativo recurrente por suscripciones SaaS, consumo cloud, soporte u operación diaria, que crece al escalar el uso). Por eso la métrica madura de decisión es el [[term:tco]] o Costo Total de Propiedad, que suma cinco etapas: Adquirir, Implementar, Operar, Cambiar/escalar y Salir (migración, retiro y costo de salida).',
        'Para estimar evitando falsa precisión (por ejemplo, decir "S/ 483,217.35" sin evidencia cuando un rango honesto "S/ 450k–520k, P80" es más profesional), se documenta una base de estimación con supuestos, rango, fuentes, moneda y trazabilidad al trabajo. Se combinan seis técnicas: análoga, paramétrica (costo por unidad × cantidad), ascendente o bottom-up (paquete por paquete), juicio experto, simulación probabilística y estimación de tres puntos [[term:pert]] usando E = (O + 4M + P) / 6 y desviación estándar aproximada = (P − O) / 6. En software 2026 los mayores impulsores de costo son talento especializado (IA/ciberseguridad), nube (cómputo y egress), tokens/GPU de IA, licencias SaaS, automatización de pruebas, seguridad (SAST/DAST, pentest), migración de datos e integradores externos.',
      ],
      keyBullets: [
        {
          label: '4 procesos financieros',
          detail: 'Plan Financial Management · Estimate Costs · Develop Budget · Monitor & Control Finances.',
        },
        {
          label: 'Costo ≠ Precio ≠ Presupuesto ≠ Cash Flow',
          detail: 'El timing de entrada y salida de caja puede frenar un proyecto aun con presupuesto total suficiente.',
        },
        {
          label: 'TCO en 5 fases',
          detail: 'Adquirir + Implementar + Operar + Cambiar + Salir (incluido el costo de migración o lock-in).',
        },
        {
          label: 'Fórmula PERT de costos',
          detail: 'E = (O + 4M + P) / 6 y desviación σ = (P − O) / 6 para hacer explícita la incertidumbre.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Estimación Bottom-Up, PERT y TCO en SaludConecta',
        body: 'Al estimar el portal web de SaludConecta de forma ascendente (Backend US$ 8,000, Frontend US$ 6,000, QA US$ 3,520, DevSecOps US$ 2,400, PM US$ 4,200 y Cloud/licencias US$ 4,800) obtenemos un subtotal de US$ 28,920. Si el módulo de receta con IA tiene escenario optimista O = 25k, probable M = 30k y pesimista P = 42k, su media PERT es (25 + 120 + 42) / 6 = US$ 31.17k con desviación US$ 2.83k. Además, calculamos su TCO a 3 años sumando OpEx de tokens y soporte.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Evita la falsa precisión',
        standardView:
          'El estándar pide estimaciones trazables al alcance con base de estimación documentada y actualización progresiva.',
        practicalView:
          'Presentar un presupuesto con decimales cuando el alcance aún está en borrador destruye tu credibilidad frente a Gerencia. Usa rangos y nivel de confianza al inicio, y afina con estimación bottom-up a medida que maduran los paquetes de trabajo.',
      },
      diagrams: [],
    },
    {
      id: 'u2-c07-t02',
      order: 2,
      title: 'Tema 2: Presupuesto, Reservas, Financiamiento y FinOps',
      badge: 'Diapositivas 19–27',
      estimatedMinutes: 9,
      sourceSlides: [19, 20, 21, 22, 23, 24, 25, 26, 27],
      summaryLead:
        'Un presupuesto profesional nunca esconde el riesgo en un "10 % por si acaso": separa la línea base de costos de las reservas gobernadas y asegura el flujo de fondos.',
      explanation: [
        'Una mala práctica extendida consiste en inflar las horas técnicas o añadir un "10 % por si acaso" sin justificar la naturaleza de la incertidumbre. La buena práctica en [[term:pmbok]] 8 separa claramente tres capas: las estimaciones base de los paquetes de trabajo, la [[term:contingency_reserve]] para riesgos identificados conocidos y la [[term:management_reserve]] para trabajo imprevisto dentro del alcance o eventos desconocidos llamados unknown-unknowns.',
        'Al sumar los paquetes de trabajo más la reserva de contingencia se conforma la [[term:cost_baseline]], que es el presupuesto aprobado distribuido en el tiempo (time-phased budget) contra el cual se mide el desempeño real y que solo puede modificarse mediante control formal de cambios. Por fuera de la línea base queda la [[term:management_reserve]], cuya suma con la línea base da el Project Budget total. Mientras la contingencia suele estar bajo autoridad del gestor según las reglas del proyecto, la reserva de gestión requiere autorización de la gerencia o del [[term:sponsor]].',
        'Además de saber cuánto cuesta el proyecto, el plan de financiamiento (Funding Requirements) define cuándo debe estar disponible el dinero. Un riesgo frecuente ocurre cuando se firma un contrato con hitos de pago en Q2 pero el presupuesto corporativo recién se libera en Q3. En enfoques adaptativos e híbridos, en lugar de financiar un alcance cerrado anual, se financia capacidad de equipos estables por trimestre o release, aplicando [[term:guardrails]] financieros y reforecast continuo. Hoy la disciplina [[term:finops]] (State of FinOps 2026) ya abarca el control de gasto en IA (98 %), SaaS (90 %) y licenciamiento (64 %).',
        'En el taller de presupuesto se introduce el [[term:emv]] (Valor Monetario Esperado = Probabilidad × Impacto monetario) para dimensionar exposición: las amenazas suman exposición esperada positiva y las oportunidades aportan ahorro esperado negativo en costo neto. Sin embargo, el profesor enfatiza una regla de oro: el EMV informa la decisión, pero la contingencia no se calcula mecánicamente sin considerar correlaciones, respuestas planificadas y tolerancia al riesgo.',
      ],
      keyBullets: [
        {
          label: 'Cost Baseline',
          detail: 'Paquetes de trabajo + Reserva de Contingencia (time-phased). Excluye la Reserva de Gestión.',
        },
        {
          label: 'Project Budget',
          detail: 'Cost Baseline + Reserva de Gestión. Las reservas son capacidad financiera gobernada, no dinero libre.',
        },
        {
          label: 'Funding Requirements',
          detail: 'Sincroniza la disponibilidad periódica de caja con los hitos de gasto y pago contractual.',
        },
        {
          label: 'FinOps 2026',
          detail: 'Extiende la gobernanza de costos variables desde nube hacia consumo de IA, tokens, GPU y SaaS.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Capas presupuestarias y EMV de SaludConecta',
        body: 'Partiendo de US$ 80,000 en estimación base, SaludConecta identifica dos amenazas (R1 falla de integración: 30 % × US$ 12,000 = US$ 3,600; R2 retrabajo de datos: 20 % × US$ 8,000 = US$ 1,600) y una oportunidad (O1 crédito cloud: 25 % × ahorro US$ 6,000 = −US$ 1,500), dando una exposición neta ilustrativa de US$ 3,700. El equipo sustenta una contingencia de US$ 5,200 (por si la oportunidad no se captura a tiempo), fija la Cost Baseline en US$ 85,200 y añade un 8 % de Management Reserve (US$ 6,816) bajo control del Sponsor, logrando un Project Budget de US$ 92,016.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Reserva sin dueño ni trigger es caja chica',
        standardView:
          'PMBOK® 8 distingue la reserva de contingencia (riesgos conocidos) de la reserva de gestión (unknown-unknowns).',
        practicalView:
          'Si en tu sustentación de PE2 pones "Contingencia = 10 %" sin vincularla al Risk Register, te la van a recortar en el primer comité financiero. Muestra qué riesgos cubres, qué disparador habilita su uso y quién firma la liberación.',
      },
      diagrams: ['budget-risk-layers'],
      miniExercise: {
        title: 'Taller rápido de Presupuesto y Reservas (Diapositivas 20–27)',
        instructions: 'Evalúa cada regla financiera de PMBOK® 8 según lo visto en clase.',
        choices: ['Verdadero', 'Falso'],
        items: [
          {
            id: 'c7-fin-1',
            statement: '¿La Reserva de Gestión forma parte de la Cost Baseline contra la que se mide el desempeño?',
            answer: 'Falso',
            rationale: 'La Management Reserve está fuera de la Cost Baseline; se suma a esta para obtener el Project Budget total.',
          },
          {
            id: 'c7-fin-2',
            statement: '¿La Reserva de Contingencia cubre riesgos identificados conocidos con trazabilidad al Risk Register?',
            answer: 'Verdadero',
            rationale: 'Cubre known-unknowns identificados y cuantificados; los unknown-unknowns se cubren con Management Reserve.',
          },
          {
            id: 'c7-fin-3',
            statement: '¿Calcular la reserva multiplicando exactamente el EMV neto basta sin considerar correlaciones ni respuestas?',
            answer: 'Falso',
            rationale: 'El EMV informa la decisión, pero no sustituye el análisis de correlaciones, mitigaciones ejecutadas ni el juicio profesional.',
          },
        ],
      },
    },
    {
      id: 'u2-c07-t03',
      order: 3,
      title: 'Tema 3: Dominio de Riesgo — Identificación, Análisis Cualitativo y Cuantitativo',
      badge: 'Diapositivas 29–45',
      estimatedMinutes: 12,
      sourceSlides: [29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45],
      summaryLead:
        'La incertidumbre no se elimina: se estructura en causa → evento → efecto, se prioriza con escalas consistentes y se cuantifica cuando la exposición lo amerita.',
      explanation: [
        'El Dominio de Desempeño del Riesgo en [[term:pmbok]] 8 busca tres objetivos: reducir amenazas (riesgos negativos), potenciar oportunidades (riesgos positivos) y aumentar la resiliencia organizacional. Opera mediante seis procesos: Plan Risk Management, Identify Risks, Perform Risk Analysis, Plan Risk Responses, Implement Risk Responses y Monitor Risks.',
        'Es fundamental distinguir cuatro términos: Incertidumbre (falta de conocimiento sobre caminos o resultados), Riesgo (evento o condición incierta futura que, si ocurre, afecta objetivos), Amenaza (efecto negativo), Oportunidad (efecto positivo) e Incidente o Issue (condición actual que ya ocurrió; por ejemplo, "el proveedor lleva 3 semanas de atraso" ya no es un riesgo, es un issue). Además, la gobernanza fija el [[term:risk_appetite]] (cuánto riesgo acepta perseguir la organización), la tolerancia (variación aceptable) y el umbral (límite cuantificado que activa escalamiento).',
        'Para identificar riesgos en software sin caer en listas desordenadas se usa una [[term:rbs_resource]] (Risk Breakdown Structure: Técnico, Gestión, Comercial, Externo), listas guía como PESTLE, análisis de supuestos, FODA, entrevistas y lecciones aprendidas, buscando en ocho frentes: alcance, cronograma, recursos, finanzas, tecnología, datos, proveedor y entorno. Todo riesgo se redacta con la fórmula Causa → Evento → Efecto ("Debido a [causa], podría ocurrir [evento], provocando [impacto]") y se registra en el [[term:risk_register]].',
        'El análisis cualitativo prioriza dónde enfocar energía evaluando Probabilidad × Impacto con escalas predefinidas que no deben alterarse a mitad del camino, pero añade seis dimensiones contextuales clave en [[term:pmbok]] 8: urgencia (cuándo actuar), proximidad (cuán pronto ocurre), latencia o dormancy (cuándo se notará el impacto), detectabilidad, manejabilidad y conectividad (si dispara otros riesgos). Cuando el proyecto tiene alta exposición o exige probabilidad de cumplimiento (P50/P80), se aplica análisis cuantitativo mediante [[term:emv]], árboles de decisión (por ejemplo, comparar valor esperado de Make vs. Buy) y simulación [[term:monte_carlo]], que responde "¿qué presupuesto necesito para tener 80 % de probabilidad de no excederlo?".',
      ],
      keyBullets: [
        {
          label: 'Risk ≠ Issue',
          detail: 'Risk es evento futuro incierto; Issue es problema actual que ya ocurrió y exige acción inmediata.',
        },
        {
          label: 'Redacción estándar',
          detail: 'Debido a [causa actual], podría ocurrir [evento incierto], provocando [impacto en objetivos].',
        },
        {
          label: 'Más allá de P × I',
          detail: 'Urgencia, proximidad, dormancy, detectabilidad, manejabilidad y conectividad alteran la prioridad real.',
        },
        {
          label: 'Cuantificación (EMV y Monte Carlo)',
          detail: 'Árboles de decisión comparan alternativas y Monte Carlo entrega curvas P50/P80 defendibles.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Registro de Riesgos y Árbol de Decisión en SaludConecta',
        body: 'En SaludConecta redactamos el riesgo R-01: "Debido a la dependencia de la API de validación de seguros sin SLA probado (causa), la API podría degradarse en horas pico (evento), provocando retraso y pérdida de citas médicas (efecto)". En un árbol de decisión para el módulo de triaje: Make interno tiene 70 % de éxito (+120k) y 30 % de falla (−50k), con EMV = 69k; Buy con proveedor especializado tiene 90 % de éxito (+90k) y 10 % de falla (−20k), con EMV = 79k, favoreciendo Buy antes de evaluar lock-in.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Un Risk Register sin causa ni owner es decoración',
        standardView:
          'El Risk Register documenta identificación, análisis cualitativo/cuantitativo, respuestas y responsables.',
        practicalView:
          'Frases vagas como "riesgo de demoras" no sirven para actuar. Si no puedes nombrar la causa raíz ni asignar una persona concreta con nombre y apellido (nunca "el equipo") como Risk Owner, ese riesgo seguirá oculto hasta convertirse en crisis.',
      },
      diagrams: ['budget-risk-layers'],
      miniExercise: {
        title: 'Clasificación rápida: Riesgo, Issue o Análisis Contextual (Diapositivas 31–45)',
        instructions: 'Identifica a qué concepto corresponde cada situación de un proyecto de software.',
        choices: ['Riesgo (Amenaza)', 'Riesgo (Oportunidad)', 'Issue (Incidente)', 'Análisis Cuantitativo'],
        items: [
          {
            id: 'c7-rsk-1',
            statement: 'A) La pasarela de pagos externa lleva 5 días sin entregar las credenciales de sandbox comprometidas.',
            answer: 'Issue (Incidente)',
            rationale: 'Ya ocurrió y está afectando el proyecto hoy; requiere gestión de incidentes, no solo registro de riesgo.',
          },
          {
            id: 'c7-rsk-2',
            statement: 'B) Podríamos obtener créditos cloud gratuitos por 25 % de probabilidad ahorrando US$ 6,000.',
            answer: 'Riesgo (Oportunidad)',
            rationale: 'Es un evento futuro incierto con efecto positivo sobre el costo del proyecto.',
          },
          {
            id: 'c7-rsk-3',
            statement: 'C) Correr 5,000 iteraciones combinando rangos de costo para hallar el presupuesto con confianza P80.',
            answer: 'Análisis Cuantitativo',
            rationale: 'La simulación de Monte Carlo modela el efecto agregado probabilístico de múltiples riesgos e incertidumbres.',
          },
        ],
      },
    },
    {
      id: 'u2-c07-t04',
      order: 4,
      title: 'Tema 4: Respuestas al Riesgo, Accountability y Backlog Ajustado al Riesgo',
      badge: 'Diapositivas 46–52',
      estimatedMinutes: 7,
      sourceSlides: [46, 47, 48, 49, 50, 51, 52],
      summaryLead:
        'Un riesgo analizado sin respuesta ejecutada no reduce la exposición: cada amenaza u oportunidad exige estrategia, dueño con fecha, plan de respaldo y espacio real en el backlog.',
      explanation: [
        'Para responder a las amenazas existen cinco estrategias en [[term:pmbok]] 8: Evitar (eliminar la amenaza o su causa cambiando el plan), Mitigar (reducir la probabilidad o el impacto antes de que ocurra), Transferir (trasladar el impacto financiero y responsabilidad a un tercero mediante seguro o contrato), Aceptar (asumir el riesgo de forma activa con reserva o pasiva sin acción previa) y Escalar (llevarlo a programa/portafolio cuando supera la autoridad del proyecto).',
        'Para las oportunidades se aplican cinco estrategias simétricas: Explotar (garantizar que el beneficio ocurra), Mejorar o Enhance (aumentar su probabilidad o impacto positivo), Compartir (asociarse con un tercero mejor posicionado para capturarlo), Aceptar y Escalar.',
        'Tras ejecutar una respuesta, el riesgo rara vez desaparece a cero: queda un [[term:residual_risk]] (riesgo remanente aceptable) y puede nacer un riesgo secundario creado directamente por la respuesta (por ejemplo, contratar un proveedor de respaldo introduce riesgo de integración). Por ello se definen disparadores observables (triggers), planes de contingencia (qué hacer si el evento ocurre) y un [[term:fallback_plan]] (plan B alternativo si la respuesta principal falla).',
        'La trazabilidad exige distinguir dos roles: el Risk Owner (monitorea la exposición, asegura la estrategia y escala si supera umbrales) y el Action Owner (ejecuta la tarea concreta de mitigación con fecha límite). En entornos ágiles o híbridos, las acciones de reducción de riesgo (spikes de API, hardening de seguridad, ensayos de migración de datos) deben competir en el mismo Risk-Adjusted Backlog junto con las funcionalidades de producto para no postergar siempre la resiliencia.',
      ],
      keyBullets: [
        {
          label: '5 respuestas a amenazas',
          detail: 'Evitar · Mitigar · Transferir · Aceptar · Escalar.',
        },
        {
          label: '5 respuestas a oportunidades',
          detail: 'Explotar · Mejorar (Enhance) · Compartir · Aceptar · Escalar.',
        },
        {
          label: 'Post-respuesta',
          detail: 'Controlar riesgo residual, vigilar riesgos secundarios y preparar triggers + fallback plan.',
        },
        {
          label: 'Risk-Adjusted Backlog',
          detail: 'Incluir spikes técnicos, hardening y ensayos de datos dentro de la capacidad de los sprints.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Mitigación, riesgo secundario y Risk-Adjusted Backlog en SaludConecta',
        body: 'Para mitigar la caída de la API de seguros (R-01), el Tech Lead (Action Owner) incluye en el Sprint 3 un spike de caché local y circuit breaker dentro del Risk-Adjusted Backlog. El riesgo residual baja de puntaje 20 a 6, pero nace un riesgo secundario: datos de vigencia de seguro desactualizados por 15 minutos, cuyo trigger es una tasa de rechazo > 2 % en farmacia.',
      },
      diagrams: [],
    },
    {
      id: 'u2-c07-t05',
      order: 5,
      title: 'Tema 5: Estrategia de Abastecimiento (Sourcing), Make-or-Buy y Terceros',
      badge: 'Diapositivas 54–62',
      estimatedMinutes: 8,
      sourceSlides: [54, 55, 56, 57, 58, 59, 60, 61, 62],
      summaryLead:
        'Decidir qué construir internamente y qué contratar fuera no es un trámite de compras: redefine el riesgo, la arquitectura, los costos y la capacidad de salida del proyecto.',
      explanation: [
        'Dentro del Dominio de Gobernanza de [[term:pmbok]] 8, el proceso Plan Sourcing Strategy define qué se desarrolla internamente y qué se adquiere a terceros, cómo se seleccionará al proveedor, qué tipo de contrato se usará y cómo se gobernará la entrega. La pregunta central del [[term:make_or_buy]] no es quién cobra menos hoy, sino qué modelo maximiza el valor y controla la exposición del proyecto.',
        'Construir internamente (Make / Insourcing) aprovecha experiencia interna, puede costar menos cuando hay innovación sustancial, protege la ventaja estratégica y da mayor control. Comprar fuera (Buy / Outsourcing) accede a talento escaso, libera capital, suele costar menos en servicios estándar y transfiere parte del riesgo operativo, pero exige evaluar ocho criterios ponderados: [[term:tco]], capacidad técnica, desempeño previo, solvencia financiera, cumplimiento legal/privacidad, sostenibilidad ESG, modelo de entrega y estrategia de salida (exit strategy).',
        'Respecto a los contratos, debemos recordar que el contrato redistribuye el riesgo de costo, nunca lo elimina: en Cost-Reimbursable el comprador absorbe mayor riesgo de costo; en [[term:tm_contract]] el riesgo se comparte por tarifa horaria; y en [[term:ffp]] (Precio Fijo Cerrado) el vendedor asume el riesgo de sobrecosto siempre que el alcance esté claro. Un FFP con alcance ambiguo termina en reclamos, baja calidad o primas de riesgo ocultas.',
        'En software, cloud e IA de 2026 la [[term:sourcing_strategy]] enfrenta ocho riesgos críticos: [[term:vendor_lock_in]] (datos, APIs cerradas, egresos caros), consumo variable de tokens/GPU, subprocesadores ocultos, derechos de propiedad intelectual y entrenamiento de modelos, model drift, disponibilidad/cuotas por región, ciberseguridad (SBOM, secretos) y reversibilidad (exitability). Marcos europeos como [[term:dora_eu]] (vigente desde enero 2025) y ENISA 2025 elevan el riesgo de terceros a nivel de gobernanza obligatoria.',
      ],
      keyBullets: [
        {
          label: 'Make vs. Buy',
          detail: 'Ponderar ventaja estratégica, time-to-market, IP, TCO y costo de salida antes de decidir.',
        },
        {
          label: 'Espectro contractual',
          detail: 'Cost-Reimbursable (riesgo comprador) ↔ T&M (híbrido) ↔ FFP (riesgo vendedor si alcance es claro).',
        },
        {
          label: 'Riesgos TI/IA 2026',
          detail: 'Lock-in, consumo variable, model drift, subprocesadores, propiedad de datos y exitability.',
        },
        {
          label: 'Gobernanza de terceros',
          detail: 'Normas como DORA (UE) demuestran que tercerizar tecnología no terceriza la responsabilidad.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Decisión Make-or-Buy para el motor OCR + IA de recetas en SaludConecta',
        body: 'SaludConecta necesita digitalizar recetas físicas con OCR + IA. Hacerlo en casa tardaría 5 meses por falta de especialistas ML; comprar una API SaaS toma 6 semanas pero implica datos clínicos sensibles, costo variable por página y posible vendor lock-in. El equipo decide una estrategia híbrida: contratar la API bajo modelo de consumo con tope mensual, exigir en contrato residencia regional de datos, cero uso de datos para reentrenamiento, exportación abierta y una capa de abstracción interna (adaptador) como estrategia de salida.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Diseña la puerta de salida antes de firmar la entrada',
        standardView:
          'Plan Sourcing Strategy incluye criterios de selección, modelo contractual y gobernanza de proveedores.',
        practicalView:
          'Si un proveedor SaaS es 15 % más barato hoy pero te amarra con formatos propietarios y tarifas de egreso prohibitivas por 5 años, ese ahorro inicial es una trampa. Negocia portabilidad, asistencia de transición y cláusulas de salida cuando aún tienes competencia en la mesa.',
      },
      diagrams: [],
    },
    {
      id: 'u2-c07-t06',
      order: 6,
      title: 'Tema 6: Integración de Planes, Consistencia de PE2 y Camino al Parcial',
      badge: 'Diapositivas 64–76',
      estimatedMinutes: 9,
      sourceSlides: [64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76],
      summaryLead:
        'Un plan integrado no es un documento extenso con capítulos pegados: es un sistema coherente donde cualquier cambio en alcance, proveedor o riesgo actualiza las demás líneas base.',
      explanation: [
        'En el Dominio de Gobernanza de [[term:pmbok]] 8, el proceso Integrate and Align Project Plans toma el [[term:project_charter]] y las salidas de los demás dominios para consolidar el Project Management Plan mediante juicio experto y talleres de alineamiento. Su propósito es verificar que Alcance, Cronograma, Finanzas, Recursos, Riesgo, Calidad, Interesados, Comunicaciones, Abastecimiento y Control de Cambios no se contradigan entre sí.',
        'La cadena de consistencia sigue un hilo estricto: Scope (WBS/backlog) → Schedule (actividades/releases) → Resources (capacidad/skills) → Finance (costos/presupuesto) → Risk (respuestas/reservas) → Sourcing (proveedores/contratos). Para auditar tu entregable PE2 debes responder seis pruebas cruzadas: ¿cada costo corresponde a trabajo o capacidad real?; ¿los fondos llegan antes de los hitos de pago?; ¿la capacidad real soporta las fechas del cronograma?; ¿la contingencia se explica por la exposición del Risk Register?; ¿el contrato asigna el riesgo coherentemente?; y ¿las pruebas y cumplimiento de calidad están financiados?',
        'Cuando aparecen antipatrones —como un Excel financiero desconectado de la [[term:wbs]], un cronograma que ignora los tiempos de licitación del proveedor, un registro de riesgos decorativo sin owners, una reserva fija del 10 %, un contrato elegido solo por precio o un backlog infinito sin capacidad— el plan se rompe al primer imprevisto. Si cambia una restricción (como una subida del 18 % en nube o un requisito nuevo de privacidad on-premises), se evalúa el impacto multidominio mediante [[term:change_request]] antes de decidir rebaseline, renegociación o ajuste arquitectónico.',
        'Al cerrar la Unidad 2, PE2 consolida las tres líneas base integradas (Alcance, Cronograma y Costo) junto con sus planes de respaldo y trazabilidad desde PE1, dejándote listo para el Examen Parcial de la Semana 8.',
      ],
      keyBullets: [
        {
          label: '6 pruebas cruzadas PE2',
          detail: 'Scope↔Cost · Schedule↔Cash · Resources↔Schedule · Risk↔Reserve · Sourcing↔Risk · Quality↔Budget.',
        },
        {
          label: '6 antipatrones mortales',
          detail: 'Excel sin WBS, cronograma sin lead time de compra, riesgos sin owner, reserva fija 10 %, compra por precio y backlog sin capacidad.',
        },
        {
          label: 'Estabilidad controlada',
          detail: 'Scope Baseline + Schedule Baseline + Cost Baseline solo cambian vía control formal de cambios.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Prueba de estrés multidominio: "El plan se rompe" en SaludConecta',
        body: 'Justo antes de entregar PE2, el proveedor cloud avisa un alza del 18 % y una nueva norma exige guardar historias clínicas on-premises. En lugar de parchar solo el presupuesto, el equipo de SaludConecta traza el impacto integrado: modifica arquitectura y alcance (servidor local para datos sensibles), ajusta el cronograma por compra e instalación de hardware, recalcula CapEx/OpEx y flujo de caja, actualiza riesgos de latencia y solicita cambio formal sobre las tres líneas base.',
      },
      diagrams: [],
    },
  ],
  closingCase: {
    id: 'u2-c07-case',
    title: 'Caso Real de Cierre: 10 Grandes Proyectos TI en Western Australia (+AUD 1.6B)',
    subtitle: 'Cómo la desconexión entre alcance, procurement, financiamiento escalonado y recursos disparó costos en un +62 % (Informe 2025)',
    sourceSlides: [2],
    context:
      'En 2025, la Oficina del Auditor General de Western Australia (Major IT Projects Transparency Report) auditó diez grandes iniciativas tecnológicas gubernamentales. El costo estimado conjunto pasó de AUD 2,600 millones a al menos AUD 4,200 millones (+AUD 1,600 millones adicionales, equivalente a un incremento del +62 %). Además, 8 de los 10 proyectos registraron retrasos severos que oscilaron entre 4 y 78 meses.',
    whatWentWrong:
      'El informe oficial identificó cinco causas recurrentes directamente ligadas a la Clase 7: cambios continuos de alcance sin control integrado, demoras en procesos de [[term:procurement]] y negociación contractual no reflejadas en el cronograma, financiamiento escalonado (funding) desalineado con los compromisos de entrega, restricciones críticas de talento especializado y subestimación de la exposición al riesgo. Presupuestar el escenario optimista ignorando compras, flujo de caja y reservas reales convirtió desviaciones previsibles en sobrecostos multimillonarios.',
    sixLenses: [
      {
        code: 'F',
        name: 'Finanzas y Reservas',
        question: '¿Las estimaciones y el funding reflejaban la incertidumbre real?',
        diagnosis:
          'Los presupuestos iniciales carecieron de contingencias dimensionadas por exposición real y sufrieron financiamiento escalonado desfasado frente a los hitos de gasto.',
        linkedSectionId: 'u2-c07-t02',
      },
      {
        code: 'R',
        name: 'Riesgo',
        question: '¿Se cuantificó y gestionó la exposición antes de comprometer fechas?',
        diagnosis:
          'Amenazas previsibles de integración, recursos y regulación no tuvieron respuestas ejecutadas ni modelos probabilísticos que advirtieran el margen real necesario.',
        linkedSectionId: 'u2-c07-t03',
      },
      {
        code: 'S',
        name: 'Sourcing y Contratos',
        question: '¿Los tiempos de licitación y modelos contractuales eran realistas?',
        diagnosis:
          'Retrasos en procurement y negociaciones contractuales complejas impactaron la ruta crítica y trasladaron conflictos de alcance al proveedor.',
        linkedSectionId: 'u2-c07-t05',
      },
      {
        code: 'I',
        name: 'Integración de Planes',
        question: '¿Alcance, cronograma, recursos y presupuesto estaban alineados?',
        diagnosis:
          'Faltó consistencia cruzada entre cambios de alcance, disponibilidad de especialistas y líneas base de tiempo y costo, generando demoras de hasta 78 meses.',
        linkedSectionId: 'u2-c07-t06',
      },
    ],
    takeaways: [
      'Costo sin análisis de riesgo es falsa precisión: usa rangos, PERT o Monte Carlo cuando la exposición sea alta.',
      'Separa Cost Baseline (paquetes + reserva de contingencia) de Management Reserve con autoridad explícita.',
      'Riesgo (futuro incierto) no es Issue (problema actual); todo riesgo exige causa → evento → efecto y dueño nominal.',
      'Las respuestas a amenazas y oportunidades deben ejecutarse y monitorearse, no archivarse en un Excel decorativo.',
      'Sourcing y contratos redistribuyen riesgo y modifican alcance, cronograma, finanzas y seguridad; evalúa TCO y estrategia de salida.',
      'Un plan integrado PE2 se valida probando consistencia cruzada entre sus 6 dimensiones antes del Examen Parcial.',
    ],
    linkedSectionIds: ['u2-c07-t02', 'u2-c07-t03', 'u2-c07-t05', 'u2-c07-t06'],
  },
  bridgeOut:
    'Con PE2 integrado y consistente estás listo para el Examen Parcial de la Semana 8 (Unidades 1 y 2). A partir de la Semana 9 cruzaremos la frontera hacia la Unidad 3: convertir el plan en Ejecución real bajo presión, Quality Assurance, manejo de incidentes y aprendizaje continuo.',
  mediaCards: [
    {
      id: 'media-c7-1',
      title: 'Guía rápida: Arquitectura de Capas del Presupuesto (Base → Baseline → Budget)',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Esquema mental definitivo para no confundir qué incluye la Cost Baseline y quién autoriza cada reserva en exámenes.',
      keyPoints: [
        'Estimación Base de Paquetes + Reserva de Contingencia (known-unknowns) = Cost Baseline (controlada por el PM según reglas).',
        'Cost Baseline + Reserva de Gestión (unknown-unknowns) = Project Budget total (liberación autorizada por Sponsor o alta dirección).',
        'Funding Requirements asegura que el cash flow llegue antes de los vencimientos de pago al proveedor.',
      ],
    },
    {
      id: 'media-c7-2',
      title: 'Checklist de Consistencia PE2 en 6 preguntas cruzadas',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Auditoría rápida para verificar antes de entregar PE2 que tus documentos no se contradicen entre sí.',
      keyPoints: [
        'Scope ↔ Cost: cada partida financiera tiene trazabilidad directa a un paquete WBS o capacidad.',
        'Sourcing ↔ Schedule & Risk: los plazos de licitación y las cláusulas de salida están reflejados en el cronograma y el Risk Register.',
        'Risk ↔ Reserve: la contingencia responde a la exposición cuantificada y no a un porcentaje arbitrario.',
      ],
    },
  ],
  excludedSlides: [
    {
      slide: 1,
      reason: 'cover',
      note: 'Portada de la Clase 7: Finanzas, Riesgo, Sourcing e Integración.',
    },
    {
      slide: 3,
      reason: 'agenda',
      note: 'Agenda de la sesión y ruta de aprendizaje de 5 bloques.',
    },
    {
      slide: 7,
      reason: 'divider',
      note: 'Separador visual del bloque 1: Dominio de Finanzas.',
    },
    {
      slide: 28,
      reason: 'divider',
      note: 'Separador visual del bloque 2: Dominio de Riesgo.',
    },
    {
      slide: 53,
      reason: 'divider',
      note: 'Separador visual del bloque 3: Sourcing Strategy.',
    },
    {
      slide: 63,
      reason: 'divider',
      note: 'Separador visual del bloque 4: Integración de planes.',
    },
    {
      slide: 77,
      reason: 'bibliography',
      note: 'Cierre bibliográfico (PMBOK 8, OAG Western Australia 2025, FinOps 2026, ENISA, DORA) y anuncio Semana 8 Examen Parcial.',
    },
  ],
};

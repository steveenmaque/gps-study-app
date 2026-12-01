import type { ClassContent } from '@/types/curriculum';

export const classU1C02: ClassContent = {
  id: 'u1-c02',
  week: 2,
  unitId: 'U1',
  title: 'Clase 2 · Principios, Entorno, Ética y Gobernanza',
  subtitle:
    'Los 6 principios de PMBOK® 8 como mindset profesional, factores ambientales (EEFs/OPAs), ética del PMI, gobernanza adaptable y roles del proyecto.',
  sourcePdf: 'clase02.pdf',
  totalSlides: 66,
  learningOutcomes: [
    'Explicar los 6 principios de PMBOK® 8 y su relación con el mindset profesional.',
    'Aplicar cada principio a decisiones reales de proyectos de software y TI.',
    'Distinguir EEFs, OPAs, gobernanza organizacional y gobernanza del proyecto.',
    'Reconocer responsabilidades éticas y aplicar un marco práctico ante dilemas profesionales.',
    'Diferenciar sponsor, equipo de dirección, project team, product owner, cliente y usuarios.',
    'Proponer una estructura preliminar de gobernanza y roles para el proyecto integrador.',
  ],
  bridgeIn:
    'En la Clase 1 vimos la cadena de valor (Output → Outcome → Benefit → Value) y la arquitectura 6·5·7·40 de PMBOK® 8. Ahora abrimos ese "6" para entender los 6 principios que guían el criterio del gestor, junto con el entorno, la ética, la gobernanza y los roles que sostienen cada decisión.',
  sections: [
    {
      id: 'u1-c02-t00',
      order: 0,
      title: 'Inicio: Dilemas de Criterio, Mindset y Mapa de los 6 Principios',
      badge: 'Diapositivas 5–7, 9–11',
      estimatedMinutes: 6,
      sourceSlides: [5, 6, 7, 9, 10, 11],
      summaryLead:
        'Ningún examen ni proyecto real se resuelve recitando procesos de memoria: PMBOK® 8 parte de un mindset articulado en tres dimensiones y seis principios que orientan el juicio cuando los objetivos entran en tensión.',
      explanation: [
        'La Clase 2 arranca enfrentándote a cuatro dilemas concretos donde no existe una "respuesta de manual": (A) el [[term:sponsor]] exige mantener la fecha aunque calidad pide más pruebas; (B) el equipo detecta un riesgo crítico pero teme quedar mal al escalarlo; (C) una funcionalidad costosa tiene alta visibilidad política pero poco valor real; y (D) la opción más barata genera dependencia de un proveedor durante ocho años. Para decidir bien necesitas principios, contexto y criterio profesional.',
        'La ruta de la sesión avanza de lo conceptual a lo operativo: pensar ([[term:mindset]] y 6 principios) → decidir (aplicación principio por principio y análisis del entorno) → regular (ética profesional y gobernanza) → asignar responsabilidades (roles del proyecto y entrega de la semana 2).',
        'En [[term:pmbok]] 8, los 6 principios no compiten entre sí: se superponen en tres dimensiones complementarias de [[term:mindset]]. La dimensión Proactivo (Visión holística + Calidad incorporada) pregunta "¿Qué no estoy viendo?" para anticipar e integrar. La dimensión Ownership (Liderazgo responsable + Cultura empoderada) pregunta "¿Qué debo asumir y habilitar?" para rendir cuentas y crear confianza. La dimensión Value-Driven (Enfoque en valor + Sostenibilidad) pregunta "¿Esto realmente vale la pena?" para maximizar valor neto y proteger el largo plazo.',
        'Es fundamental distinguir Mindset frente a Mechanics: los Principios (Mindset) guían la estrategia, el juicio, el comportamiento y la resolución de problemas sin prescribir una única acción fija; los [[term:performance_domains]] y procesos (Mechanics) aportan las estructuras, métodos y herramientas para convertir ese mindset en resultados tangibles. Un proceso ejecutado sin principios se vuelve burocracia vacía; un principio sin mechanics se queda en buena intención.',
      ],
      keyBullets: [
        {
          label: 'Dimensión Proactivo',
          detail: 'Visión holística + Calidad incorporada → anticipar interdependencias y prevenir defectos.',
        },
        {
          label: 'Dimensión Ownership',
          detail: 'Liderazgo responsable + Cultura empoderada → asumir decisiones y habilitar al equipo.',
        },
        {
          label: 'Dimensión Value-Driven',
          detail: 'Enfoque en valor + Sostenibilidad → maximizar beneficios netos hoy y a largo plazo.',
        },
        {
          label: 'Mindset ≠ Mechanics',
          detail: 'Principios orientan el criterio; dominios y procesos materializan ese criterio en práctica.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Mindset frente a Mechanics en la teleconsulta',
        body: 'El equipo de SaludConecta tiene configurado su tablero de tareas y su checklist de despliegue (mechanics). Cuando el área comercial pide adelantar el lanzamiento sin pruebas de carga en hora punta, es el mindset (Calidad incorporada + Liderazgo responsable) el que lleva al gestor a frenar la salida insegura y presentar alternativas con datos.',
      },
      diagrams: ['principles-wheel'],
      miniExercise: {
        title: 'Diagnóstico inicial: ¿Qué principio guía cada dilema? (Diapositiva 5)',
        instructions: 'Asocia cada escenario de inicio con el principio de PMBOK® 8 más crítico para resolverlo.',
        choices: ['Enfoque en valor', 'Calidad incorporada', 'Cultura empoderada', 'Sostenibilidad'],
        items: [
          {
            id: 'c2-diag-a',
            statement: 'A) El sponsor pide mantener la fecha aunque el equipo de pruebas exige validar errores críticos.',
            answer: 'Calidad incorporada',
            rationale: 'Prevenir defectos y respetar criterios mínimos de salida protege la confiabilidad antes de liberar.',
          },
          {
            id: 'c2-diag-b',
            statement: 'B) Un desarrollador detecta una falla grave pero calla por miedo a represalias del jefe.',
            answer: 'Cultura empoderada',
            rationale: 'Sin seguridad psicológica ni canales seguros de escalamiento, los riesgos permanecen ocultos.',
          },
          {
            id: 'c2-diag-c',
            statement: 'C) Se exige construir una pantalla muy vistosa políticamente pero sin impacto en el usuario.',
            answer: 'Enfoque en valor',
            rationale: 'El valor para el interesado, y no la visibilidad política ni la cantidad de código, debe dirigir las prioridades.',
          },
          {
            id: 'c2-diag-d',
            statement: 'D) La compra más barata hoy amarra a la empresa a un proveedor cerrado durante ocho años.',
            answer: 'Sostenibilidad',
            rationale: 'Sostenibilidad evalúa viabilidad financiera, costo total de propiedad y consecuencias operativas de largo plazo.',
          },
        ],
      },
    },
    {
      id: 'u1-c02-t01',
      order: 1,
      title: 'Principios 1, 2 y 3: Visión Holística, Enfoque en Valor y Calidad Incorporada',
      badge: 'Diapositivas 13–16, 18–21, 23–25',
      estimatedMinutes: 10,
      sourceSlides: [13, 14, 15, 16, 18, 19, 20, 21, 23, 24, 25],
      summaryLead:
        'Los tres primeros principios blindan el diseño técnico y de negocio: ver el sistema completo para evitar optimizaciones locales, priorizar valor neto por encima de funcionalidades, e incorporar la calidad desde el primer requisito.',
      explanation: [
        'Principio 1 — Visión holística (Adopt a Holistic View): un proyecto no es una suma de compartimentos aislados, sino un sistema donde Estrategia, Alcance, Cronograma, Finanzas, Interesados, Recursos y Riesgo interactúan de forma continua. Adoptar pensamiento sistémico cambia seis cosas: alinea decisiones con la estrategia, evalúa impactos cruzados antes de aprobar cambios, mejora la comunicación compartiendo contexto, ataca causas raíz en lugar de síntomas, gestiona riesgos entre dominios y cuantifica efectos de largo plazo. Visión holística no implica analizar todo indefinidamente, sino identificar las interdependencias capaces de cambiar la decisión. Por ejemplo, migrar una app a la nube impacta seguridad (IAM, cifrado, logging), finanzas (paso de [[term:capex]] a [[term:opex]] y costos de salida de datos), operación ([[term:sla]] 24x7), datos (residencia y respaldo), personas (capacitación) y proveedor (riesgo de [[term:vendor_lock_in]]). Su principal antipatrón es la optimización local: Compras elige al proveedor más barato, Desarrollo maximiza funcionalidades, Seguridad añade controles al final y Negocio impone una fecha fija; cada área "cumple", pero el sistema completo fracasa.',
        'Principio 2 — Enfoque en valor (Focus on Value): el valor es la valía de los [[term:outcome]] más los beneficios netos percibidos en dimensiones financiera ([[term:roi]], ahorro), operativa (tiempo, continuidad), de cliente (adopción, utilidad) y social (acceso, equidad). Recordando la cadena [[term:output]] → Outcome → [[term:benefit]] → [[term:value]] y sus [[term:disbenefit]], entregar muchas funcionalidades no equivale a entregar valor: un enfoque centrado en features produce 28 funciones, 12 personalizaciones, 9 meses y alta fricción de aprendizaje ("se entregó todo"), mientras que un enfoque centrado en valor entrega 10 capacidades críticas con configuración estándar en 5 meses y logra adopción real. Por ello, [[term:pmbok]] 8 exige operacionalizar el valor con métricas de adopción, eficiencia, finanzas, experiencia y riesgo evitado que disparen decisiones concretas, llegando incluso a ajustar o cancelar el proyecto si la justificación de valor desaparece.',
        'Principio 3 — Calidad incorporada (Embed Quality Into Processes and Deliverables): la calidad equivale a conformidad con requisitos más aptitud para el uso (fitness for use), eficiencia y mejora continua, pudiendo incluir umbrales de tiempo y costo cuando el valor depende de ellos. Inspeccionar la calidad solo al final acumula requisitos ambiguos, diseño sin criterios y pruebas tardías que generan retrabajo y demoras costosas. Incorporar calidad desde el inicio implica definir [[term:acceptance_criteria]] claros, acordar una [[term:dod]] explícita, revisar arquitectura temprano, automatizar pruebas y sostener [[term:feedback]] frecuente. En software, que el código compile no basta: deben verificarse seis capas de calidad antes de declarar terminado un incremento: funcional, seguridad, rendimiento, confiabilidad, mantenibilidad y usabilidad.',
      ],
      keyBullets: [
        {
          label: 'Antipatrón de optimización local',
          detail: 'Cada área maximiza su indicador interno (costo de compra, cantidad de features, fecha) destruyendo el desempeño global.',
        },
        {
          label: 'Feature-centric vs. Value-centric',
          detail: 'Menos capacidades bien priorizadas y adoptadas superan a un sistema sobrecargado que nadie usa.',
        },
        {
          label: 'Calidad en 6 capas de software',
          detail: 'Funcional, seguridad, rendimiento, confiabilidad, mantenibilidad y usabilidad verificadas antes de Done.',
        },
        {
          label: 'Prevención > Inspección tardía',
          detail: 'Detectar un defecto tras el go-live cuesta exponencialmente más que prevenirlo en diseño y requisitos.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Evitando la optimización local y la calidad tardía en SaludConecta',
        body: 'Compras propuso contratar la API de videollamada más económica, pero un análisis holístico reveló que carecía de cifrado extremo a extremo exigido por el área clínica y duplicaría la latencia en zonas rurales. El equipo aplicó enfoque en valor recortando 14 módulos secundarios para lanzar primero reservas y receta digital con métricas de adopción (% de citas efectivas) y exigió como DoD pruebas automáticas de seguridad y latencia menor a 300 ms antes de cada entrega.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: El peligro de la optimización local y las métricas vanidosas',
        standardView:
          'Cada dominio tiene sus propias metas, presupuestos, entregables y listas de verificación de calidad.',
        practicalView:
          'En proyectos reales de software, el mayor destructor de valor ocurre cuando un área celebra su éxito parcial mientras hunde al resto: un equipo de desarrollo que entrega 30 pantallas sin consultar seguridad ni usabilidad crea deuda técnica y rechazo. Evalúa siempre el impacto cruzado antes de aprobar un cambio.',
      },
      diagrams: ['principles-wheel'],
    },
    {
      id: 'u1-c02-t02',
      order: 2,
      title: 'Principios 4, 5 y 6: Liderazgo Responsable, Sostenibilidad y Cultura Empoderada',
      badge: 'Diapositivas 28–31, 33–36, 38–41',
      estimatedMinutes: 10,
      sourceSlides: [28, 29, 30, 31, 33, 34, 35, 36, 38, 39, 40, 41],
      summaryLead:
        'Los otros tres principios ponen en el centro a las personas y al horizonte futuro: responder con integridad por las decisiones, diseñar software sostenible en lo humano, económico y ambiental, y empoderar con límites claros.',
      explanation: [
        'Principio 4 — Liderazgo responsable (Be an Accountable Leader): un líder con [[term:accountability]] reúne seis rasgos: integridad, honestidad y equidad (fairness) para decidir por el bien común; autoconciencia; respeto, humildad y disponibilidad para remover barreras; flexibilidad y adaptabilidad sin perder valores; liderazgo compartido; y rendición de cuentas por decisiones y objetivos de negocio. No promete ausencia de problemas, sino transparencia y respuesta oportuna. Además, liderazgo no equivale a autoridad jerárquica: la autoridad proviene del cargo y permite aprobar o asignar, mientras que el liderazgo influye, inspira y puede surgir de cualquier integrante con credibilidad. La clave es la [[term:psychological_safety]]: cuando un equipo teme "quedar mal" y oculta señales de alerta, la gobernanza queda ciega. El ciclo sano va de Señal → Voz → Escala → Decisión → Aprendizaje.',
        'Principio 5 — Sostenibilidad (Integrate Sustainability Within All Project Areas): amplía el horizonte del valor más allá del corto plazo y de los actores inmediatos mediante el triple resultado (People, Profit, Planet). En software y TI esto se gestiona con decisiones concretas en seis frentes: arquitectura cloud eficiente (auto-scaling y regiones adecuadas), accesibilidad e inclusión (estándares WCAG, dispositivos de baja gama y conectividad limitada), mantenibilidad (evitar deuda técnica que encarece 5 a 10 años de operación), minimización y privacidad de datos, vida útil del hardware y control de residuos electrónicos, y cuidado de las personas frente a fatiga del cambio y carga cognitiva. La sostenibilidad debe atravesar los siete dominios: desde objetivos ESG en gobernanza hasta el costo total de vida en finanzas y los impactos en comunidades no usuarias.',
        'Principio 6 — Cultura empoderada (Build an Empowered Culture): empoderar no significa anarquía ni "que cada uno haga lo que quiera". La anarquía nace cuando hay roles ambiguos, decisiones contradictorias y accountability difusa. El verdadero empoderamiento combina seis pilares: confianza mutua para discrepar sin castigo, claridad de roles, un [[term:team_agreement]] explícito, aprovechamiento de la diversidad, habilidades interpersonales y participación temprana de interesados. Funciona cuando la autonomía está delimitada por objetivos medibles, [[term:decision_rights]] claros y [[term:guardrails]] (umbrales seguros de presupuesto, calidad y escalamiento). Un Team Agreement plasma normas concretas sobre decisiones, canales de comunicación, calidad ([[term:dod]]), manejo de conflictos, disponibilidad y conducta aceptable.',
      ],
      keyBullets: [
        {
          label: 'Autoridad ≠ Liderazgo',
          detail: 'La autoridad viene del rol; el liderazgo se gana con ejemplo, transparencia y seguridad psicológica.',
        },
        {
          label: 'Triple Bottom Line en TI',
          detail: 'People (inclusión y carga laboral), Profit (TCO y deuda técnica), Planet (cómputo y e-waste).',
        },
        {
          label: 'Empoderamiento ≠ Anarquía',
          detail: 'El equipo decide con autonomía dentro de guardrails explícitos y un Team Agreement pactado.',
        },
        {
          label: 'Norma dorada de escalamiento',
          detail: 'Todo riesgo que amenace un criterio crítico se escala en menos de 24 h sin castigar al mensajero.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Guardrails, Team Agreement y sostenibilidad en SaludConecta',
        body: 'El equipo de SaludConecta pactó un Team Agreement donde los desarrolladores pueden refactorizar módulos internos y ajustar historias menores sin permiso del comité (autonomía dentro de guardrails), pero cualquier cambio que afecte cifrado clínico o supere 2 días de desvío se escala en menos de 24 horas sin represalias. Para cumplir sostenibilidad, diseñaron la app web progresiva ligera para funcionar en redes 3G rurales (People) y con apagado automático de entornos de prueba nocturnos (Profit + Planet).',
      },
      professorMindset: {
        title: 'Criterio del Profesor: La autonomía falla cuando crece más rápido que la claridad',
        standardView:
          'PMBOK® 8 promueve equipos empoderados, autoorganizados y con seguridad psicológica.',
        practicalView:
          'Dar "libertad total" sin definir primero qué decisiones puede tomar el equipo, qué umbrales exigen escalamiento y cuál es la Definition of Done produce caos y parálisis. Primero construye los guardrails y el Team Agreement; luego suelta el control operativo.',
      },
      diagrams: [],
      miniExercise: {
        title: 'Criterio de Liderazgo, Sostenibilidad y Cultura',
        instructions: 'Identifica qué concepto explica mejor cada decisión práctica.',
        choices: ['Seguridad psicológica', 'Sostenibilidad (People/Profit/Planet)', 'Guardrails y Team Agreement'],
        items: [
          {
            id: 'c2-p456-1',
            statement: 'Un analista junior reporta un error grave de diseño en la reunión diaria y el PM agradece la alerta temprana en lugar de recriminarlo.',
            answer: 'Seguridad psicológica',
            rationale: 'Permite que las señales de riesgo suban a tiempo antes de convertirse en fallas de producción.',
          },
          {
            id: 'c2-p456-2',
            statement: 'El equipo acuerda por escrito que cualquier ajuste de base de datos requiere revisión entre pares y los incidentes de seguridad se escalan en 4 horas.',
            answer: 'Guardrails y Team Agreement',
            rationale: 'Define límites seguros y reglas operativas claras que habilitan autonomía sin anarquía.',
          },
          {
            id: 'c2-p456-3',
            statement: 'Se optimiza la interfaz para lectores de pantalla y conexiones móviles lentas, evitando además deuda técnica costosa de mantener a 5 años.',
            answer: 'Sostenibilidad (People/Profit/Planet)',
            rationale: 'Integra inclusión de usuarios (People) y viabilidad económica de largo plazo (Profit).',
          },
        ],
      },
    },
    {
      id: 'u1-c02-t03',
      order: 3,
      title: 'Entorno del Proyecto (EEFs, OPAs y Estructura) y Ética Profesional',
      badge: 'Diapositivas 43–46, 48–50',
      estimatedMinutes: 9,
      sourceSlides: [43, 44, 45, 46, 48, 49, 50],
      summaryLead:
        'Todo proyecto opera condicionado por factores que no controla (EEFs), activos que sí puede reutilizar (OPAs), una estructura de poder organizacional y un código ético exigible en situaciones de presión.',
      explanation: [
        'Los Factores Ambientales de la Empresa ([[term:eef]]) son condiciones fuera del control directo del equipo que influyen, restringen o dirigen el proyecto. Se dividen en EEFs internos (cultura, estructura, distribución geográfica, infraestructura TI, disponibilidad de recursos, capacidades del personal y capacidad financiera) y EEFs externos (mercado, cultura social, leyes, estándares regulatorios, inflación o tipo de cambio, geopolítica y tecnologías emergentes). Nunca deben usarse como excusa ("no pudimos porque la ley cambió"), sino incorporarse como entradas en planificación, riesgos, gobernanza y [[term:tailoring]].',
        'Frente a los EEFs están los Activos de los Procesos de la Organización ([[term:opa]]): plantillas, políticas, procedimientos, repositorios de lecciones aprendidas e históricos propios de la empresa que SÍ están bajo control interno, pueden reutilizarse, actualizarse y adaptarse para acelerar y estandarizar el trabajo. Un ejemplo nítido: la Ley de Protección de Datos es un EEF externo que restringe; la plantilla corporativa de evaluación de impacto en privacidad (DPIA) es un OPA interno que habilita el cumplimiento.',
        'La estructura organizacional determina cuánta autoridad real tiene el gestor y qué tan disponibles están los recursos: en una organización funcional o matriz débil, la autoridad y disponibilidad son bajas (el PM actúa casi como coordinador frente a gerentes de área); en una matriz balanceada se comparte autoridad (baja-moderada); en una matriz fuerte sube a moderada-alta; en una organización orientada a proyectos (project-oriented) es alta o casi total con equipo dedicado; y en entornos virtuales o híbridos resulta variable, exigiendo reglas explícitas de coordinación.',
        'Finalmente, la ética profesional según el Código de Ética y Conducta Profesional del [[term:pmi]] (vigente desde el 17 de noviembre de 2025) descansa en cuatro valores: Responsabilidad (asumir decisiones y compromisos), Respeto (considerar dignidad, diferencias y recursos), Fairness o imparcialidad (decidir objetivamente y declarar conflictos de interés) y Honestidad (actuar con verdad y transparencia). Para resolver dilemas reales —como maquillar un [[term:kpi]], evaluar a un proveedor conocido, usar datos reales de pacientes en pruebas sin permiso, entregar salidas de IA generativa sin validar, ocultar vulnerabilidades antes del [[term:golive]] o sobrecargar siempre al mismo integrante— aplicamos un marco de 6 pasos: (1) Reconocer el conflicto de valores, (2) Recolectar hechos separando datos de supuestos, (3) Identificar afectados, (4) Probar alternativas (legalidad, valores, transparencia, reversibilidad), (5) Decidir y documentar el racional, y (6) Reflexionar qué control de gobernanza debe ajustarse.',
      ],
      keyBullets: [
        {
          label: 'EEF vs. OPA',
          detail: 'EEF condiciona sin control del equipo (leyes, mercado, cultura); OPA se reutiliza y actualiza (plantillas, históricos).',
        },
        {
          label: 'Espectro de estructuras',
          detail: 'Funcional / Matriz Débil (autoridad baja) → Balanceada → Matriz Fuerte → Project-Oriented (autoridad alta).',
        },
        {
          label: '4 valores éticos PMI (Nov 2025)',
          detail: 'Responsabilidad, Respeto, Fairness (imparcialidad) y Honestidad.',
        },
        {
          label: 'Prueba ácida ética',
          detail: '¿Estarías cómodo explicando públicamente esta decisión y su evidencia a todos los afectados?',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Cruzando EEFs, OPAs y dilema ético en SaludConecta',
        body: 'En SaludConecta, la norma nacional de historia clínica electrónica (EEF externo) exige cifrado y consentimiento trazable; la clínica opera en matriz balanceada (EEF interno) donde los médicos dependen de su jefatura asistencial, y provee su plantilla de análisis de riesgos clínicos (OPA). Cuando un programador sugiere copiar la base de producción con nombres reales de pacientes para acelerar pruebas de rendimiento, el PM aplica el marco ético (Honestidad y Respeto a la privacidad), prohíbe el uso de datos reales y ordena generar datos sintéticos anonimizados.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: La ética necesita controles de gobernanza, no solo buenas intenciones',
        standardView:
          'El código ético exige honestidad, imparcialidad, respeto y responsabilidad individual.',
        practicalView:
          'Si un sponsor pide "poner en verde" un indicador rojo antes de ir al comité, decir que no es tu deber ético, pero además evidencia una falla estructural: tus métricas y tableros deben basarse en umbrales auditables para que nadie pueda maquillar el estado por presión jerárquica.',
      },
      diagrams: [],
      miniExercise: {
        title: 'Clasificación rápida: EEF, OPA y Valor Ético',
        instructions: 'Elige la categoría exacta para cada elemento o dilema del proyecto.',
        choices: ['EEF externo', 'EEF interno', 'OPA', 'Fairness (Ética PMI)'],
        items: [
          {
            id: 'c2-env-1',
            statement: 'Regulación nacional que exige almacenar historias clínicas dentro del país.',
            answer: 'EEF externo',
            rationale: 'Norma legal externa fuera del control del equipo que restringe la arquitectura.',
          },
          {
            id: 'c2-env-2',
            statement: 'Repositorio histórico de estimaciones y plantilla oficial de acta de cierre de la empresa.',
            answer: 'OPA',
            rationale: 'Activo de proceso organizacional reutilizable y adaptable internamente.',
          },
          {
            id: 'c2-env-3',
            statement: 'Estructura de matriz débil y escasez de especialistas cloud dentro de la compañía.',
            answer: 'EEF interno',
            rationale: 'Condición interna preexistente de la empresa que limita autoridad y capacidad.',
          },
          {
            id: 'c2-env-4',
            statement: 'Declarar un vínculo familiar con un proveedor postor y apartarse de la evaluación técnica.',
            answer: 'Fairness (Ética PMI)',
            rationale: 'Garantiza imparcialidad y gestión transparente de conflictos de interés.',
          },
        ],
      },
    },
    {
      id: 'u1-c02-t04',
      order: 4,
      title: 'Gobernanza del Proyecto, Niveles de Escalamiento y Antipatrones',
      badge: 'Diapositivas 52–56',
      estimatedMinutes: 7,
      sourceSlides: [52, 53, 54, 55, 56],
      summaryLead:
        'La gobernanza traduce la estrategia organizacional en reglas concretas de decisión, supervisión y escalamiento antes de que estalle una crisis.',
      explanation: [
        'Conviene separar dos niveles: la gobernanza organizacional marca el rumbo y control de toda la institución (estrategia, políticas, cumplimiento y alineación de portafolios, programas y operaciones), mientras que la gobernanza del proyecto es el marco específico y adaptable que define roles, [[term:decision_rights]], comités, matrices [[term:raci]], rutas de escalamiento y mecanismos para supervisar valor, riesgos, cambios y desempeño.',
        'Existen dos modelos extremos que se adaptan según el contexto: el modelo Structured (más común en entornos predictivos o altamente regulados) se apoya en un sponsor ejecutivo, PMO o junta de gobierno, un PM integrador y compuertas de control explícitas; el modelo Self-governed (más habitual en entornos adaptativos) distribuye la responsabilidad en el equipo con autonomía, [[term:guardrails]], objetivos comunes y [[term:feedback]] frecuente. Ninguno es superior por defecto: la autogobernanza sin límites claros fragmenta las decisiones, y el exceso de estructura asfixia el aprendizaje.',
        'Todo marco de gobernanza útil debe especificar seis elementos: (1) Decision rights (quién puede aprobar qué), (2) [[term:oversight]] (qué se revisa y con qué frecuencia), (3) Escalamiento (umbrales numéricos y ruta formal), (4) Información (reportes, KPIs y evidencia), (5) Compliance (leyes, políticas y criterios éticos) y (6) Feedback para ajustar la propia gobernanza.',
        'La escalera de escalamiento de cuatro niveles debe diseñarse antes de la crisis: Nivel 0 · Equipo (decisiones cotidianas dentro de guardrails, como reasignar tareas con impacto menor o igual a 2 días); Nivel 1 · PM (trade-offs dentro de tolerancias aprobadas o uso acotado de reserva); Nivel 2 · Sponsor / [[term:ccb]] (cambios que afectan la [[term:baseline]] de alcance, plazo o presupuesto por encima del umbral); y Nivel 3 · Steering / Ejecutivo (decisiones de continuidad, inversión mayor, riesgo estratégico o cancelación). Esto previene los seis antipatrones clásicos: comités sin poder de decisión, sponsor ausente, reportes decorativos sin decisión asociada, gobernanza excesiva, escalamiento político saltando canales y cambios informales que generan [[term:scope_creep]].',
      ],
      keyBullets: [
        {
          label: 'Gobernanza organizacional vs. proyecto',
          detail: 'La primera dicta políticas y portafolio; la segunda diseña cómo decide una iniciativa concreta.',
        },
        {
          label: 'Structured vs. Self-governed',
          detail: 'Control explícito con gates vs. autonomía guiada por guardrails y objetivos comunes.',
        },
        {
          label: 'Escalera 0 → 1 → 2 → 3',
          detail: 'Equipo (guardrails) → PM (tolerancias) → Sponsor/CCB (baseline) → Steering (continuidad).',
        },
        {
          label: 'Just enough governance',
          detail: 'Suficiente control para proteger el valor sin convertir al proyecto en burocracia paralizante.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Escalera de decisión y prevención de antipatrones en SaludConecta',
        body: 'En SaludConecta, el equipo (Nivel 0) ajusta el diseño de pantallas dentro del sprint; el PM (Nivel 1) puede aprobar desvíos de hasta 5 días o 3 % del presupuesto usando contingencia; un cambio que modifique la fecha de integración con farmacia o cueste más de 3 % sube al CCB/Sponsor (Nivel 2); y pausar la expansión regional recae en el Directorio Ejecutivo (Nivel 3). Así se evita que un médico jefe pida cambios informales directo al programador (scope creep) o que los comités debatan horas sin autoridad.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Un escalamiento tardío suele ser un fallo de diseño, no mala suerte',
        standardView:
          'Los planes de gobernanza establecen roles, comités y reportes periódicos de seguimiento.',
        practicalView:
          'Si tu reporte semanal muestra KPIs verdes pero nadie sabe qué umbral dispara una decisión, estás haciendo "reportes decorativos". Toda métrica en un tablero debe estar amarrada a un disparador claro: si supera X, se escala a Y en menos de Z horas.',
      },
      diagrams: [],
    },
    {
      id: 'u1-c02-t05',
      order: 5,
      title: 'Roles del Proyecto, Competencias del PM y Evidencia de Semana 2',
      badge: 'Diapositivas 58–66',
      estimatedMinutes: 8,
      sourceSlides: [58, 59, 60, 61, 62, 63, 64, 65, 66],
      summaryLead:
        'Un proyecto entrega valor mediante siete funciones esenciales repartidas entre Sponsor, PM, Product Owner, Cliente, Equipo y Usuarios; nunca confundas un título en el organigrama con el cumplimiento real de estas funciones.',
      explanation: [
        'PMBOK® 8 identifica siete funciones indispensables que alguien debe cumplir sin importar el tamaño del proyecto: (1) Oversight y coordinación para alinear el trabajo; (2) Solicitar y gestionar feedback continuo; (3) Facilitar y dar soporte removiendo obstáculos; (4) Realizar el trabajo técnico que produce entregables; (5) Aplicar conocimiento especializado; (6) Aportar dirección e insight conectando con la estrategia organizacional; y (7) Proveer los recursos humanos y financieros necesarios.',
        'Para liderar estas funciones, el equipo de dirección de proyectos (Project Management Team) necesita equilibrar cuatro bloques de competencias: [[term:power_skills]] (pensamiento crítico, juicio, motivación, negociación y manejo de conflictos), Business Acumen (estrategia, industria, [[term:business_case]] y finanzas), Ways of Working (enfoques predictivo, adaptativo, híbrido y gestión del cambio) y Results (resolver problemas, ejecutar, influir y navegar la política organizacional). El PM no tiene que ser el mejor programador del equipo; su valor radica en integrar negocio, personas, forma de trabajo y resultados.',
        'Los roles externos e internos tienen responsabilidades no delegables. El [[term:sponsor]] conecta el proyecto con la estrategia, asegura recursos, toma decisiones fuera de la autoridad del PM, remueve bloqueos ejecutivos y protege los beneficios; su ausencia compromete directamente el resultado. El Cliente define necesidades y valida o acepta el valor desde quien paga o recibe la solución. El [[term:product_owner]] prioriza el valor del producto y mantiene el foco en capacidades que justifican la inversión. Por su parte, el Project Team ejecuta el trabajo técnico, los Usuarios Finales validan la utilidad real de forma continua (no solo al final) y otros [[term:stakeholder]] como reguladores, proveedores y operaciones pueden determinar el éxito aun sin usar el sistema directamente.',
        'Para consolidar la Semana 2 del Proyecto Integrador (insumo directo de PE1), cada equipo produce cuatro evidencias aplicadas —no definiciones copiadas del manual—: (1) Matriz de aplicación de los 6 principios mostrando decisión concreta, artefacto/evidencia y riesgo si se ignora; (2) Análisis del entorno explicando cómo impactan sus EEFs internos/externos y OPAs; (3) Propuesta de gobernanza con Sponsor, PM, decision rights, escalamiento con umbrales (ej. PM hasta 5 días o 3 %, CCB para línea base, Sponsor para continuidad o más de 10 %) y reporting; y (4) Mapa de roles asignando las 7 funciones. Con ello quedamos listos para elegir ciclos de vida, enfoques de desarrollo y tailoring en la Clase 3.',
      ],
      keyBullets: [
        {
          label: '7 funciones esenciales',
          detail: 'Oversight, feedback, facilitar, ejecutar trabajo, aportar expertise, dar dirección y proveer recursos.',
        },
        {
          label: '4 competencias del PM',
          detail: 'Power Skills, Business Acumen, Ways of Working y orientación a Results.',
        },
        {
          label: 'Roles no delegables',
          detail: 'Sponsor (estrategia/recursos/beneficios), Customer (acepta valor), Product Owner (prioriza backlog/valor).',
        },
        {
          label: 'Entregable Semana 2 (PE1)',
          detail: 'Matriz 6 principios + impacto EEF/OPA + gobernanza con thresholds + mapa de roles.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Mapa de roles y umbrales para SaludConecta en Semana 2',
        body: 'En SaludConecta, la Directora Médica funge como Sponsor (asegura presupuesto y alinea a los jefes de servicio), el Gerente de Clínica representa al Customer que valida retorno operativo, el Product Owner clínico prioriza qué especialidades entran primero al MVP, los médicos y recepcionistas participan como End Users en pruebas quincenales y el área de Seguridad Informática actúa como stakeholder regulador con veto sobre vulnerabilidades críticas.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Título en la firma no equivale a rol activo',
        standardView:
          'El acta constitutiva nombra formalmente a un Sponsor, un Project Manager y los miembros del equipo.',
        practicalView:
          'Nombrar a un gerente ocupado como Sponsor "de papel" que nunca asiste a revisiones ni destraba bloqueos destruye el proyecto igual que no tenerlo. Antes de arrancar, valida quién tiene tiempo, autoridad real e interés para ejercer cada una de las 7 funciones.',
      },
      diagrams: [],
    },
  ],
  closingCase: {
    id: 'u1-c02-case',
    title: 'Caso Real de Cierre: NASA Commercial Crew y Boeing Starliner',
    subtitle: 'Cuando una cápsula puede llegar al espacio pero el sistema completo aún no demuestra confiabilidad, certificación y valor (NASA OIG, IG-26-011)',
    sourceSlides: [2, 3, 4, 26],
    context:
      'En el programa Commercial Crew de la NASA para transportar astronautas a la Estación Espacial Internacional, Boeing desarrolló la nave Starliner bajo auditoría continua de la Oficina del Inspector General (NASA OIG, informe IG-26-011, 30 de junio de 2026). Tras tres pruebas de vuelo con incidentes inesperados, la nave seguía sin certificación operativa completa.',
    whatWentWrong:
      'Aunque el vehículo logró volar, el sistema completo enfrentó tensiones severas entre plazo, costo, seguridad, certificación y continuidad de misión: se registraron US$127.9 millones en pagos cuestionados por NASA OIG, se asignaron US$17 millones adicionales para acelerar vuelos alternativos de SpaceX y para 2026 se previó volar Starliner-1 sin tripulación para priorizar la seguridad. Como muestra este caso, la complejidad surge cuando una decisión "correcta" en un área produce efectos indeseados en otra; los 6 principios de [[term:pmbok]] 8 sirven precisamente como criterios de juicio frente a trade-offs reales.',
    sixLenses: [
      {
        code: '1',
        name: 'Visión holística',
        question: '¿Cómo interactúa el sistema completo más allá de un vuelo aislado?',
        diagnosis:
          'Propulsión, software de vuelo, certificación, operaciones en órbita y proveedor alternativo (SpaceX) forman un sistema interdependiente donde cada falla técnica repercute en presupuesto y continuidad de la estación.',
        linkedSectionId: 'u1-c02-t01',
      },
      {
        code: '2',
        name: 'Enfoque en valor',
        question: '¿El valor de misión supera al simple entregable físico?',
        diagnosis:
          'Lanzar una cápsula al espacio es un output parcial; el valor real exige transporte tripulado certificado, seguro y confiable sin poner en riesgo la misión ni obligar a gastos compensatorios de US$17M.',
        linkedSectionId: 'u1-c02-t01',
      },
      {
        code: '3',
        name: 'Calidad incorporada',
        question: '¿La seguridad y confiabilidad se diseñaron y validaron antes de volar?',
        diagnosis:
          'Tres vuelos de prueba con problemas inesperados evidencian brechas de verificación, validación y criterios de salida built-in antes de autorizar hitos críticos de vuelo y certificación.',
        linkedSectionId: 'u1-c02-t01',
      },
      {
        code: '4',
        name: 'Liderazgo responsable',
        question: '¿Hubo accountability y decisiones difíciles ante la presión de calendario?',
        diagnosis:
          'Decidir que Starliner-1 vuele sin tripulación en 2026 para proteger vidas y auditar US$127.9M en pagos cuestionados refleja la tensión entre presión de fecha y liderazgo responsable.',
        linkedSectionId: 'u1-c02-t02',
      },
      {
        code: '5',
        name: 'Sostenibilidad',
        question: '¿Se protegieron los costos, contratos y continuidad de largo plazo?',
        diagnosis:
          'Los sobrecostos, pagos cuestionados y retrasos de certificación amenazan la sostenibilidad financiera y operativa del acceso redundante de EE. UU. a la órbita baja.',
        linkedSectionId: 'u1-c02-t02',
      },
      {
        code: '6',
        name: 'Cultura empoderada',
        question: '¿Pudieron los equipos escalar riesgos técnicos sin temor antes de los vuelos?',
        diagnosis:
          'En proyectos aeroespaciales y de software crítico, si la cultura desalienta elevar anomalías tempranas por presión política o contractual, los defectos estallan en operación.',
        linkedSectionId: 'u1-c02-t04',
      },
    ],
    takeaways: [
      'Principios = mindset profesional; dominios y procesos = mechanics que los vuelven práctica.',
      'Visión holística evita que la optimización local de un área dañe al sistema completo.',
      'El enfoque en valor exige outcomes verificables y adopción real, no solo funcionalidades entregadas.',
      'La calidad se diseña y verifica desde los requisitos y la DoD, no al final antes del go-live.',
      'Liderazgo responsable y cultura empoderada combinan transparencia ética, seguridad psicológica y guardrails.',
      'EEFs condicionan sin control directo; OPAs habilitan conocimiento reutilizable; gobernanza y roles definen quién decide y quién responde.',
    ],
    linkedSectionIds: ['u1-c02-t00', 'u1-c02-t01', 'u1-c02-t02', 'u1-c02-t03', 'u1-c02-t04', 'u1-c02-t05'],
  },
  bridgeOut:
    'Con el mindset de los 6 principios, el análisis del entorno y la gobernanza definidos, en la Clase 3 aprenderemos a estructurar el ciclo de vida, seleccionar entre enfoque predictivo, adaptativo o híbrido, diseñar la cadencia de entrega y aplicar tailoring deliberado.',
  mediaCards: [
    {
      id: 'media-c2-1',
      title: 'Guía rápida: Los 6 Principios de PMBOK® 8 agrupados en 3 ejes de Mindset',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Esquema mental para recordar qué principio invocar ante un dilema en examen o en comité de proyecto.',
      keyPoints: [
        'Proactivo ("¿Qué no estoy viendo?"): Visión holística + Calidad incorporada.',
        'Ownership ("¿Qué debo asumir y habilitar?"): Liderazgo responsable + Cultura empoderada.',
        'Value-Driven ("¿Esto realmente vale la pena?"): Enfoque en valor + Sostenibilidad.',
      ],
    },
    {
      id: 'media-c2-2',
      title: 'Checklist práctico: EEF vs. OPA y Escalera de Gobernanza (Niveles 0–3)',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Diferencia al instante qué restricciones vienen del entorno frente a qué activos puedes adaptar, y define umbrales de escalamiento.',
      keyPoints: [
        'Si no lo controla el equipo y condiciona (ley, mercado, matriz organizacional, skills): es EEF.',
        'Si es propiedad interna reutilizable y actualizable (plantilla, política, repositorio de lecciones): es OPA.',
        'Define thresholds explícitos por nivel (Equipo 0 → PM 1 → Sponsor/CCB 2 → Steering 3) antes de arrancar.',
      ],
    },
  ],
  excludedSlides: [
    { slide: 1, reason: 'cover', note: 'Portada de la Clase 2: Principios, entorno, ética, gobernanza y roles.' },
    { slide: 8, reason: 'divider', note: 'Separador visual de sección 1: Principios y mindset.' },
    { slide: 12, reason: 'divider', note: 'Separador visual de sección 2: Principio 1 · Visión holística.' },
    { slide: 17, reason: 'divider', note: 'Separador visual de sección 3: Principio 2 · Enfoque en valor.' },
    { slide: 22, reason: 'divider', note: 'Separador visual de sección 4: Principio 3 · Calidad incorporada.' },
    { slide: 27, reason: 'divider', note: 'Separador visual de sección 5: Principio 4 · Liderazgo responsable.' },
    { slide: 32, reason: 'divider', note: 'Separador visual de sección 6: Principio 5 · Sostenibilidad.' },
    { slide: 37, reason: 'divider', note: 'Separador visual de sección 7: Principio 6 · Cultura empoderada.' },
    { slide: 42, reason: 'divider', note: 'Separador visual de sección 8: Entorno del proyecto.' },
    { slide: 47, reason: 'divider', note: 'Separador visual de sección 9: Ética profesional.' },
    { slide: 51, reason: 'divider', note: 'Separador visual de sección 10: Gobernanza del proyecto.' },
    { slide: 57, reason: 'divider', note: 'Separador visual de sección 11: Roles y funciones del proyecto.' },
  ],
};

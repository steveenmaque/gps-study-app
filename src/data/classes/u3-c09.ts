import type { ClassContent } from '@/types/curriculum';

export const classU3C09: ClassContent = {
  id: 'u3-c09',
  week: 9,
  unitId: 'U3',
  title: 'Clase 9 · Ejecución del Proyecto, QA, Conocimiento e Incidentes',
  subtitle:
    'Executing Focus Area en PMBOK® 8, kickoff efectivo, gestión de issues y triage, Quality Assurance (QA vs. QC), aprendizaje continuo, liderazgo situacional, comunicaciones RAG, respuesta a incidentes (3C / War Room) y ejecución en 2026.',
  sourcePdf: 'clase09.pdf',
  totalSlides: 78,
  learningOutcomes: [
    'Traducir un plan integrado (PE2) en trabajo coordinado mediante kickoff efectivo, ritmo operativo y manejo de dependencias.',
    'Distinguir con precisión Risk, Issue, Defect y Change Request, ejecutando triage por impacto y urgencia con escalamiento gobernado.',
    'Diferenciar Quality Assurance (proceso preventivo), Quality Control (inspección de entregables) y Testing dentro de un SDLC con quality gates.',
    'Capturar y transferir conocimiento explícito y tácito durante la ejecución mediante retrospectivas, lecciones aprendidas y blameless postmortems.',
    'Aplicar liderazgo situacional, gestión de conflictos e involucramiento activo de interesados con reportes RAG honestos y respuesta a incidentes.',
    'Integrar prácticas de ejecución 2026 (DORA/IA como amplificador, progressive delivery y observabilidad) en las evidencias de Semana 9.',
  ],
  bridgeIn:
    'Tras consolidar el Plan Integrado PE2 en la Clase 7 y rendir el Examen Parcial en la Semana 8, entramos a la Unidad 3 (Ejecución, Adquisiciones y Control). Aquí el reto cambia por completo: los planes en papel no entregan software por sí solos; debemos convertir esas líneas base en código funcionando, calidad asegurada, issues resueltos y aprendizaje real bajo presión.',
  sections: [
    {
      id: 'u3-c09-t00',
      order: 0,
      title: 'Inicio: Mesa de Decisión, Sílabo y Propósito de la Ejecución',
      badge: 'Diapositivas 4–6',
      estimatedMinutes: 4,
      sourceSlides: [4, 5, 6],
      summaryLead:
        'Ejecutar un proyecto de software no consiste en "tachar tareas de una lista", sino en una coordinación socio-técnica continua orientada al valor.',
      explanation: [
        'La Clase 9 arranca con una mesa de decisión de cinco roles que explican qué destruye una buena ejecución: el [[term:pmp]] señala que el plan orienta pero la ejecución exige coordinación y decisiones constantes; el QA Lead advierte que inspeccionar la calidad al final genera retrabajo caro; el Engineering Manager alerta que la velocidad sin [[term:guardrails]] multiplica el [[term:blast_radius]]; el People Lead recuerda que las fallas rara vez son solo técnicas pues involucran confianza, foco y responsabilidad; y el SRE enfatiza que un incidente bien gestionado se vuelve conocimiento mientras uno mal gestionado se repite.',
        'Según el sílabo de Semana 9, esta sesión inaugura el Área de Enfoque de Ejecución y produce evidencias concretas para el entregable PE3: acta de [[term:kickoff]], registro de issues ([[term:issue_log]]), reporte ejecutivo de avance, evidencia de [[term:qa]] y captura de conocimiento.',
      ],
      keyBullets: [
        {
          label: 'Pregunta guía',
          detail: '¿Cómo convertimos un plan correcto en ejecución confiable bajo presión real?',
        },
        {
          label: 'Consenso clave',
          detail: 'Ejecución = coordinación socio-técnica orientada a valor, no simple despacho de tareas.',
        },
        {
          label: 'Evidencias Semana 9',
          detail: 'Kickoff, Issue Log vivo, Status Report RAG, Quality Gate QA y registro de Lessons Learned.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'El salto de PE2 al arranque de construcción en SaludConecta',
        body: 'Con el presupuesto y cronograma aprobados tras el Parcial, el equipo de SaludConecta empieza a construir la API de receta electrónica y el módulo móvil. En la primera semana ya chocan dependencias entre Frontend y Seguridad: sin ritmo operativo, triage de bloqueos y quality gates desde el día uno, el plan perfecto se desmoronaría en 10 días.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c09-t01',
      order: 1,
      title: 'Tema 1: Executing Focus Area, Kickoff y Ritmo Operativo',
      badge: 'Diapositivas 8–17',
      estimatedMinutes: 9,
      sourceSlides: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
      summaryLead:
        'El área de enfoque Executing activa concurrentemente múltiples dominios para transformar el plan en entregables, datos de desempeño y cambios materializados.',
      explanation: [
        'En [[term:pmbok]] 8 (The Standard §4.5.3), el área de enfoque [[term:executing]] reúne los procesos y acciones para completar el trabajo según el curso de acción vigente: coordinar personas, información y proveedores, gestionar el involucramiento de interesados y producir entregables y [[term:value]]. Durante la ejecución operan en paralelo cuatro dominios: Gobernanza (Manage Project Execution, Manage Quality Assurance, Manage Project Knowledge), Interesados (Manage Stakeholder Engagement, Manage Communications), Recursos (Acquire Resources, Lead the Team) y Riesgo (Implement Risk Responses).',
        'La ejecución funciona como un ciclo continuo de valor y [[term:feedback]] (Plan integrado → Autorizar/priorizar → Ejecutar trabajo → Inspeccionar señales → Resolver/aprender → Actualizar), cuya madurez se mide acortando el tiempo entre la señal y la decisión útil. Además, cambia según el enfoque: en [[term:predictive]] coordina paquetes, hitos y cambios formales; en [[term:adaptive]] coordina backlog, iteraciones y pruebas automatizadas; en [[term:hybrid]] combina compuertas de fase con sprints y [[term:cicd]].',
        'El hito que convierte el plan en compromiso colectivo es el [[term:kickoff]]. Nunca debe ser una lectura aburrida de 80 diapositivas del acta constitutiva ni un monólogo del gestor; debe generar claridad, relaciones y primeras decisiones cubriendo seis puntos: propósito y valor, alcance y exclusiones, equipo y [[term:raci]], acuerdos de trabajo y [[term:dod]], riesgos e issues iniciales y acciones para las próximas dos semanas.',
        'Finalmente, el proceso Manage Project Execution recuerda que un cambio aprobado en papel no sirve si no llega al código, la infraestructura y los interesados (request → análisis → aprobación → ejecución → verificación → aprendizaje), apoyado por un ritmo operativo (operating rhythm) de cadencias diaria (impedimentos), bisemanal (dependencias técnicas entre workstreams como Frontend, Backend, Infra y Seguridad), semanal (estado/riesgos/issues), por iteración (review/retro) y mensual (gobernanza y valor).',
      ],
      keyBullets: [
        {
          label: 'Procesos activos en Ejecución',
          detail: 'Gobernanza (3), Interesados (2), Recursos (2) y Riesgo (1) operan de forma concurrente.',
        },
        {
          label: 'Kickoff efectivo',
          detail: 'Define propósito, alcance, RACI, acuerdos de trabajo, riesgos iniciales y próximos 14 días.',
        },
        {
          label: 'Aprobado ≠ Implementado',
          detail: 'Todo cambio aprobado exige dueño, implementación técnica, evidencia de verificación y actualización.',
        },
        {
          label: 'Operating Rhythm',
          detail: 'Cadencias diaria, técnica, semanal, por iteración y mensual mantienen alineados los frentes.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Kickoff y sincronización de dependencias en SaludConecta',
        body: 'Durante el kickoff de 45 minutos, SaludConecta acuerda la RACI y los horarios de trabajo. En la reunión técnica del martes detectan que el workstream de Backend atrasó el contrato de la API de citas, bloqueando a Frontend. En lugar de esperar al viernes, el Tech Lead y el PM deciden publicar un stub temporal con contrato OpenAPI acordado para no frenar las pantallas.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: El kickoff crea compromiso, no lee documentos',
        standardView:
          'Manage Project Execution coordina trabajo autorizado, datos de desempeño y ejecución de cambios aprobados.',
        practicalView:
          'Si convocas un kickoff para leer en voz alta el Project Charter durante una hora, perderás la atención del equipo técnico desde el minuto cinco. Usa ese tiempo para aclarar derechos de decisión, acordar la Definition of Done y resolver los bloqueos de las primeras dos semanas.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c09-t02',
      order: 2,
      title: 'Tema 2: Gestión de Issues, Triage y Umbrales de Escalamiento',
      badge: 'Diapositivas 18–24',
      estimatedMinutes: 8,
      sourceSlides: [18, 19, 20, 21, 22, 23, 24],
      summaryLead:
        'Separar riesgos futuros de issues actuales, defectos y solicitudes de cambio evita confusiones operativas y permite escalar por umbrales objetivos, no por pánico.',
      explanation: [
        'Durante la ejecución es imprescindible no mezclar cuatro conceptos: Risk (¿qué podría ocurrir?, ej. el proveedor podría atrasarse), Issue o incidente/problema actual (¿qué ya está ocurriendo?, ej. el proveedor ya incumplió el hito), Defect (¿qué no cumple especificación técnica?, ej. la API devuelve datos erróneos) y Change (¿qué modificaremos?, ej. agregar autenticación MFA a todos los usuarios). Un mismo evento puede nacer como riesgo, materializarse en issue y derivar en una solicitud de cambio.',
        'La gestión de incidentes sigue un ciclo mínimo de seis pasos: Detectar → Registrar → [[term:triage]] → Asignar owner → Resolver o escalar → Verificar cierre. El [[term:issue_log]] nunca es un cementerio de quejas; cada entrada registra hechos observables (sin confundir hipótesis con hechos), impacto, dueño único, siguiente acción con fecha límite, nivel de escalamiento y evidencia de cierre (cerrar exige prueba verificable, no un "parece resuelto").',
        'En el [[term:triage]], severidad o impacto no equivale a urgencia ni a prioridad. La matriz Impacto × Urgencia distingue cuatro respuestas: Alto impacto y Alta urgencia activa [[term:war_room]] y escalamiento inmediato; Alto impacto y Baja urgencia exige planificar y atacar la causa raíz; Bajo impacto y Alta urgencia se delega para resolución rápida; y Bajo impacto y Baja urgencia se agrupa en el backlog.',
        'Finalmente, los umbrales de escalamiento deben pactarse antes de necesitarlos en cuatro niveles: Equipo (dentro de sus tolerancias), Project Manager (trade-offs y dependencias), Sponsor o Steering Committee (cambios de línea base, presupuesto > 10 % o hitos críticos) y Nivel Ejecutivo/Crisis (impacto regulatorio, reputacional o caída > 30 min). Ante una falla crítica con presión del sponsor para "seguir adelante", el gestor separa mitigación inmediata, diagnóstico técnico, decisión de lanzamiento y comunicación.',
      ],
      keyBullets: [
        {
          label: '4 conceptos distintos',
          detail: 'Risk (potencial) · Issue (actual) · Defect (incumplimiento técnico) · Change (modificación).',
        },
        {
          label: '3 reglas del Issue Log',
          detail: 'Owner + próxima acción verificable; escalar por umbral/autoridad; cerrar solo con evidencia.',
        },
        {
          label: 'Matriz de Triage',
          detail: 'Impacto × Urgencia separa lo que va a War Room de lo que se planifica, delega o agrupa.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Triage de emergencia cuando falla la API de identidad en SaludConecta',
        body: 'A 72 horas de la demo médica, la API externa de identidad lanza error 503 en 38 % de los inicios de sesión y el Sponsor presiona para mantener el evento. El PM registra el issue I-01 con hechos observables, clasifica Impacto Alto / Urgencia Alta, designa a Ana como owner, implementa un servidor mock validado para no frenar la demo interna, activa la respuesta de contingencia y escala al Sponsor con opciones claras en lugar de improvisar en producción.',
      },
      diagrams: [],
      miniExercise: {
        title: 'Diagnóstico rápido: ¿Risk, Issue, Defect o Change? (Diapositiva 18)',
        instructions: 'Clasifica correctamente cada situación reportada durante la ejecución de software.',
        choices: ['Risk', 'Issue', 'Defect', 'Change'],
        items: [
          {
            id: 'c9-iss-1',
            statement: 'A) La API de facturación devuelve montos con redondeo incorrecto frente a la especificación técnica.',
            answer: 'Defect',
            rationale: 'El entregable construido no cumple la especificación funcional esperada.',
          },
          {
            id: 'c9-iss-2',
            statement: 'B) El proveedor externo incumplió la entrega del entorno sandbox prevista para ayer.',
            answer: 'Issue',
            rationale: 'Es un problema real que ya ocurrió y bloquea actividades actuales.',
          },
          {
            id: 'c9-iss-3',
            statement: 'C) Gerencia pide incorporar firma biométrica facial para todos los médicos en el módulo actual.',
            answer: 'Change',
            rationale: 'Modifica el alcance aprobado y requiere evaluación de impacto y aprobación.',
          },
        ],
      },
    },
    {
      id: 'u3-c09-t03',
      order: 3,
      title: 'Tema 3: Quality Assurance (QA), Quality Gates, SDLC Moderno y RCA',
      badge: 'Diapositivas 26–35',
      estimatedMinutes: 10,
      sourceSlides: [26, 27, 28, 29, 30, 31, 32, 33, 34, 35],
      summaryLead:
        'La calidad no es una inspección tardía antes de salir a vivo: es asegurar procesos capaces desde el diseño, automatizar compuertas en el flujo y corregir causas raíz.',
      explanation: [
        'En [[term:pmbok]] 8 (§2.1.6.5), es indispensable distinguir tres conceptos que en la práctica suelen confundirse: [[term:qa]] (Quality Assurance, enfocado en el proceso: ¿trabajamos de forma capaz de producir calidad?), [[term:qc]] (Quality Control, enfocado en el entregable: ¿este producto cumple la especificación? — se profundiza en Clase 12) y Testing (enfocado en el comportamiento real del sistema). El proceso Manage Quality Assurance pertenece al dominio de Gobernanza en Ejecución y emplea auditorías de conformidad, listas de verificación, diagramas de afinidad e Ishikawa y mejora de procesos para emitir reportes de calidad y solicitudes de cambio.',
        'Frente al antipatrón de la calidad tardía (requisitos ambiguos, integración al final y pruebas manuales de último minuto), PMBOK® 8 promueve la calidad incorporada: criterios de aceptación claros, revisión de código, pruebas automatizadas, compuertas en [[term:cicd]] y [[term:observability]]. Cada objetivo del plan de calidad se vuelve accionable en seis pasos: Estándar → Métrica → Actividad QA → Evidencia → Hallazgo → Mejora.',
        'En un SDLC moderno, las [[term:quality_gate]] actúan a lo largo de siete etapas: Commit → Build → Análisis estático → Pruebas automatizadas → Escaneo de seguridad ([[term:devsecops]]) → Despliegue [[term:canary_release]] → Promoción. Como demostró Meta en 2026 (arXiv:2608.20513), la alta velocidad de despliegue exige health checks automáticos durante rollouts escalonados capaces de disparar un [[term:rollback]] automático ante regresiones, reduciendo el [[term:blast_radius]] con evidencia y no por intuición.',
        'Para medir salud de calidad durante la ejecución se vigilan seis indicadores: defect escape rate, cobertura crítica real, change failure rate, rollback rate, MTTD (tiempo medio de detección) y porcentaje de retrabajo. Cuando aparece una falla, aplicamos [[term:rca]] (Análisis de Causa Raíz mediante 5 Porqués, espina de pescado Ishikawa, árbol de fallos o análisis de línea temporal) para fortalecer el sistema con [[term:guardrails]] y automatización, nunca para cazar culpables.',
      ],
      keyBullets: [
        {
          label: 'QA vs. QC vs. Testing',
          detail: 'QA audita y mejora el proceso; QC inspecciona el entregable; Testing verifica el comportamiento.',
        },
        {
          label: 'Quality Gates CI/CD',
          detail: 'Bloqueos objetivos por umbral antes de promover código, culminando en Canary y Rollback.',
        },
        {
          label: '4 mecanismos de verificación',
          detail: 'Auditoría (proceso) · Revisión (diseño/código) · Inspección (producto/checklist) · Testing (ejecución).',
        },
        {
          label: 'RCA sistémico',
          detail: '5 Whys, Ishikawa y Timeline buscan rediseñar procesos y guardrails, no señalar culpables.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Quality Gate de Seguridad y Canary Rollout en SaludConecta',
        body: 'El equipo fija como estándar "cero vulnerabilidades High en autenticación y cobertura crítica ≥ 80 %". El pipeline CI/CD actúa como Quality Gate: bloquea cualquier merge si baja la cobertura o falla el escaneo SAST. Luego libera la nueva versión de citas mediante Canary Release al 10 % de consultorios monitoreando latencia y tasa de error 5xx antes de promover al 100 %.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Inspeccionar al final siempre llega tarde',
        standardView:
          'Manage Quality Assurance verifica que las actividades del proyecto sigan políticas y estándares capaces de cumplir los objetivos de calidad.',
        practicalView:
          'Si tu equipo programa durante cinco semanas sin revisiones ni pruebas automáticas y deja una "semana de QA" antes de entregar, lo que harán será descubrir incendios sin tiempo para apagarlos. Convierte tus criterios de calidad en compuertas automáticas dentro del flujo diario.',
      },
      diagrams: ['execution-qa-loop'],
      miniExercise: {
        title: 'Diferenciación QA, QC, Auditoría y Testing (Diapositivas 26 y 33)',
        instructions: 'Asocia cada práctica con su concepto correcto en PMBOK® 8.',
        choices: ['QA (Aseguramiento)', 'QC (Control)', 'Testing', 'Auditoría de Proceso'],
        items: [
          {
            id: 'c9-qa-1',
            statement: 'A) Verificar si los desarrolladores ejecutaron realmente el checklist de seguridad antes de hacer merge.',
            answer: 'Auditoría de Proceso',
            rationale: 'La auditoría evalúa conformidad frente al proceso acordado (parte preventiva de QA).',
          },
          {
            id: 'c9-qa-2',
            statement: 'B) Mejorar el pipeline CI/CD incorporando pruebas de contrato API automáticas tras detectar fallas recurrentes.',
            answer: 'QA (Aseguramiento)',
            rationale: 'QA actúa sobre el proceso y sistema de trabajo para prevenir defectos futuros.',
          },
          {
            id: 'c9-qa-3',
            statement: 'C) Inspeccionar el paquete de entrega final contra los criterios de aceptación antes de enviarlo al cliente.',
            answer: 'QC (Control)',
            rationale: 'QC verifica directamente el entregable producido contra sus umbrales y especificaciones.',
          },
        ],
      },
    },
    {
      id: 'u3-c09-t04',
      order: 4,
      title: 'Tema 4: Conocimiento (Explícito/Tácito), Aprendizaje y Liderazgo de Equipo',
      badge: 'Diapositivas 37–43, 45–52',
      estimatedMinutes: 11,
      sourceSlides: [37, 38, 39, 40, 41, 42, 43, 45, 46, 47, 48, 49, 50, 51, 52],
      summaryLead:
        'La ejecución produce tanto software como aprendizaje. Si el conocimiento tácito no fluye y el liderazgo no crea seguridad psicológica, los errores se repiten.',
      explanation: [
        'En [[term:pmbok]] 8 (§2.1.6.6), Manage Project Knowledge distingue [[term:explicit_knowledge]] (codificable en runbooks, wikis, diagramas y ADRs) de [[term:tacit_knowledge]] (experiencia, intuición de contexto y criterio operativo que reside en las personas). El conocimiento debe fluir en un ciclo vivo (Experiencia → Reflexión → Codificar → Compartir → Aplicar → Actualizar estándar) y no archivarse al final del proyecto. Para ello se usan [[term:lessons_learned]] en marcha, retrospectivas (Keep / Stop / Start / Experiment) y revisiones after-action con dueño y fecha.',
        'Un pilar cultural clave es el [[term:blameless_postmortem]]: preguntar "¿qué condiciones del sistema hicieron razonable esa acción?" en lugar de "¿quién se equivocó?". Esto no elimina la [[term:accountability]], sino que evita el silencio por miedo y expone los guardrails faltantes. Asimismo, la IA generativa en 2026 acelera resúmenes de reuniones, borradores de runbooks y búsqueda de precedentes, pero exige revisión humana y fuentes trazables para evitar alucinaciones, pérdida de conocimiento tácito o fuga de datos sensibles.',
        'En el Dominio de Recursos (§2.6), Acquire Resources asegura disponibilidad de personas, pero Lead the Team convierte capacidad individual en desempeño colectivo sostenible usando inteligencia emocional, gestión de conflictos, influencia y motivación basada en autonomía (dentro de guardrails), maestría, propósito y pertenencia. El liderazgo situacional adapta el estilo al contexto: Direct (alta urgencia o baja experiencia), Coach (aprendizaje en curso), Facilitate (equipo competente con interdependencias) y Delegate (alta autonomía y confianza).',
        'Para sostener la salud del equipo —que el trabajo termine en vez de solo iniciarse, los bloqueos no envejezcan, las decisiones lleguen a tiempo y no se dependa de "héroes"— se aplican patrones técnicos y sociales como contratos de API, ADRs (Architecture Decision Records), tableros de dependencias, pairing/swarming y acuerdos de trabajo. Ante conflictos entre velocidad (Dev), control (Security) y fecha (Sponsor), el gestor separa hechos de interpretaciones, alinea intereses comunes y negocia opciones explícitas de mitigación y rollout.',
      ],
      keyBullets: [
        {
          label: 'Explícito vs. Tácito',
          detail: 'Runbooks y wikis codifican lo explícito; pairing, mentoring y retros transfieren lo tácito.',
        },
        {
          label: 'Blameless + Accountability',
          detail: 'Investigar fallas del sistema sin cacería de culpables permite corregir guardrails reales.',
        },
        {
          label: 'Liderazgo situacional',
          detail: 'Alternar Direct, Coach, Facilitate y Delegate según madurez del equipo y urgencia.',
        },
        {
          label: '6 señales de equipo sano',
          detail: 'Trabajo terminado, bloqueos jóvenes, owners visibles, decisiones rápidas, retros cerradas y cero heroísmo.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Postmortem sin culpa y conflicto Dev vs. Security en SaludConecta',
        body: 'Cinco días antes del release, Seguridad detecta un hallazgo High en el manejo de tokens, Dev estima 8 días para corregirlo y el Sponsor exige mantener la fecha pública. Aplicando resolución constructiva de conflictos, el PM reúne a las partes: descartan buscar culpables, acuerdan lanzar solo el módulo de citas sin receta electrónica (Feature Flag desactivado) mediante un parche de contención en 48 horas, y convierten la lección en una regla automática del pipeline.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Un equipo que depende de héroes está mal gestionado',
        standardView:
          'Lead the Team promueve cultura empoderada, resolución constructiva de conflictos y aprendizaje continuo.',
        practicalView:
          'Cuando un proyecto solo sale adelante gracias a dos programadores quedándose de madrugada cada fin de semana, no es un logro de liderazgo: es síntoma de dependencias ocultas, falta de quality gates y conocimiento tácito concentrado.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c09-t05',
      order: 5,
      title: 'Tema 5: Interesados, Comunicaciones RAG y Respuesta a Incidentes (3C / War Room)',
      badge: 'Diapositivas 54–62',
      estimatedMinutes: 8,
      sourceSlides: [54, 55, 56, 57, 58, 59, 60, 61, 62],
      summaryLead:
        'Enviar correos masivos no es comunicar ni involucrar interesados. La ejecución exige mensajes accionables, semáforos RAG honestos y protocolos claros de sala de crisis.',
      explanation: [
        'En el Dominio de Interesados (§2.5), Manage Stakeholder Engagement no equivale a repartir informes: significa resolver preocupaciones, negociar expectativas, facilitar decisiones y vencer la resistencia mediante estrategias diferenciadas para Sponsor (decisiones y escalamiento), Usuarios (demos y adopción), Operaciones (runbooks y soporte), Seguridad/Legal (cumplimiento), Proveedores (SLAs) y Ejecutivos (outcomes y trade-offs).',
        'Por su parte, Manage Communications combina canales Push (alertas, reportes), Pull (dashboards, wikis) e Interactivos (reuniones, talleres) respondiendo cinco preguntas para ser efectiva: WHO (quién actúa), WHAT (qué necesita saber), SO WHAT (por qué importa), NOW WHAT (qué decisión sigue) y WHEN (para cuándo). Enviar información sin confirmar entendimiento ni decisión no es comunicación lograda.',
        'Un reporte de avance ejecutivo cabe en una página con cinco bloques: Estado general con [[term:rag_status]], Valor/outcomes aceptados, Top 3 Issues, Riesgos activos y Decisiones requeridas del comité. El semáforo RAG funciona solo con reglas explícitas: Green (dentro de tolerancias), Amber (tendencia desfavorable con acción correctiva activa) y Red (línea base o valor en riesgo que exige escalamiento). Debe evitarse el "sandbagging" o efecto sandía: reportar todo verde hasta que es demasiado tarde.',
        'Cuando estalla un incidente mayor, el modelo de Google SRE aplica las 3C (Coordinate, Communicate, Control) dentro de un [[term:war_room]] que separa la coordinación de la ejecución técnica mediante cuatro roles claros: Incident Commander (IC: coordina prioridades y control), Operations Lead (OL: ejecuta mitigación técnica), Communications Lead (CL: actualiza a interesados y usuarios) y Subject Matter Experts (SMEs: aportan diagnóstico especializado).',
      ],
      keyBullets: [
        {
          label: '5 preguntas de comunicación',
          detail: 'WHO · WHAT · SO WHAT · NOW WHAT · WHEN garantizan mensajes accionables.',
        },
        {
          label: 'Antipatrón RAG (Sandbagging)',
          detail: 'Maquillar todo en Verde impide activar ayuda temprana del Sponsor cuando el proyecto está en Ámbar.',
        },
        {
          label: 'Las 3C de incidentes',
          detail: 'Coordinate · Communicate · Control dentro de una estructura clara de War Room.',
        },
        {
          label: '4 roles en War Room',
          detail: 'Incident Commander (coordina) · Operations Lead (mitiga) · Comms Lead (informa) · SME (diagnostica).',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Status AMBER honesto y 4 mensajes de crisis en SaludConecta',
        body: 'El reporte semanal de SaludConecta marca AMBER al 72 % del sprint porque un proveedor atrasó el sandbox. En el War Room ante una caída 90 minutos antes de la demo, el Communications Lead emite cuatro mensajes distintos sobre el mismo hecho: 30 segundos al Sponsor con impacto y decisión solicitada; estado claro a médicos usuarios; roles y canal único al equipo; y evidencia de error con SLA al proveedor.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c09-t06',
      order: 6,
      title: 'Tema 6: Ejecución en 2026 (DORA, IA, Delivery Progresivo) y Evidencias del Proyecto',
      badge: 'Diapositivas 64–67, 70–78',
      estimatedMinutes: 10,
      sourceSlides: [64, 65, 66, 67, 70, 71, 72, 73, 74, 75, 76, 77, 78],
      summaryLead:
        'La IA amplifica tanto la solidez como las debilidades del sistema de entrega; la ejecución madura combina entrega progresiva, observabilidad con ownership y evidencias trazables.',
      explanation: [
        'Según el informe DORA 2025 (State of AI-Assisted Software Development), la IA no garantiza automáticamente mejor ejecución: actúa como un amplificador del sistema socio-técnico existente. En un sistema fuerte (lotes pequeños, pruebas automatizadas, feedback rápido y ownership claro), la IA acelera producción y análisis; en un sistema débil (lotes enormes, revisiones pobres y sin guardrails), la IA multiplica la inestabilidad y el volumen de fallas. Por ello, sus usos en ejecución —triaje de issues, resúmenes de reuniones, análisis de calidad, búsqueda de conocimiento, borradores de status y asistentes de runbooks— exigen siempre supervisión humana y aprobación explícita para acciones riesgosas.',
        'La entrega moderna protege producción mediante [[term:progressive_delivery]]: avanzar de Build → Interno → 1 % Canary → 10 % → 50 % → 100 % validando health checks automáticos entre etapas para contener el [[term:blast_radius]] y revertir con un clic si surge una regresión. Esto se apoya en los cuatro pilares de [[term:observability]] (Logs, Métricas, Trazas y Eventos de cambio), recordando que telemetría sin dueño ni umbrales es solo ruido.',
        'Para el Proyecto Integrador del curso, la Semana 9 no genera papeleo paralelo sino seis evidencias operativas reales coherentes con PE2: (1) acta y acuerdos de kickoff; (2) [[term:issue_log]] con hechos, dueño, próxima acción y fecha; (3) Status Report de una página con RAG honesto y decisiones pendientes; (4) evidencia de QA preventiva (checklist, contract tests en CI o canary dashboard); (5) registro de conocimiento/lección aprendida (Hecho → Insight → Lección → Acción → Owner → Reuso); y (6) interacción documentada con stakeholders.',
        'Finalmente, la rúbrica de evaluación y las ocho ideas de cierre recuerdan la pregunta autocrítica clave de la ejecución: "¿estamos entregando valor con un sistema sostenible, o simplemente estamos ocupados apagando incendios con héroes?"',
      ],
      keyBullets: [
        {
          label: 'IA como amplificador (DORA 2025)',
          detail: 'Potencia equipos con lotes pequeños y pruebas automáticas; agrava el caos si faltan guardrails.',
        },
        {
          label: 'Progressive Delivery',
          detail: 'Canary gradual (1 % → 10 % → 50 % → 100 %) + health checks + rollback automático.',
        },
        {
          label: '4 señales de Observability',
          detail: 'Logs (qué pasó) · Metrics (tendencia) · Traces (dónde falla) · Events (qué cambió).',
        },
        {
          label: 'Paquete Semana 9',
          detail: 'Kickoff + Issue Log + Status RAG + Evidencia QA + Lección aprendida + Gestión de interesados.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Evidencia integrada de Semana 9 en SaludConecta',
        body: 'Tras sufrir una falla porque la API de farmacia cambió un campo JSON sin avisar, el equipo registra el issue, lanza el reporte AMBER en una página, implementa pruebas de contrato automáticas en CI (QA) y documenta la lección aprendida reutilizable en todas las integraciones externas ("coordinación verbal no escala → contract test + ADR bajo propiedad del Tech Lead").',
      },
      diagrams: ['execution-qa-loop'],
    },
  ],
  closingCase: {
    id: 'u3-c09-case',
    title: 'Caso Real de Cierre: Incidente Google Cloud us-central1-b (1 Sep 2026)',
    subtitle: 'Cómo 13 minutos de ejecución sin secuencia ni verificaciones provocaron 4 h 11 min de caída total (Incident Report 10 Sep 2026)',
    sourceSlides: [2, 68],
    context:
      'El 1 de septiembre de 2026, una actualización programada en la zona us-central1-b de Google Cloud debía intervenir routers uno por uno para mantener continuidad del servicio. Sin embargo, un error de procedimiento emitió toda la lista de reemplazos simultáneamente sin respetar la secuencia prevista ni ejecutar las verificaciones humanas y de software esperadas. En apenas 13 minutos se perdió la conectividad (100 % de caída en los recursos afectados), requiriendo 4 horas y 11 minutos para restablecer el servicio completo.',
    whatWentWrong:
      'Aunque el evento físico fue la desconexión simultánea de equipos de red, el reporte oficial evidencia una causa raíz socio-técnica de gestión en seis frentes: (1) el procedimiento del workflow permitió emitir una secuencia peligrosa por lotes en lugar de uno a uno; (2) faltaron verificaciones ([[term:quality_gate]]) humanas y de software antes de ejecutar; (3) no se cumplió una regla de detención (stop rule); (4) el monitoreo detectó rápido el problema; (5) la coordinación entre desvío de tráfico y reparación en campo contuvo la recuperación; y (6) el aprendizaje posterior se tradujo en automatización, alertas de detención obligatoria y entrenamiento.',
    sixLenses: [
      {
        code: 'P',
        name: 'Ejecución y Procedimiento',
        question: '¿El flujo de trabajo impedía ejecutar cambios masivos de alto riesgo?',
        diagnosis:
          'El procedimiento de ejecución permitió enviar toda la lista de routers de golpe sin enforced batching ni barandas de seguridad automáticas.',
        linkedSectionId: 'u3-c09-t01',
      },
      {
        code: 'Q',
        name: 'Quality Assurance y Gates',
        question: '¿Existían verificaciones preventivas y entrega progresiva?',
        diagnosis:
          'Fallaron tanto los controles preventivos de QA en el workflow como una entrega progresiva con pausa automática tras el primer nodo afectado.',
        linkedSectionId: 'u3-c09-t03',
      },
      {
        code: 'I',
        name: 'Respuesta a Incidentes y Coordinación',
        question: '¿Cómo operaron detección, coordinación y recuperación?',
        diagnosis:
          'La observabilidad detectó la anomalía en minutos y la coordinación técnica (desvío de tráfico y reparación en campo) resolvió la emergencia en 4 h 11 min.',
        linkedSectionId: 'u3-c09-t05',
      },
      {
        code: 'A',
        name: 'Aprendizaje y Postmortem Sistémico',
        question: '¿Qué cambió en el sistema tras el incidente?',
        diagnosis:
          'En línea con un blameless postmortem, las acciones preventivas rediseñaron el sistema: automatización de secuencia, stop-alerts y reentrenamiento.',
        linkedSectionId: 'u3-c09-t04',
      },
    ],
    takeaways: [
      'Executing Focus Area transforma planes en coordinación socio-técnica, entregas y decisiones en tiempo real.',
      'Distingue siempre Risk (futuro), Issue (presente), Defect (falla técnica) y Change (modificación aprobada).',
      'QA asegura la capacidad del proceso; QC inspecciona el entregable; la automatización y Canary reducen el blast radius.',
      'El conocimiento explícito y tácito se captura durante el proyecto mediante retrospectivas y blameless postmortems.',
      'El reporte RAG debe reflejar la realidad (evitar sandbagging) y la crisis se gobierna con las 3C en War Room.',
      'En 2026 la IA amplifica el sistema que ya tienes: fortalece primero lotes pequeños, pruebas, observabilidad y ownership.',
    ],
    linkedSectionIds: ['u3-c09-t01', 'u3-c09-t03', 'u3-c09-t04', 'u3-c09-t05'],
  },
  bridgeOut:
    'En la Clase 10 abordaremos un frente decisivo que impacta directamente la ejecución y las crisis de proyecto: Adquisiciones y Proveedores (Make-or-Buy avanzado, RFI/RFP/RFQ/ITT, selección por Best Value, tipos de contrato, SLAs/KPIs y gestión de claims).',
  mediaCards: [
    {
      id: 'media-c9-1',
      title: 'Regla de Oro de Ejecución: Risk vs. Issue vs. Defect vs. Change',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Cuadro mental rápido para no mezclar herramientas ni responsables cuando aparecen problemas durante un sprint.',
      keyPoints: [
        'Risk → va al Risk Register (algo incierto que podría pasar; requiere respuesta preventiva).',
        'Issue → va al Issue Log (algo que ya ocurrió; requiere triage, owner y next action con fecha).',
        'Defect → falla técnica contra especificación (QC/Testing); Change → modifica líneas base aprobadas.',
      ],
    },
    {
      id: 'media-c9-2',
      title: 'Protocolo de Crisis en 60 segundos: 3C + War Room + Blameless Postmortem',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Guía práctica para liderar incidentes en producción sin caos ni cacería de culpables.',
      keyPoints: [
        'Separa mando y comunicación (IC y CL) de diagnóstico y mitigación técnica (OL y SMEs).',
        'Usa Canary Release y Rollback automático como red de seguridad antes de exponer al 100 % de usuarios.',
        'Después del cierre, investiga qué baranda faltó en el sistema para que el error no dependa de "tener más cuidado".',
      ],
    },
  ],
  excludedSlides: [
    {
      slide: 1,
      reason: 'cover',
      note: 'Portada de la Clase 9: Ejecución del Proyecto.',
    },
    {
      slide: 3,
      reason: 'agenda',
      note: 'Agenda de la sesión: 7 bloques de aprendizaje.',
    },
    {
      slide: 7,
      reason: 'divider',
      note: 'Separador visual del bloque 1: Executing Focus Area.',
    },
    {
      slide: 25,
      reason: 'divider',
      note: 'Separador visual del bloque 2: Quality Assurance.',
    },
    {
      slide: 36,
      reason: 'divider',
      note: 'Separador visual del bloque 3: Knowledge & Continuous Learning.',
    },
    {
      slide: 44,
      reason: 'divider',
      note: 'Separador visual del bloque 4: Team, Coordination & Leadership.',
    },
    {
      slide: 53,
      reason: 'divider',
      note: 'Separador visual del bloque 5: Stakeholders & Communications.',
    },
    {
      slide: 63,
      reason: 'divider',
      note: 'Separador visual del bloque 6: Execution in 2026.',
    },
    {
      slide: 69,
      reason: 'divider',
      note: 'Separador visual del bloque 7: Integración con el Proyecto de Curso.',
    },
  ],
};

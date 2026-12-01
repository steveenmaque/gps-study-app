import type { ClassContent } from '@/types/curriculum';

export const classU2C06: ClassContent = {
  id: 'u2-c06',
  week: 6,
  unitId: 'U2',
  title: 'Clase 6 · Dominios de Cronograma (CPM) y Recursos (RACI)',
  subtitle:
    'Modelado de actividades, dependencias PDM, estimación PERT y P50/P85, Método de la Ruta Crítica, Critical Path Drag, optimización, capacidad efectiva, liderazgo, RACI y comunicaciones hacia PE2.',
  sourcePdf: 'clase06.pdf',
  totalSlides: 72,
  learningOutcomes: [
    'Construir el cronograma como un modelo lógico (actividades, dependencias PDM, esfuerzo vs. duración y calendarios) y no como una lista arbitraria de fechas.',
    'Calcular Forward Pass (ES/EF), Backward Pass (LS/LF), Total Float, ruta crítica y Critical Path Drag, y decidir cuándo aplicar Crashing, Fast Tracking, Leveling o Smoothing.',
    'Integrar pronósticos adaptativos (Release Plan, Iteration Plan, Throughput, Cycle Time) e IA con supervisión humana dentro de cronogramas híbridos.',
    'Planificar y controlar recursos (humanos, físicos, virtuales y conocimiento) diferenciando capacidad nominal de capacidad efectiva, resolviendo cuellos de botella unicornio.',
    'Diseñar matrices RACI con único aprobador ("A"), Team Charters, resolución de conflictos y Planes de Comunicación para consolidar PE2 y diagnosticar el despliegue europeo EES.',
  ],
  bridgeIn:
    'En la Clase 5 definimos qué se entrega y cómo se valida mediante el Scope Statement, la [[term:wbs]], el [[term:product_backlog]] y los criterios de aceptación. Ahora en la Clase 6 convertimos ese alcance en tiempo y capacidad real: modelamos dependencias y ruta crítica ([[term:cpm]]) y las acoplamos con disponibilidad real de recursos, matrices [[term:raci]] y plan de comunicaciones hacia PE2.',
  sections: [
    {
      id: 'u2-c06-t00',
      order: 0,
      title: 'Inicio: ¿Qué Determina la Fecha Real? y los 3 Procesos del Cronograma',
      badge: 'Diapositivas 3–5, 7–9',
      estimatedMinutes: 6,
      sourceSlides: [3, 4, 5, 7, 8, 9],
      summaryLead:
        'Una fecha de entrega confiable no se negocia por decreto: emerge de integrar red lógica, estimaciones, incertidumbre, capacidad efectiva del equipo y reglas claras de control.',
      explanation: [
        'La Clase 6 abre con un debate entre tres roles complementarios: el PMP/Scheduler recuerda que sin red de dependencias la fecha es una opinión; el Engineering Manager advierte que la capacidad real, los skills escasos, la deuda técnica y el [[term:wip]] limitan más que el tamaño del equipo; y el Agile Delivery Lead subraya que ante alta incertidumbre conviene un [[term:forecast]] probabilístico y cadencias cortas en vez de falsa precisión determinista.',
        'En [[term:pmbok]] 8, el Dominio de Desempeño del Cronograma gira en torno a seis conceptos clave: Project Schedule, Estimate, Schedule Baseline (versión aprobada para comparar desempeño), Schedule Flexibility, Schedule Forecast y Network Diagram. Todo el dominio se organiza en exactamente tres procesos: (1) Plan Schedule Management (reglas de juego), (2) Develop Schedule (modelar secuencia, duraciones, optimización y baseline) y (3) Monitor & Control Schedule (comparar real vs. plan, pronosticar y corregir).',
        'El proceso Plan Schedule Management define desde el principio unidades de medida, reglas de estimación, nivel de precisión, calendarios, umbrales de control (por ejemplo, desviación >10 % activa análisis), frecuencia de actualización, [[term:data_date]] semanal y reglas para modificar la [[term:baseline]] únicamente mediante control de cambios. En entornos adaptativos define duración de iteración, cadencia de release, reglas de capacidad y pronóstico por [[term:throughput]] o [[term:velocity]].',
      ],
      keyBullets: [
        {
          label: '3 procesos de Cronograma',
          detail: 'Plan Schedule Management → Develop Schedule → Monitor & Control Schedule.',
        },
        {
          label: 'Planificar ≠ Adivinar',
          detail: 'El cronograma integra lógica de red, capacidad efectiva, calendarios e incertidumbre real.',
        },
        {
          label: 'Reglas del Schedule Plan',
          detail: 'Fija Data Date, umbrales de alerta, calendarios hábiles y gobernanza de cambios a la línea base.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Schedule Management Plan híbrido de SaludConecta',
        body: 'El equipo de SaludConecta fija semana laboral de 5 días hábiles, corte semanal de Data Date los viernes a las 18:00 y umbral de alerta ante desviación >10 %. La arquitectura de hitos regulatorios (auditoría de datos y go-live) se controla con línea base formal, mientras el desarrollo de pantallas usa iteraciones quincenales con pronóstico por throughput.',
      },
      diagrams: [],
    },
    {
      id: 'u2-c06-t01',
      order: 1,
      title: 'Tema 1: Modelado de Red (PDM), Dependencias, Esfuerzo vs. Duración y PERT',
      badge: 'Diapositivas 10–20',
      estimatedMinutes: 10,
      sourceSlides: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      summaryLead:
        'Las fechas son una salida del modelo, nunca el punto de partida: primero descomponemos entregables en actividades verificables, modelamos dependencias PDM y estimamos considerando calendarios e incertidumbre.',
      explanation: [
        'La cadena de trazabilidad del cronograma va desde la EDT/WBS o backlog → Actividades → Dependencias → Duraciones → Recursos → Fechas/Baseline. Un error clásico es poner fechas directamente sobre la EDT. Para evitarlo, las actividades deben ser accionables y verificables ("Implementar endpoint OAuth2" o "Ejecutar prueba de carga 1,000 RPS", no bloques vagos como "Backend" o "Pruebas"), con duración, responsable, predecesores y resultado verificable.',
        'Secuenciamos actividades clasificando sus dependencias en cuatro tipos: Obligatoria (inherente al trabajo o contrato, como no probar una API antes de implementarla), Discrecional (preferencia de práctica, como diseñar UI antes del backend), Externa (depende de un tercero fuera del proyecto, como un certificado cloud) e Interna (entre tareas del propio proyecto). Con el método [[term:pdm]] (Precedence Diagramming Method) conectamos nodos mediante cuatro relaciones: Finish-to-Start (FS, la más común), Start-to-Start (SS), Finish-to-Finish (FF) y Start-to-Finish (SF, poco frecuente). Además podemos usar Lead (adelanto, FS - 2d, para iniciar documentación antes de cerrar desarrollo) o Lag (espera deliberada, FS + 1d, sin ocultar trabajo real dentro del lag).',
        'Al estimar, jamás confundas Esfuerzo (horas-persona de trabajo requerido, ej. 40 horas) con Duración (períodos calendario reales considerando disponibilidad, feriados, turnos y ventanas de cambio). En software, añadir más desarrolladores no divide linealmente la duración debido a coordinación, onboarding y dependencias. Se aplican seis métodos: estimación análoga, paramétrica (200 casos × 3 min), ascendente (bottom-up), multipunto, juicio experto y simulación ([[term:monte_carlo]]).',
        'Con la técnica clásica [[term:pert]] (3 puntos) ponderamos Optimista (O), Más Probable (M) y Pesimista (P) mediante la fórmula (O + 4M + P) / 6 —por ejemplo, (4 + 4×7 + 13)/6 = 7.5 días— y al simular miles de escenarios pasamos de prometer una fecha única engañosa a un pronóstico probabilístico: P50 (50 % de probabilidad de cumplir) frente a P85 (fecha de alta confianza recomendada para compromisos externos). Cerramos el modelo definiendo hitos como eventos verificables de decisión o autorización, no simples tareas decorativas.',
      ],
      keyBullets: [
        {
          label: '4 dependencias',
          detail: 'Obligatoria vs. Discrecional; Externa vs. Interna. En PDM: FS, SS, FF y SF, ajustadas con Lead y Lag.',
        },
        {
          label: 'Esfuerzo ≠ Duración',
          detail: '40 horas-persona no equivalen a 1 día con 5 personas; calendarios, feriados y coordinación limitan el paralelismo.',
        },
        {
          label: 'Fórmula PERT',
          detail: 'Media PERT = (O + 4M + P) / 6. Captura asimetría de riesgos mejor que un estimado único.',
        },
        {
          label: 'P50 vs. P85',
          detail: 'No confundir precisión con certeza: P50 sirve para meta interna; P85 protege compromisos externos.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Red PDM y estimación PERT de la integración HIS en SaludConecta',
        body: 'La actividad "Integrar historia clínica con HIS" depende obligatoriamente (FS) de aprobar la arquitectura de seguridad y externamente del certificado sandbox del proveedor HIS. Su estimación de tres puntos es O=4 días, M=6 días, P=14 días, dando Media PERT = (4 + 24 + 14)/6 = 7.0 días. Para la junta directiva se compromete el hito de UAT usando el P85 simulado (semana 10) en lugar del P50 optimista (semana 8).',
      },
      professorMindset: {
        title: 'Criterio del Profesor: No uses Lags para esconder trabajo invisible',
        standardView:
          'PDM permite aplicar Leads (adelantos) y Lags (retrasos) sobre relaciones lógicas entre actividades.',
        practicalView:
          'Un Lag legítimo es esperar 24 horas de replicación o enfriamiento sin esfuerzo humano. Pero si metes "FS + 5 días" para ocultar una revisión de seguridad o validación de datos, nadie tendrá dueño ni visibilidad sobre ese trabajo y ahí nacerá el retraso.',
      },
      diagrams: [],
      miniExercise: {
        title: 'Dependencias y relaciones PDM (Diapositivas 12–14)',
        instructions: 'Identifica el tipo de dependencia o relación PDM en cada situación de SaludConecta.',
        choices: ['Dependencia Externa', 'Finish-to-Start (FS)', 'Lead (Adelanto)', 'Lag (Retraso)'],
        items: [
          {
            id: 'c6-pdm-1',
            statement: 'El equipo no puede desplegar en producción hasta recibir la aprobación formal del certificado emitido por el Ministerio de Salud.',
            answer: 'Dependencia Externa',
            rationale: 'Depende de un actor y trámite fuera del control directo del equipo del proyecto.',
          },
          {
            id: 'c6-pdm-2',
            statement: 'La redacción del manual de usuario comienza 2 días antes de que termine por completo la programación del módulo.',
            answer: 'Lead (Adelanto)',
            rationale: 'Se anticipa el inicio de la sucesora respecto al fin de la predecesora (FS - 2d).',
          },
          {
            id: 'c6-pdm-3',
            statement: 'Luego de replicar las tablas históricas hacia el servidor espejo, se espera 24 horas de sincronización antes de correr la auditoría de cierre.',
            answer: 'Lag (Retraso)',
            rationale: 'Espera técnica deliberada entre dos actividades vinculadas sin esfuerzo adicional oculto (FS + 1d).',
          },
        ],
      },
    },
    {
      id: 'u2-c06-t02',
      order: 2,
      title: 'Tema 2: CPM (Ruta Crítica), Critical Path Drag, Optimización y Control',
      badge: 'Diapositivas 22–38',
      estimatedMinutes: 12,
      sourceSlides: [22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38],
      summaryLead:
        'El Método de la Ruta Crítica revela qué secuencia de actividades gobierna la fecha mínima del proyecto, dónde enfocar aceleración económica y cómo equilibrar pronósticos ágiles e IA.',
      explanation: [
        'El [[term:cpm]] responde tres preguntas: cuál es la duración mínima lógica sin restricciones de recursos, qué actividades tienen holgura ([[term:float]]) y qué secuencia determina la fecha más temprana posible. Mediante el Forward Pass calculamos Early Start (ES) y Early Finish (EF = ES + Duración − 1; ante varias predecesoras, ES = máximo EF predecesoras + 1). Con el Backward Pass retrocedemos desde la fecha final para obtener Late Finish (LF) y Late Start (LS = LF − Duración + 1), determinando Total Float = LS − ES = LF − EF. Las actividades con Float = 0 conforman la ruta crítica.',
        'En el ejemplo trabajado de plataforma digital (A=3d; B=4d tras A; C=5d tras A; D=6d tras B,C; E=5d tras C; F=4d tras D,E), las tres rutas suman A–B–D–F = 17d, A–C–D–F = 18d y A–C–E–F = 17d, por lo que la ruta crítica dura 18 días (A–C–D–F) mientras B y E tienen holgura de 1 día. Recuerda que "crítico por tiempo" no es sinónimo de "único importante": una tarea con holgura puede ser crítica por valor, seguridad o por un recurso escaso. Además, [[term:pmbok]] 8 destaca el [[term:critical_path_drag]]: el tiempo exacto que una actividad crítica añade a la duración total, útil para calcular el retorno económico de acelerarla.',
        'Para optimizar el cronograma debemos distinguir dos técnicas de compresión —[[term:crashing]] (agregar costo/recursos a actividades críticas, elevando gasto) y [[term:fast_tracking]] (solapar en paralelo fases antes secuenciales, elevando el riesgo de retrabajo), recordando que solo comprimir la ruta crítica acorta la fecha final— y dos técnicas de ajuste por recursos: [[term:resource_leveling]] (resuelve sobrecargas reales ajustando fechas y puede mover la ruta crítica y atrasar el proyecto) frente a [[term:resource_smoothing]] (reordena tareas solo dentro de su holgura disponible sin cambiar la fecha final).',
        'En proyectos adaptativos e híbridos se combina un Roadmap de hitos contractuales arriba, un [[term:release_plan]] intermedio y planificación de iteraciones abajo usando flujo real ([[term:throughput]] y [[term:cycle_time]]), evitando convertir [[term:story_points]] en horas ni comparar [[term:velocity]] entre equipos distintos. Al monitorear contra una [[term:data_date]] consistente ("un ahora"), DORA 2025 advierte que aunque >80 % percibe mayor productividad con IA, la velocidad extra puede degradar la estabilidad si se descuidan pruebas y controles; por ello, las capacidades de IA de PMBOK® 8 Apéndice X3 (analítica predictiva, algoritmos genéticos) requieren supervisión humana sobre sesgos y datos.',
      ],
      keyBullets: [
        {
          label: 'Forward & Backward Pass',
          detail: 'EF = ES + D − 1; LS = LF − D + 1; Float = LS − ES. Float = 0 define la ruta crítica.',
        },
        {
          label: 'Critical Path Drag',
          detail: 'Mide cuánto tiempo agrega una actividad crítica a la duración total para justificar económicamente su aceleración.',
        },
        {
          label: 'Crashing vs. Fast Tracking',
          detail: 'Crashing cuesta dinero; Fast Tracking cuesta riesgo y retrabajo. Solo sirven sobre la ruta crítica.',
        },
        {
          label: 'Leveling vs. Smoothing',
          detail: 'Leveling puede extender la fecha final por límites de recursos; Smoothing nunca cambia la fecha final porque usa solo holgura.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Ruta Crítica, Drag y Optimización en el Piloto de SaludConecta',
        body: 'En la red de autenticación médica (Práctica 1, diapositiva 38: A=2d, B=4d tras A, C=5d tras A, D=3d tras B, E=4d tras B,C,D, F=2d tras E), la ruta A–B–D–E–F suma 2+4+3+4+2 = 15 días, superando a A–C–E–F (2+5+4+2 = 13 días). C tiene float de 2 días, pero si C se atrasa +3 días se vuelve la nueva ruta crítica de 16 días. Para adelantar 2 días sin solapar pruebas de seguridad con desarrollo (evitando Fast Tracking riesgoso), el PM aplica Crashing en D añadiendo un desarrollador frontend con presupuesto de contingencia.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Velocity no es moneda universal ni Gantt es verdad absoluta',
        standardView:
          'PMBOK® 8 incluye CPM, Critical Path Drag, Resource Leveling/Smoothing y planificación de iteraciones y releases.',
        practicalView:
          'Dos trampas clásicas de gestión en software: primera, exigir a dos equipos distintos que "suban su velocity" o convertir 1 story point en 8 horas destruye la métrica por gaming; segunda, mostrar un Gantt con dos tareas paralelas que dependen del mismo especialista único es ficción hasta que aplicas Resource Leveling.',
      },
      diagrams: ['cpm-network'],
      miniExercise: {
        title: 'CPM, Compresión y Nivelación (Diapositivas 27–29, 38)',
        instructions: 'Elige la técnica o conclusión correcta frente a cada situación de cronograma.',
        choices: ['Crashing', 'Fast Tracking', 'Resource Smoothing', 'Resource Leveling'],
        items: [
          {
            id: 'c6-opt-1',
            statement: 'Para acortar 2 días una actividad crítica con alto Critical Path Drag, contratas un especialista temporal asumiendo el costo extra.',
            answer: 'Crashing',
            rationale: 'Inyectar recursos o presupuesto en tareas críticas para reducir duración corresponde a Crashing.',
          },
          {
            id: 'c6-opt-2',
            statement: 'Mueves una tarea no crítica dentro de sus 2 días de holgura para liberar al ingeniero de seguridad sin retrasar la fecha final del proyecto.',
            answer: 'Resource Smoothing',
            rationale: 'El suavizado utiliza únicamente la holgura disponible y mantiene intacta la fecha final y la ruta crítica.',
          },
          {
            id: 'c6-opt-3',
            statement: 'Un único arquitecto debe ejecutar dos actividades simultáneas; al secuenciarlas por falta de respaldo, la fecha final se corre 3 días.',
            answer: 'Resource Leveling',
            rationale: 'La nivelación ajusta fechas por restricciones reales de recursos, pudiendo alterar la ruta crítica y extender el plazo.',
          },
        ],
      },
    },
    {
      id: 'u2-c06-t03',
      order: 3,
      title: 'Tema 3: Dominio de Recursos, RBS, Matrices RACI y Capacidad Efectiva',
      badge: 'Diapositivas 40–51, 61–64',
      estimatedMinutes: 11,
      sourceSlides: [40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 61, 62, 63, 64],
      summaryLead:
        'Una fecha sin recursos es ficción y una asignación sin secuencia es caos: gestionar recursos abarca personas, entornos, capacidad efectiva real y un único aprobador claro en RACI.',
      explanation: [
        'En [[term:pmbok]] 8, los recursos no son solo personas: abarcan recursos Humanos (skills, disponibilidad), Físicos (equipos, laboratorios), Virtuales (capacidad nube, tenants, pipelines CI/CD), Materiales, Conocimiento (documentación, experiencia) y Tiempo/Atención cognitiva del equipo. El Dominio de Recursos ejecuta cinco procesos: (1) Plan Resource Management, (2) Estimate Resources, (3) Acquire Resources, (4) Lead the Team y (5) Monitor & Control Resourcing.',
        'Al planificar y estimar, organizamos las categorías en una [[term:rbs_resource]] (Resource Breakdown Structure: humanos, infraestructura, software/cloud, servicios externos) y cruzamos la [[term:wbs]] (qué trabajo existe) con la [[term:obs]] (qué unidades o áreas existen) para construir una [[term:ram]] (Matriz de Asignación de Responsabilidades). Su formato más usado es [[term:raci]]: Responsible (ejecuta), Accountable (aprobador final único), Consulted (aporta criterio en doble vía) e Informed (recibe reporte). Hay que evitar cinco antipatrones RACI: demasiados "A", una sola persona como "R" en todo, "C" masivo que frena decisiones, "I" ruidoso y hacer RACI por tarea minúscula en lugar de work packages o decisiones.',
        'Adquirir recursos va más allá de contratar: implica lidiar con disponibilidad real en Resource Calendars (un DBA disponible solo 3 días por semana), compras de licencias, onboarding y prioridades compartidas. Por ello, Capacidad ≠ Headcount: si 5 personas × 10 días dan 50 persona-días nominales, al restar 15 % de ceremonias, ausencias y 10 % de soporte quedan ~36.5 persona-días efectivos no totalmente intercambiables por especialización.',
        'Esto explica el fenómeno del "recurso unicornio": un único especialista IAM que aparece en cuatro barras paralelas del Gantt en realidad serializa el proyecto y reescribe la ruta crítica. Monitor & Control Resourcing asegura tener el recurso correcto en el momento, lugar y cantidad correctos, integrando continuamente Cronograma ↔ Recursos mediante nivelación, capacitación de backup o ajuste de dependencias.',
      ],
      keyBullets: [
        {
          label: 'Regla de oro RACI',
          detail: 'Debe existir exactamente un único "A" (Accountable) por cada entregable o decisión importante.',
        },
        {
          label: 'WBS × OBS = RAM/RACI',
          detail: 'La WBS define el qué, la OBS define áreas/roles y la RAM/RACI asigna quién responde por cada cruce.',
        },
        {
          label: 'Capacidad efectiva',
          detail: 'Descuenta reuniones, vacaciones, soporte operativo y especialización antes de comprometer fechas.',
        },
        {
          label: 'Recurso unicornio',
          detail: 'Un especialista único compartido entre tareas paralelas rompe el Gantt teórico y exige nivelación o respaldo.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'RACI y corrección de capacidad efectiva en SaludConecta',
        body: 'En SaludConecta, el equipo nominal de 4 desarrolladores × 10 días (40 persona-días) rinde solo 28 persona-días efectivos tras descontar ceremonias, soporte a producción y 2 días de capacitación médica. Al detectar que el único ingeniero de Seguridad (disponible solo martes y jueves) es cuello de botella entre MFA y auditoría de logs, se le asigna un RACI con único "A" (Sponsor para riesgo residual, Tech Lead para arquitectura) y se capacita a un desarrollador senior como respaldo para evitar bloquear la ruta crítica.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Si todos son Accountable, nadie responde en la crisis',
        standardView:
          'RACI clarifica roles ejecutores, aprobadores, consultados e informados en paquetes de trabajo y decisiones.',
        practicalView:
          'Cuando un equipo pone "A/A" en dos columnas para evitar incomodar a dos gerentes, el día del incidente nadie autoriza el rollback. Limita la matriz RACI a decisiones y paquetes relevantes, con un solo "A" por fila y sin inflar columnas de "C" que paralicen la entrega.',
      },
      diagrams: [],
      miniExercise: {
        title: 'Auditoría de Antipatrones RACI (Diapositivas 46–47, 63)',
        instructions: 'Identifica qué falla de diseño RACI o capacidad ocurre en cada caso.',
        choices: ['Múltiples A sin dueño claro', 'Recurso unicornio sobrecargado', 'Capacidad nominal irreal', 'RACI bien diseñado'],
        items: [
          {
            id: 'c6-rac-1',
            statement: 'Para la decisión "Autorizar rollback en producción", tanto el PM como el Tech Lead y el Gerente de Operaciones figuran como Accountable (A).',
            answer: 'Múltiples A sin dueño claro',
            rationale: 'Viola la regla fundamental de RACI: cada decisión importante debe tener exactamente un único A.',
          },
          {
            id: 'c6-rac-2',
            statement: 'El cronograma calcula 50 días-hombre asumiendo 5 personas al 100 % durante 10 días sin descontar ceremonias ni soporte de incidentes.',
            answer: 'Capacidad nominal irreal',
            rationale: 'Confunde headcount nominal con capacidad efectiva real disponible para construir entregables.',
          },
          {
            id: 'c6-rac-3',
            statement: 'La arquitectura de API tiene al Tech Lead como A, a los Dev como R, a Seguridad como C y al PM y Sponsor como I.',
            answer: 'RACI bien diseñado',
            rationale: 'Existe un único A claro, ejecución definida, consulta técnica acotada e información limpia.',
          },
        ],
      },
    },
    {
      id: 'u2-c06-t04',
      order: 4,
      title: 'Tema 4: Liderazgo del Equipo, Team Charter, Conflictos y Comunicaciones',
      badge: 'Diapositivas 52–55, 57–60',
      estimatedMinutes: 8,
      sourceSlides: [52, 53, 54, 55, 57, 58, 59, 60],
      summaryLead:
        'Gestionar procesos no basta para mover un equipo de software: el liderazgo, los acuerdos explícitos del Team Charter y un plan de comunicaciones multicanal evitan fricciones y sobrecarga.',
      explanation: [
        'En el proceso Lead the Team, [[term:pmbok]] 8 distingue Gestión (procesos, planificación, medición y seguimiento) de Liderazgo (influir, motivar, escuchar, habilitar, resolver conflictos y adaptar el estilo). Los equipos de alto desempeño se sostienen en nueve factores: comunicación abierta, comprensión compartida, propiedad compartida, confianza, colaboración, adaptabilidad, resiliencia, empoderamiento y reconocimiento.',
        'Una herramienta concreta de salida es el Team Charter ([[term:team_agreement]]), que convierte expectativas implícitas en acuerdos visibles: valores, reglas básicas, horarios núcleo, canales, Definition of Ready/Done, tiempos de respuesta en Pull Requests (por ejemplo, ≤4 h hábiles) y regla de escalamiento de conflictos (>24 h al Tech Lead/PM). En equipos distribuidos en varias zonas horarias (como Lima UTC-5, Madrid UTC+2 y Bengaluru UTC+5:30), la zona horaria funciona como una dependencia real que exige diseño "async first", decisiones documentadas en ADRs, core hours de solapamiento y rotación justa de horarios.',
        'Para evitar que todo se convierta en reuniones improductivas, el Communication Management Plan cruza qué información se emite, a qué audiencia, con qué cadencia, por qué canal y bajo qué propietario (owner), eligiendo entre cuatro modos: Interactiva (reuniones para decisiones ambiguas o negociación), Push (correos o alertas dirigidas), Pull (wikis, tableros y repositorios consultables a demanda) y Asíncrona (issues, ADRs y comentarios trazables). La fórmula n(n−1)/2 recuerda por qué escalar de 5 a 20 personas dispara los canales potenciales de 10 a 190, elevando el costo de coordinación.',
        'Finalmente, los conflictos se entienden como una señal del sistema (prioridades en choque, recursos escasos, ambigüedad de roles o presión de fechas), nunca como falla personal automática. El líder escucha, separa hechos de posiciones, vuelve al objetivo y negocia trade-offs, evitando ocultar el conflicto, castigar al mensajero o mover fechas sin revisar el modelo.',
      ],
      keyBullets: [
        {
          label: 'Team Charter',
          detail: 'Acuerdos visibles de convivencia, SLA de code review, horarios core y escalamiento que reducen fricción.',
        },
        {
          label: '4 modos de comunicación',
          detail: 'Interactiva (conflictos), Push (alertas), Pull (wikis/dashboards) y Asíncrona (ADRs/issues en equipos distribuidos).',
        },
        {
          label: 'Complejidad n(n−1)/2',
          detail: '5 personas = 10 canales; 8 = 28; 12 = 66; 20 = 190. Crecer el equipo encarece la coordinación.',
        },
        {
          label: 'Gestión de conflictos',
          detail: 'Separar hechos de posiciones, negociar trade-offs y nunca castigar al mensajero ni fingir fechas.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Team Charter y Plan de Comunicaciones Asíncrono de SaludConecta',
        body: 'Con desarrolladores en Lima y especialistas de seguridad en Madrid (7 horas de diferencia), SaludConecta adopta comunicación "async first": las decisiones de arquitectura quedan en ADRs (Pull/Async), los bloqueos críticos se atienden en ventana core de 09:00–11:00 hora Lima (Interactiva), el Sponsor recibe un dashboard semanal 1-pager (Push) y el Team Charter fija respuesta máxima de 4 horas hábiles para Pull Requests críticos y bloque de cero reuniones los viernes desde las 16:00.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Crecer el equipo tarde suele atrasar el proyecto',
        standardView:
          'La fórmula n(n−1)/2 ilustra el crecimiento cuadrático de canales de comunicación conforme aumenta el equipo.',
        practicalView:
          'Si estás atrasado y metes 6 programadores más sin arquitectura modular ni comunicación asíncrona, pasarás de 28 a 91 canales y consumirás a tus seniors en onboarding y reuniones. Antes de sumar cabezas, revisa el Critical Path Drag, automatiza flujos Pull/Async y protege el foco cognitivo del equipo.',
      },
      diagrams: [],
    },
    {
      id: 'u2-c06-t05',
      order: 5,
      title: 'Tema 5: Integración PE2 de Semana 6, Glosario Técnico y Síntesis Final',
      badge: 'Diapositivas 66–72',
      estimatedMinutes: 6,
      sourceSlides: [66, 67, 68, 69, 70, 71, 72],
      summaryLead:
        'Consolidamos los seis entregables de Semana 6 para el Plan Integrado (PE2), aplicamos las rúbricas de calidad de cronograma y recursos, y fijamos el glosario técnico de la sesión.',
      explanation: [
        'De cara al avance del Proyecto Integrador (PE2), la Semana 6 exige seis evidencias coherentes entre sí: (1) Cronograma con baseline o release/iteration plan e hitos verificables, (2) Red y dependencias justificadas, (3) Ruta crítica calculada (CPM) o pronóstico adaptativo fundamentado, (4) Plan de recursos con roles, skills, calendarios y liberación, (5) Matriz RACI/RAM con un único "A" por decisión y (6) Plan de Comunicaciones con audiencia, canal, cadencia y propietario.',
        'Antes de entregar, el equipo audita dos listas de verificación: en Cronograma revisa trazabilidad a la EDT/alcance, duraciones sustentadas, calendarios reales, conflictos de recursos resueltos y reglas de reforecast; en Recursos y Comunicaciones verifica que existan skills (no solo nombres), capacidad efectiva, RBS/OBS/RAM cuando agreguen valor, Team Charter, riesgos por recursos escasos y plan de liberación.',
        'Como sintetiza el cierre de la sesión, el cronograma es un modelo —no una lista de deseos— donde dependencias, duración y recursos determinan la fecha; el CPM mide sensibilidad temporal pero no sustituye el juicio profesional; y en software moderno el flujo adaptativo y el forecast probabilístico complementan al Gantt y la línea base.',
      ],
      keyBullets: [
        {
          label: '6 evidencias de Semana 6',
          detail: 'Cronograma + Red/Dependencias + Ruta Crítica/Forecast + Plan de Recursos + RACI + Plan de Comunicaciones.',
        },
        {
          label: 'Rúbrica Cronograma',
          detail: 'Trazable al alcance, dependencias justificadas, calendarios reales y conflictos de recursos nivelados.',
        },
        {
          label: 'Rúbrica Recursos',
          detail: 'Skills definidos, capacidad efectiva, único A en RACI, Team Charter y riesgos de recurso unicornio cubiertos.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Tablero Integrado de Semana 6 para PE2 en SaludConecta',
        body: 'El paquete PE2 de SaludConecta conecta su ruta crítica (Identidad MFA → Integración HIS → Pagos → UAT → Go-live), los recursos asignados con disponibilidad real (Security 40 %, DBA 50 %, 2 Backend, 2 Frontend, QA), la matriz RACI de decisiones de lanzamiento y la cadencia de comunicación (Sponsor semanal, Equipo diaria, Security y Proveedor HIS dos veces por semana, Piloto quincenal).',
      },
      diagrams: [],
    },
  ],
  closingCase: {
    id: 'u2-c06-case',
    title: 'Caso Real de Cierre: Sistema Europeo EES — Por Qué Fallaría un "Big Bang"',
    subtitle: 'Cómo el Entry/Exit System de la Unión Europea (2025–2026) requirió un despliegue progresivo de 180 días gobernado por dependencias, capacidad operativa y ventanas reales',
    sourceSlides: [2],
    context:
      'El Entry/Exit System (EES) de la Unión Europea, coordinado por eu-LISA y la Comisión Europea, es una plataforma biométrica y fronteriza a escala continental para registrar entradas y salidas de viajeros en múltiples países Schengen. Tras varios aplazamientos previos ligados a preparación técnica y operativa de los Estados miembros, inició operaciones el 12 de octubre de 2025 mediante un despliegue progresivo de 180 días hasta completar la transición el 10 de abril de 2026.',
    whatWentWrong:
      'Un sistema continental interconectado con decenas de autoridades nacionales, aeropuertos, puertos, pasos terrestres, equipamiento biométrico y proveedores locales demostró por qué "una sola fecha big-bang" resulta inviable cuando convergen dependencias externas heterogéneas, cuellos de botella de capacidad en puntos fronterizos, calendarios distintos por país y alto riesgo de congestión operativa. Planificar un lanzamiento único sin modelar capacidad real, recursos locales y despliegue por fases habría colapsado el tráfico fronterizo.',
    sixLenses: [
      {
        code: 'D',
        name: 'Dependencias Externas y Ventanas',
        question: '¿Qué dependencias impedían encender todo el día 1?',
        diagnosis:
          'Cada país dependía de adquisiciones locales, hardware biométrico, adecuación física y certificación de integración hacia el núcleo central de eu-LISA.',
        linkedSectionId: 'u2-c06-t01',
      },
      {
        code: 'C',
        name: 'Ruta Crítica y Despliegue Progresivo',
        question: '¿Cómo se gobernó el tiempo en 180 días?',
        diagnosis:
          'El despliegue progresivo (12 oct 2025 → 10 abr 2026) redujo el radio de impacto permitiendo estabilizar la ruta crítica paso a paso en vez de apostar a un hito único.',
        linkedSectionId: 'u2-c06-t02',
      },
      {
        code: 'R',
        name: 'Capacidad de Recursos y Calendarios',
        question: '¿Bastaba con tener el software central listo?',
        diagnosis:
          'La capacidad efectiva incluía personal fronterizo capacitado, quioscos físicos, tiempos de procesamiento por pasajero y ventanas estacionales de tráfico aéreo.',
        linkedSectionId: 'u2-c06-t03',
      },
      {
        code: 'O',
        name: 'Ownership y RACI Multi-entidad',
        question: '¿Quién respondía por cada frontera y falla?',
        diagnosis:
          'Separar responsabilidad del sistema central (eu-LISA) frente a operación y contingencia nacional en cada Estado miembro exigía claridad estricta de ownership.',
        linkedSectionId: 'u2-c06-t03',
      },
      {
        code: 'M',
        name: 'Comunicación y Coordinación',
        question: '¿Cómo coordinar decenas de equipos e instituciones?',
        diagnosis:
          'Con múltiples países, operadores de transporte y ciudadanía, la cadencia de comunicación y protocolos de contingencia (async + alertas críticas) resultó decisiva.',
        linkedSectionId: 'u2-c06-t04',
      },
      {
        code: 'S',
        name: 'Estabilidad Operativa y Control',
        question: '¿Cómo evitar que la velocidad destruya estabilidad?',
        diagnosis:
          'Escalar gradualmente por hitos y monitorear desempeño real frente al plan permitió ajustar cuellos de botella antes de alcanzar el 100 % de tráfico.',
        linkedSectionId: 'u2-c06-t02',
      },
    ],
    takeaways: [
      'Un cronograma realista modela dependencias externas, capacidad física/humana y calendarios locales, no solo el código central.',
      'En sistemas complejos multi-actor, un despliegue progresivo con hitos verificables supera el riesgo catastrófico del big bang.',
      'El recurso crítico o cuello de botella operativo en terreno puede restringir el cronograma más que los desarrolladores del núcleo.',
      'Clarificar ownership (RACI) y comunicación entre entidad central y operadores locales evita parálisis en producción.',
      'Planificar ≠ adivinar: las fechas confiables emergen de integrar lógica, capacidad, incertidumbre y control continuo.',
    ],
    linkedSectionIds: ['u2-c06-t01', 'u2-c06-t02', 'u2-c06-t03', 'u2-c06-t04'],
  },
  bridgeOut:
    'Con el alcance, el cronograma CPM y la estructura de recursos RACI listos, cerraremos la Unidad 2 y el entregable PE2 en la Clase 7 integrando Finanzas (Cost Baseline y reservas), Gestión de Riesgos (EMV) y Estrategia de Abastecimiento (Make-or-Buy) antes del Examen Parcial.',
  mediaCards: [
    {
      id: 'media-c6-1',
      title: 'Formulario práctico: Forward/Backward Pass, PERT y n(n−1)/2',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Las ecuaciones exactas de Clase 6 para resolver ejercicios de red y coordinación en el Examen Parcial.',
      keyPoints: [
        'Forward Pass (base día 1): EF = ES + Duración − 1; con múltiples predecesoras, ES = máx(EF predecesoras) + 1.',
        'Backward Pass: LS = LF − Duración + 1; con múltiples sucesoras, LF = mín(LS sucesoras) − 1; Float = LS − ES.',
        'PERT 3 puntos: Media = (O + 4M + P) / 6; canales de comunicación = n(n − 1) / 2.',
      ],
    },
    {
      id: 'media-c6-2',
      title: 'Reglas rápidas de Optimización y RACI para no fallar casos',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Criterios inmediatos para decidir entre Crashing, Fast Tracking, Leveling, Smoothing y diseño RACI.',
      keyPoints: [
        'Crashing agrega recursos/costo en ruta crítica; Fast Tracking paraleliza tareas añadiendo riesgo de retrabajo.',
        'Resource Leveling puede mover la fecha final; Resource Smoothing usa solo la holgura sin mover la fecha final.',
        'En RACI: exactamente un único "A" por decisión o paquete relevante; nunca uses RACI a nivel de subtareas minúsculas.',
      ],
    },
  ],
  excludedSlides: [
    {
      slide: 1,
      reason: 'cover',
      note: 'Portada de la Clase 6: Cronograma y Recursos (Planificar ≠ Adivinar).',
    },
    {
      slide: 6,
      reason: 'divider',
      note: 'Separador visual de sección 1: Dominio de Cronograma.',
    },
    {
      slide: 21,
      reason: 'divider',
      note: 'Separador visual de sección 2: CPM — Método de la Ruta Crítica.',
    },
    {
      slide: 39,
      reason: 'divider',
      note: 'Separador visual de sección 3: Dominio de Recursos.',
    },
    {
      slide: 56,
      reason: 'divider',
      note: 'Separador visual de sección 4: Comunicación y coordinación.',
    },
    {
      slide: 65,
      reason: 'divider',
      note: 'Separador visual de sección 5: Integración con el Proyecto del Curso.',
    },
  ],
};

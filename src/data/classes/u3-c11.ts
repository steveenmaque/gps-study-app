import type { ClassContent } from '@/types/curriculum';

export const classU3C11: ClassContent = {
  id: 'u3-c11',
  week: 11,
  unitId: 'U3',
  title: 'Clase 11 · Monitoreo, Control del Desempeño y EVM',
  subtitle:
    'Del monitoreo pasivo al control activo: métricas SMART, dashboards ejecutivos, control multidominio, pronósticos P50/P80, métricas DORA y Earned Value Management.',
  sourcePdf: 'clase11.pdf',
  totalSlides: 84,
  learningOutcomes: [
    'Distinguir entre observar datos (monitoreo) y decidir intervenciones correctivas o preventivas (control).',
    'Diseñar métricas SMART combinando indicadores adelantados (leading) y rezagados (lagging) con umbrales claros.',
    'Construir tableros ejecutivos y operativos sin antipatrones, conectando datos con decisiones y responsables.',
    'Controlar alcance, cronograma, flujo, recursos, interesados y riesgos de forma integrada según el enfoque.',
    'Calcular e interpretar EVM (PV, EV, AC, CV, SV, CPI, SPI, EAC, ETC, VAC y TCPI) y pronósticos P50/P80.',
  ],
  bridgeIn:
    'En la Clase 10 cerramos el frente de [[term:procurement]] definiendo [[term:tco]], contratos, [[term:sla]] y gestión de [[term:claims]] con proveedores. Ahora que el equipo y los terceros están ejecutando, pasamos al área de [[term:monitoring_controlling]] para responder con evidencia auditable dónde está realmente el proyecto, hacia dónde va y qué decisiones debemos tomar antes de perder el rumbo.',
  sections: [
    {
      id: 'u3-c11-t00',
      order: 0,
      title: 'Inicio: ¿Qué Significa Tener el Proyecto Bajo Control?',
      badge: 'Diapositivas 2, 4–5',
      estimatedMinutes: 5,
      sourceSlides: [2, 4, 5],
      summaryLead:
        'Un caso de auditoría de agosto de 2026 muestra que ni los organismos auditores escapan al descontrol cuando faltan datos trazables y líneas base documentadas.',
      explanation: [
        'La Clase 11 abre con el informe GAO OIG-26-2 (agosto de 2026): la propia oficina de auditoría estadounidense evaluó su programa de modernización TI (61 iniciativas, 39 completadas y ~US$29M estimados) y descubrió que los cambios de estrategia no quedaron documentados y el costo total real ni siquiera era fácilmente reportable. La lección inicial es contundente: el control no empieza abriendo una herramienta de gráficos, sino estableciendo datos trazables, una [[term:baseline]] clara y decisiones documentadas.',
        'Al cruzar las perspectivas de seis roles clave —Project Manager, Controller/PMO, Product/Engineering, Finanzas, Risk & Quality y [[term:sponsor]]— emerge un consenso práctico: tener el proyecto bajo control no es llenar cuarenta gráficos ni administrar por intuición. Controlar significa recorrer un ciclo disciplinado de cinco verbos: instrumentar → interpretar → decidir → actuar → aprender.',
        'Durante la sesión recorremos seis competencias alineadas al sílabo: observar de forma integrada, interpretar señales y tendencias, pronosticar escenarios futuros, proponer acciones correctivas o preventivas, diseñar [[term:dashboard]] por audiencia y cuantificar el desempeño mediante [[term:evm]].',
      ],
      keyBullets: [
        {
          label: 'Auditoría GAO OIG-26-2',
          detail: '61 iniciativas TI (~US$29M) sin registro trazable de cambios ni costo total reportable.',
        },
        {
          label: 'Finanzas vs. Intuición',
          detail: 'El presupuesto histórico aprobado no es un pronóstico; se necesita saber el costo final probable.',
        },
        {
          label: 'Sponsor práctico',
          detail: 'Un tablero ejecutivo debe activar decisiones concretas, no abrumar con 40 gráficos.',
        },
        {
          label: 'Fórmula del control',
          detail: 'Instrumentar → interpretar → decidir → actuar → aprender.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Primer corte real en SaludConecta tras contratar APIs',
        body: 'En la semana 11 de SaludConecta, el área financiera pregunta cuánto costará terminar la integración de historia clínica y el proveedor de firma digital reporta retrasos. Sin una línea base trazable y decisiones registradas, el equipo responde "vamos al 70 %" por intuición. Con control real, cruzamos costo ejecutado, trabajo aceptado y riesgos activos para presentar escenarios al sponsor.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c11-t01',
      order: 1,
      title: 'Tema 1: Monitoring & Controlling, Métricas SMART y Cadencia',
      badge: 'Diapositivas 7–15',
      estimatedMinutes: 8,
      sourceSlides: [7, 8, 9, 10, 11, 12, 13, 14, 15],
      summaryLead:
        'Monitorear y controlar son actividades distintas pero inseparables: medir sin decidir genera reportes vacíos; decidir sin medir es adivinar.',
      explanation: [
        'Dentro de las [[term:focus_areas]] de [[term:pmbok]] 8, [[term:monitoring_controlling]] combina dos responsabilidades: Monitoring (recolectar datos, producir medidas y responder "¿qué está ocurriendo y hacia dónde apunta la tendencia?") y Controlling (determinar acciones correctivas o preventivas, replanificar y responder "¿qué decisión debemos tomar ahora?"). Su propósito abarca seis resultados: alineamiento con el [[term:value]], transparencia, predicción, intervención temprana, [[term:accountability]] y aprendizaje.',
        'Todo control sigue un circuito de seis pasos: (1) partir de una línea base u objetivo, (2) medir la realidad, (3) comparar, (4) analizar causa, (5) decidir y (6) actuar retroalimentando al sistema. Sin objetivo ni umbral previo existen datos sueltos, pero no hay control. Además, debemos escalar desde datos crudos (12 historias abiertas, S/ 84k gastados) hacia información ([[term:cpi]] = 0.88), insight (cuello de botella en integración), decisión (reducir [[term:wip]]), acción esta semana y [[term:outcome]] (recuperar el [[term:forecast]]).',
        'Para medir con criterio se combinan [[term:leading_indicator]] —señales tempranas como trabajo bloqueado >48 h, caída en cobertura de pruebas o utilización >85 % sostenida— con [[term:lagging_indicator]] —hechos consumados como costo acumulado o hitos incumplidos—. Toda métrica debe cumplir el filtro SMART (Específica, Medible, Accionable, Relevante y Temporal), asociarse a semáforos [[term:rag_status]] con tolerancias explícitas y adaptarse a una cadencia multinivel según el enfoque ([[term:predictive]], [[term:adaptive]] o [[term:hybrid]]).',
      ],
      keyBullets: [
        {
          label: 'Monitoreo ≠ Control',
          detail: 'Monitorear observa y diagnostica tendencias; controlar activa decisiones correctivas y preventivas.',
        },
        {
          label: 'Leading vs. Lagging',
          detail: 'Leading anticipa riesgos antes del golpe (ej. bloqueos >48 h); lagging confirma lo ya ocurrido.',
        },
        {
          label: 'Filtro SMART en PMBOK® 8',
          detail: 'Medir consume tiempo del equipo: toda métrica debe habilitar una decisión concreta.',
        },
        {
          label: 'Tolerancias RAG',
          detail: 'Verde (gestiona el equipo), Ámbar (plan de recuperación), Rojo (umbral excedido → escalar).',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Escalera Dato → Decisión y umbrales RAG en SaludConecta',
        body: 'El equipo detecta 4 pruebas de interoperabilidad HL7 bloqueadas más de 48 horas (leading indicator) y un SPI de 0.88 durante dos semanas seguidas (umbral ámbar-rojo). En lugar de esperar el hito fallido de fin de mes (lagging), el PM activa el protocolo de escalamiento, limita el WIP de nuevas historias y asigna dos ingenieros senior a destrabar el conector.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: La cadencia también se diseña por nivel',
        standardView:
          'Los proyectos reportan periódicamente el estado de avance y variaciones frente al plan.',
        practicalView:
          'No pongas al sponsor en reuniones diarias de bloqueos ni esperes un comité mensual para detectar un cuello de botella en QA. El equipo controla diariamente flujo y defectos; el PM revisa variaciones semanales; y el Steering Committee decide por excepción quincenal o por gate cuando se rompen tolerancias.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c11-t02',
      order: 2,
      title: 'Tema 2: Desempeño Integral, Dashboards y Análisis de Causa',
      badge: 'Diapositivas 17–30',
      estimatedMinutes: 10,
      sourceSlides: [17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
      summaryLead:
        'El proceso Monitor and Control Project Performance funciona como torre de control: transforma datos brutos en reportes ejecutivos de 30 segundos.',
      explanation: [
        'En [[term:pmbok]] 8, Monitor and Control Project Performance (Fig. 2-9) actúa como torre de control multidominio. Recibe el plan, registros de supuestos, incidentes y riesgos, reportes de calidad y datos de desempeño para responder ocho preguntas clave: ¿cumplimos el plan?, ¿cómo usamos presupuesto y recursos?, ¿seguimos rumbo al beneficio?, ¿qué trade-offs decidir?, ¿qué riesgos cambiaron?, ¿cumpliremos aceptación?, ¿sigue vigente la estrategia de proveedores? y ¿qué necesita saber cada interesado?',
        'Para responderlas se aplica una caja de herramientas analítica: análisis de variación (cuánto nos desviamos), de tendencias (si mejora o empeora), de causa raíz o [[term:rca]] (por qué ocurrió, buscando fallas sistémicas y nunca culpables), de alternativas, costo-beneficio y valor ganado. Así se recorre el flujo oficial de Work Performance Data (datos crudos como AC = S/ 280k) → Work Performance Information (CPI = 0.86) → Work Performance Reports ([[term:eac]] ≈ S/ 700k y plan de recuperación requerido).',
        'El [[term:dashboard]] materializa esa síntesis, pero exige seis reglas de diseño: una audiencia por tablero (no mezclar tablero ejecutivo con tablero de equipo), una pregunta por visual, contexto contra línea base, tendencia histórica, dueño/decisión explícita y pocas métricas. Así evitamos antipatrones graves como las vanity metrics ("100 tickets cerrados" sin valor), [[term:rag_status]] subjetivo "por sensación", snapshots sin tendencia, cementerios de 30 gráficos, metric gaming y falsa precisión. Finalmente, la regla de oro separa Status ("¿dónde estamos?") de Trend ("¿qué está pasando?") y de [[term:forecast]] ("¿dónde terminaremos?").',
      ],
      keyBullets: [
        {
          label: 'WPD → WPI → WPR',
          detail: 'Dato crudo contextualizado pasa a información analizada y luego a reporte ejecutable para decidir.',
        },
        {
          label: 'Narrativa ejecutiva (5 puntos)',
          detail: 'Qué cambió, impacto probable, decisiones requeridas, próximos 7–14 días y nivel de confianza.',
        },
        {
          label: '6 antipatrones de tablero',
          detail: 'Vanity metrics, RAG subjetivo, snapshot sin historia, data graveyard, metric gaming y falsa precisión.',
        },
        {
          label: 'Tendencia > Foto única',
          detail: 'Un SPI = 0.94 aislado parece manejable; la serie 1.03 → 0.94 → 0.86 obliga a intervenir hoy.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Lectura integrada de tablero en SaludConecta (Práctica 1)',
        body: 'Nuestro tablero de SaludConecta muestra SPI = 0.89, CPI = 0.92, 6 riesgos altos, Migración de datos al 58 % y pruebas [[term:uat]] apenas al 44 %, mientras el sponsor exige mantener la fecha de lanzamiento. En lugar de describir los porcentajes, el PM aplica RCA: el atraso en UAT deriva de la migración de datos incompleta y una API externa pendiente. Presenta un pronóstico P50/P80 realista y propone reforzar datos 2 semanas o recortar el alcance secundario del Release 1.',
      },
      diagrams: [],
      miniExercise: {
        title: 'Diagnóstico de tablero y señales (Diapositivas 21–30)',
        instructions: 'Elige la clasificación correcta para cada situación de monitoreo y diseño de dashboards.',
        choices: ['Antipatrón de dashboard', 'Leading indicator / Insight causal', 'Narrativa ejecutiva correcta'],
        items: [
          {
            id: 'c11-ex1-1',
            statement: 'El reporte semanal presume "140 tickets cerrados" mientras el módulo central sigue rechazado en UAT.',
            answer: 'Antipatrón de dashboard',
            rationale: 'Es una vanity metric: mide volumen de actividad sin reflejar valor entregado ni aceptación real.',
          },
          {
            id: 'c11-ex1-2',
            statement: 'El bloque de estado resume: qué cambió esta semana, impacto en EAC +8 %, decisión solicitada al sponsor y próximos 14 días.',
            answer: 'Narrativa ejecutiva correcta',
            rationale: 'Un semáforo RAG sin narrativa es decorativo; la narrativa ejecutiva conecta estado con decisión.',
          },
          {
            id: 'c11-ex1-3',
            statement: 'Al investigar por qué cae el avance, se descubre que 3 ambientes de prueba se despliegan manualmente y bloquean las pruebas integrales.',
            answer: 'Leading indicator / Insight causal',
            rationale: 'El análisis de causa raíz identifica la falla sistémica (despliegue manual) en lugar de buscar culpables.',
          },
        ],
      },
    },
    {
      id: 'u3-c11-t03',
      order: 3,
      title: 'Tema 3: Control de Alcance: Scope Creep, Gold Plating y Cambio Legítimo',
      badge: 'Diapositivas 32–36',
      estimatedMinutes: 6,
      sourceSlides: [32, 33, 34, 35, 36],
      summaryLead:
        'Controlar el alcance no significa congelar el producto ante el aprendizaje, sino distinguir qué trabajo aporta valor autorizado y qué trabajo erosiona fecha y presupuesto.',
      explanation: [
        'El proceso Monitor and Control Scope (Fig. 2-18) compara la línea base de alcance o el [[term:product_backlog]] aprobado frente al trabajo realmente completado, aceptado y solicitado. El mecanismo varía según el enfoque: en predictivo protegemos la [[term:scope_statement]], la [[term:wbs]] y los cambios formales; en adaptativo controlamos la meta del producto, el backlog ordenado y los [[term:acceptance_criteria]]; y en híbrido combinamos alcance macro de lanzamiento con repriorización controlada por nivel de decisión.',
        'Es fundamental distinguir tres fenómenos distintos: [[term:scope_creep]] ocurre cuando se agrega trabajo sin evaluación ni autorización (el alcance crece mientras fecha y presupuesto permanecen iguales); [[term:gold_plating]] sucede cuando el equipo técnico añade características no pedidas "porque puede" sin valor validado; y cambio legítimo aparece cuando nueva información cambia la mejor decisión y se respalda con [[term:business_case]], análisis de impacto y aprobación o repriorización formal.',
        'En entregas adaptativas, controlar el alcance se apoya en seis métricas concretas: gráfico burnup (contrasta trabajo terminado frente a expansión del alcance total), salud del backlog, tasa de aceptación, tasa de retrabajo, valor entregado validado y [[term:wip]]. Si de 18 funcionalidades aprobadas se aceptan 12 pero 2 regresan por retrabajo y llegan 4 nuevas (+22 % potencial), la respuesta profesional no es "meter todo", sino valorar las nuevas frente a capacidad, repriorizar el release y escalar si se excede la tolerancia.',
      ],
      keyBullets: [
        {
          label: 'Scope Creep',
          detail: 'Alcance agregado sin evaluación ni autorización; fecha y presupuesto quedan comprimidos.',
        },
        {
          label: 'Gold Plating',
          detail: 'Funcionalidades extras agregadas por el equipo sin requerimiento ni valor validado.',
        },
        {
          label: 'Cambio legítimo',
          detail: 'Nueva evidencia + caso de negocio + impacto evaluado + aprobación o repriorización.',
        },
        {
          label: 'Burnup y Rework Rate',
          detail: 'Hacen visible si la meta se mueve hacia arriba o si lo "aceptado" vuelve por defectos.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Frenando el gold plating en la sala de espera virtual',
        body: 'El Release 1 de SaludConecta incluye 18 historias aprobadas. A mitad de ciclo, un desarrollador añade animaciones 3D no solicitadas (gold plating) y la gerencia comercial pide "de paso" encuestas de marketing por WhatsApp sin ajustar fecha (scope creep). El PM detiene las animaciones, evalúa las encuestas mediante un cambio formal y las pospone al Release 2 para proteger las 18 historias clínicas.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c11-t04',
      order: 4,
      title: 'Tema 4: Control de Cronograma, Flujo (Kanban) y Métricas DORA 2025',
      badge: 'Diapositivas 38–44',
      estimatedMinutes: 7,
      sourceSlides: [38, 39, 40, 41, 42, 43, 44],
      summaryLead:
        'Controlar el cronograma no es perseguir fechas en un calendario estático, sino gobernar la fecha de corte, la ruta crítica, las colas de flujo y la incertidumbre.',
      explanation: [
        'Monitor and Control Schedule (Fig. 2-24) comienza fijando una [[term:data_date]] única ("el ahora" del proyecto) para que avance físico, costos, riesgos y pronósticos hablen del mismo corte temporal. A partir de ella analizamos el [[term:cpm]]: un retraso en tareas con [[term:float]] puede absorberse, pero un atraso en la ruta crítica (por ejemplo, Datos → Integración API → Migración → UAT → Go-live) desplaza la fecha final.',
        'Cuando existe incertidumbre técnica, dar un único día determinístico ("Go-live: 18 Oct") confunde precisión con certeza. Es mucho más profesional trabajar con escenarios (optimista, más probable, pesimista) o pronósticos probabilísticos como P50 (50 % de probabilidad de cumplir) y P80 (80 % de confianza para compromisos ejecutivos).',
        'En software moderno complementamos el cronograma con seis métricas de flujo —[[term:cycle_time]], [[term:throughput]], Work Item Age, [[term:wip]], [[term:lead_time]] y tiempo bloqueado— y con las cinco [[term:dora_metrics]] actualizadas (2025/2026): Change Lead Time, Deployment Frequency, Failed Deployment Recovery Time, Change Failure Percentage y Deployment Rework Rate. Además, al mirar la edad de los ítems abiertos nunca debemos conformarnos con el promedio: una distribución [1, 2, 2, 3, 4, 5, 8, 13, 21 días] tiene promedio bajo pero esconde una cola crítica bloqueada hace tres semanas.',
      ],
      keyBullets: [
        {
          label: 'Data Date consistente',
          detail: 'Avance, costos, riesgos y pronósticos deben calcularse exactamente al mismo día de corte.',
        },
        {
          label: 'Ruta crítica primero',
          detail: 'Se interviene según impacto sistémico en la red de dependencias, no según quién reclama más fuerte.',
        },
        {
          label: '5 métricas DORA 2025',
          detail: 'Change Lead Time, Deployment Frequency, Failed Recovery Time, Change Failure % y Deployment Rework Rate.',
        },
        {
          label: 'Distribución > Promedio',
          detail: 'Un promedio bajo oculta ítems envejecidos 21 días por bloqueos externos.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Colas ocultas y fecha P80 en SaludConecta',
        body: 'El equipo reporta un Cycle Time promedio de 4 días, pero al revisar la distribución de ítems abiertos aparece la integración con el laboratorio clínico envejecida 19 días (en ruta crítica hacia UAT). El PM deja de prometer una fecha única, comunica P50 = 18 de octubre y P80 = 31 de octubre, y monitorea el Change Failure Percentage para evitar acelerar despliegues a costa de caídas.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c11-t05',
      order: 5,
      title: 'Tema 5: Finanzas y Earned Value Management (EVM) Paso a Paso',
      badge: 'Diapositivas 46–55',
      estimatedMinutes: 12,
      sourceSlides: [46, 47, 48, 49, 50, 51, 52, 53, 54, 55],
      summaryLead:
        'EVM integra alcance, cronograma y costo en una sola base cuantitativa para evitar la trampa de pensar que "gastar menos de lo planeado" significa ahorrar.',
      explanation: [
        'Monitor and Control Finances (Fig. 2-30) vigila costos reales, flujo de caja, reservas y pronósticos integrándolos mediante [[term:evm]]. Su punto de partida es la Performance Measurement Baseline (PMB), que une alcance + cronograma + costo hasta un presupuesto total aprobado llamado [[term:bac]]. En cada fecha de corte comparamos tres magnitudes: [[term:pv]] (presupuesto del trabajo que debía completarse), [[term:ev]] (presupuesto del trabajo realmente completado) y [[term:ac]] (costo real incurrido por ese trabajo).',
        'A partir de PV, EV y AC calculamos variaciones e índices: [[term:cv]] = EV − AC (negativo indica sobrecosto) y [[term:sv]] = EV − PV (negativo indica retraso); [[term:cpi]] = EV / AC (si vale 0.86, solo ganamos S/ 0.86 de valor por cada S/ 1 gastado) y [[term:spi]] = EV / PV (si vale 0.80, avanzamos al 80 % del ritmo planificado). Para proyectar cuánto costará terminar el proyecto usamos cuatro fórmulas de [[term:eac]]: EAC₁ = BAC / CPI (si la ineficiencia de costo persiste), EAC₂ = AC + (BAC − EV) (si el desvío pasado fue atípico y el futuro sigue el plan), EAC₃ = AC + [[term:etc]] reestimado bottom-up (si el plan original ya no sirve) y EAC₄ = AC + (BAC − EV) / (CPI × SPI) (cuando costo y atraso de cronograma presionan juntos).',
        'Finalmente evaluamos cuánto margen resta: [[term:etc]] = EAC − AC es el dinero necesario desde hoy hasta el final; [[term:vac]] = BAC − EAC mide el superávit o déficit proyectado al cierre; y [[term:tcpi]] = (BAC − EV) / (BAC − AC) indica la eficiencia de costo exigida en el trabajo restante para cumplir el presupuesto original. Si el TCPI requerido supera ampliamente al CPI histórico, el BAC original ya no es creíble sin un cambio estructural. Dos advertencias clave de [[term:pmbok]] 8: primero, SPI mide avance en unidades monetarias y NO equivale a días de retraso; segundo, en entornos adaptativos puede usarse EVM con [[term:story_points]] ("Done" según [[term:dod]]) siempre que la medición sea estable y no se conviertan puntos a dinero arbitrariamente.',
      ],
      keyBullets: [
        {
          label: 'Triada base (PV · EV · AC)',
          detail: 'PV es lo planificado; EV es lo realmente ganado; AC es lo pagado.',
        },
        {
          label: 'Índices críticos (CPI · SPI)',
          detail: 'CPI = EV/AC y SPI = EV/PV. Todo valor menor que 1.0 revela desempeño desfavorable.',
        },
        {
          label: '4 rutas de EAC',
          detail: 'Persistente (BAC/CPI), atípico (AC + restante), bottom-up (AC + ETC) y combinado (CPI×SPI).',
        },
        {
          label: 'TCPI y realidad',
          detail: 'Si CPI histórico es 0.86 y TCPI exige 1.13 para salvar el BAC, se necesita intervenir o replanificar.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Diagnóstico EVM completo en la plataforma SaludConecta (Diapositiva 52)',
        body: 'El módulo de citas y receta electrónica tiene BAC = S/ 600k. A la fecha de corte debía haberse completado trabajo por PV = S/ 300k, pero solo se completó EV = S/ 240k pagando AC = S/ 280k. Resultados: CV = −40k, SV = −60k, CPI = 240/280 = 0.857 (≈ 0.86) y SPI = 240/300 = 0.80. Si la ineficiencia continúa, EAC = 600 / 0.857 ≈ S/ 700k, ETC = 420k y VAC = −100k. Con TCPI = (600−240)/(600−280) = 1.125, el sponsor debe decidir si aprueba +S/ 100k, recorta alcance o si el business case sigue siendo viable.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: SPI no es un calendario ni los puntos son soles',
        standardView:
          'EVM provee métricas estandarizadas de variación de cronograma (SV, SPI) y admite adaptación con story points.',
        practicalView:
          'Jamás digas "SPI = 0.80 significa 20 % más de días": puedes tener SPI = 0.95 adelantando tareas fáciles fuera de la ruta crítica mientras el hito real está bloqueado. Para fechas usa ruta crítica y P50/P80; usa EVM para detectar si quemas presupuesto más rápido de lo que produces valor.',
      },
      diagrams: ['evm-stress'],
      miniExercise: {
        title: 'Práctica 2 · Cálculo EVM en 15 minutos (Diapositiva 55)',
        instructions:
          'Con BAC = S/ 900k, PV = S/ 450k, EV = S/ 360k y AC = S/ 420k (asumiendo que el CPI actual continuará), selecciona la respuesta exacta.',
        choices: [
          'CV = −60k · SV = −90k · CPI = 0.86 · SPI = 0.80 · EAC ≈ 1,050k',
          'CV = −90k · SV = −60k · CPI = 0.80 · SPI = 0.86 · EAC ≈ 1,125k',
          'TCPI = 1.125 · VAC = −150k · ETC = 630k',
          'TCPI = 0.86 · VAC = +150k · ETC = 480k',
        ],
        items: [
          {
            id: 'c11-evm-1',
            statement: '¿Cuáles son las variaciones e índices de desempeño y el pronóstico EAC con tendencia de costo persistente?',
            answer: 'CV = −60k · SV = −90k · CPI = 0.86 · SPI = 0.80 · EAC ≈ 1,050k',
            rationale:
              'CV = 360 − 420 = −60k; SV = 360 − 450 = −90k; CPI = 360/420 = 6/7 ≈ 0.857 (0.86); SPI = 360/450 = 0.80; EAC = 900 / (6/7) = 1,050k.',
          },
          {
            id: 'c11-evm-2',
            statement: '¿Qué valores corresponden a ETC, VAC y TCPI(BAC) para ese mismo corte?',
            answer: 'TCPI = 1.125 · VAC = −150k · ETC = 630k',
            rationale:
              'ETC = 1,050k − 420k = 630k; VAC = 900k − 1,050k = −150k; TCPI = (900 − 360)/(900 − 420) = 540/480 = 1.125.',
          },
        ],
      },
    },
    {
      id: 'u3-c11-t06',
      order: 6,
      title: 'Tema 6: Control de Recursos, Comunicaciones e Interesados',
      badge: 'Diapositivas 57–60, 62–64',
      estimatedMinutes: 7,
      sourceSlides: [57, 58, 59, 60, 62, 63, 64],
      summaryLead:
        'Un proyecto de software rara vez fracasa por falta de horas registradas; fracasa por cuellos de capacidad, conocimiento concentrado y decisiones atascadas entre interesados.',
      explanation: [
        'Monitor and Control Resourcing (Fig. 2-45) vigila seis variables: disponibilidad, asignación real, utilización, capacidades técnicas, restricciones y capacidad futura. En la tabla de demanda/capacidad (diapositiva 58), ver Backend al 92 %, QA al 108 % y Data al 121 % no significa "productividad del 121 %", sino saturación que dispara multitarea, colas y defectos. Aquí vigilamos seis señales de riesgo: [[term:bus_factor]] = 1 (conocimiento crítico en una sola persona), sobreasignación >100 %, cambio constante de contexto, brecha de habilidades, rotación no prevista y horas extra sostenidas como estrategia.',
        'La diapositiva 60 traza una frontera ética y técnica decisiva: medir el sistema (tiempo bloqueado, demoras en traspasos, edad de ítems, tendencia de retrabajo y distribución del conocimiento) mejora el flujo; en cambio, vigilar personas con métricas tóxicas como líneas de código, cantidad de commits o horas conectado incentiva comportamientos disfuncionales.',
        'En paralelo, Monitor Stakeholder Engagement y Monitor Communications (Figs. 2-38 y 2-39) aseguran que la información llegue a tiempo y produzca acuerdos. Medimos latencia de decisión (cuánto tarda en resolverse un tema escalado), cierre de acuerdos, edad de escalamientos, ciclo de feedback, frescura del dato y decisiones cerradas por reunión. Para cerrar brechas usamos la matriz Current vs. Desired Engagement (ej. Operaciones en estado "Resistant" que debe pasar a "Supportive" involucrándose en la transición).',
      ],
      keyBullets: [
        {
          label: 'Demanda > 100 % ≠ Productividad',
          detail: 'QA al 108 % y Data al 121 % generan colas, context switching y caída de calidad.',
        },
        {
          label: 'Bus Factor = 1',
          detail: 'Dependencia crítica de una sola persona que conoce el módulo o pipeline.',
        },
        {
          label: 'Medir el sistema, no vigilar',
          detail: 'Evitar líneas de código, commits o ranking individual; medir blocked time y handoff delay.',
        },
        {
          label: 'Decision Latency',
          detail: 'Si un tema escalado tarda semanas en decidirse, el liderazgo es el cuello de botella.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Rescatando el cuello de Data y al área de Operaciones',
        body: 'En SaludConecta el equipo de Datos opera al 121 % de capacidad y solo un ingeniero entiende el script de anonimización clínica (Bus Factor = 1). Simultáneamente, Operaciones figura como "Resistant" en la matriz de engagement porque teme mayor carga manual. El PM documenta el script mediante pairing, reduce WIP de datos y suma al líder de mesa de ayuda clínica en las pruebas de transición.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c11-t07',
      order: 7,
      title: 'Tema 7: Control de Riesgo (KRIs), Escenarios P50/P80 e IA Copiloto',
      badge: 'Diapositivas 66–69, 71–76',
      estimatedMinutes: 8,
      sourceSlides: [66, 67, 68, 69, 71, 72, 73, 74, 75, 76],
      summaryLead:
        'Convertir la incertidumbre en decisiones cuantificadas exige vigilar KRIs, separar riesgos de incidentes y usar IA con trazabilidad sin delegar la gobernanza.',
      explanation: [
        'Monitor Risks (Fig. 2-53) revisa disparadores, dueños y reservas; descubre riesgos nuevos, secundarios y [[term:residual_risk]]; y evalúa si las respuestas están reduciendo la exposición agregada mediante un Risk Burndown y seis [[term:kri]]: exposición total, cercanía al trigger, cumplimiento de respuestas, riesgos sin dueño, consumo de reserva de contingencia y envejecimiento de riesgos altos. Además, nunca se confunde un riesgo (evento incierto futuro controlado por probabilidad/impacto y trigger) con un incidente del [[term:issue_log]] (condición actual ya ocurrida controlada por severidad, dueño y fecha límite).',
        'El [[term:forecast]] integral cubre seis frentes (costo, cronograma, recursos, riesgo, alcance y beneficios) y se comunica comparando escenarios explícitos (ej. Escenario A mantener alcance: 31 Oct y S/ 700k con riesgo alto; Escenario B reducir Release 1: 18 Oct y S/ 650k; Escenario C añadir capacidad: 22 Oct y S/ 735k). Expresar fechas como P50 = 18 Oct / P80 = 31 Oct junto con el nivel de confianza evita vender falsa certeza.',
        'Finalmente, las tendencias 2025–2026 posicionan a la IA como copiloto, nunca piloto automático: ayuda a resumir estados, detectar anomalías y redactar borradores ejecutivos, pero introduce alucinaciones, sesgos históricos y falsa confianza si falta validación humana y audit trail. El informe DORA 2025 confirma que la adopción de IA elevó el throughput pero mostró relación negativa con la estabilidad de entrega: la IA amplifica el sistema que ya tienes; si tus controles son débiles, acelera el retrabajo e inestabilidad, especialmente en sectores regulados que exigen trazabilidad completa.',
      ],
      keyBullets: [
        {
          label: '6 KRIs esenciales',
          detail: 'Exposición, proximidad al trigger, % respuestas a tiempo, unowned risks, consumo de reserva y risk aging.',
        },
        {
          label: 'Riesgo ≠ Issue',
          detail: 'Riesgo es incertidumbre futura con trigger; Issue es problema actual que exige acción inmediata.',
        },
        {
          label: 'Escenarios + P50/P80',
          detail: 'Comparar opciones de alcance/costo/fecha y comunicar rangos probabilísticos en lugar de promesas únicas.',
        },
        {
          label: 'DORA 2025 + IA Copiloto',
          detail: 'IA acelera producción pero puede degradar estabilidad si faltan pruebas, thresholds y control humano.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Matriz de escenarios e IA controlada en SaludConecta',
        body: 'El PM presenta al comité tres escenarios para el lanzamiento de recetas digitales: mantener todo el alcance (31 Oct, S/ 700k, riesgo alto en UAT) o lanzar el flujo esencial el 18 Oct (S/ 650k, P80 25 Oct) difiriendo analítica avanzada. Aunque el equipo usa IA generativa para acelerar pruebas unitarias, mantiene puertas de calidad humanas obligatorias para que la mayor velocidad no dispare defectos en producción.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c11-t08',
      order: 8,
      title: 'Tema 8: Prácticas de Tablero, Variación Multidominio y Proyecto Sem. 11',
      badge: 'Diapositivas 79–84',
      estimatedMinutes: 6,
      sourceSlides: [79, 80, 81, 82, 83, 84],
      summaryLead:
        'Cerramos la teoría convirtiendo el aprendizaje en un tablero ejecutivo de 1 página (máximo 8 métricas) y una respuesta integrada de variaciones para el proyecto de curso.',
      explanation: [
        'La Práctica 3 exige diseñar un [[term:dashboard]] de 1 sola página para el [[term:steering_committee]] legible en 60 segundos, con un tope estricto de 8 métricas. Toda métrica incluida debe tener umbral definido, fuente de datos verificable, dueño y una decisión que pueda cambiar. El tablero debe mostrar estado actual, tendencia, pronóstico, riesgos e incidentes principales, decisiones requeridas y [[term:data_date]] explícita.',
        'La Práctica 4 entrena el pensamiento sistémico ante una variación multidominio simultánea: el proveedor API se retrasa 3 semanas, el arquitecto compartido cae al 50 %, el sponsor pide 2 funcionalidades nuevas y el AC ya supera el pronóstico semanal en 12 %. En lugar de analizar cada problema en silos, evaluamos impacto conjunto en alcance, cronograma, costo, recursos, riesgo, interesados y valor para proponer 1 acción inmediata, 1 forecast actualizado, 1 umbral de escalamiento y 1 dato adicional crítico.',
        'Para la evidencia de la Semana 11 del Proyecto Integrador, cada equipo entrega el paquete de seis piezas: Data Date, Dashboard multidominio con umbrales y tendencias, Status Report con narrativa ejecutiva, Variaciones analizadas, Forecast de costo/fecha/alcance con supuestos y Decisiones con dueño asignado. Como síntesis final: controlar no es mirar el tablero, es cambiar el futuro del proyecto.',
      ],
      keyBullets: [
        {
          label: 'Regla 8×60 del tablero',
          detail: 'Máximo 8 métricas accionables legibles en 60 segundos por el Steering Committee.',
        },
        {
          label: 'Impacto multidominio',
          detail: 'Un retraso de proveedor + nuevas features + sobrecosto se analizan juntos, nunca por separado.',
        },
        {
          label: 'Evidencia Semana 11',
          detail: 'Data Date + Dashboard + Status Report + Variances + Forecast + Decisiones con owner.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Paquete de evidencia Semana 11 de SaludConecta',
        body: 'El tablero de 1 página de SaludConecta reúne exactamente 7 métricas (CPI, SPI, EAC, WIP de integración, P85 Cycle Time, Cobertura UAT y Exposición de Riesgo), fija corte al viernes 18:00, explica el +12 % de AC por horas de refactorización de API y solicita al sponsor aprobar la repriorización del Release 1 antes del lunes.',
      },
      diagrams: [],
    },
  ],
  closingCase: {
    id: 'u3-c11-case',
    title: 'Casos Reales de Cierre: VA Software Asset Management & UK Pensions Dashboards',
    subtitle:
      'Por qué un marco de métricas "en borrador" o sin capacidades y gobernanza real conduce a sobrecostos de +23 % y años de retraso (2026)',
    sourceSlides: [77, 78],
    context:
      'El primer caso (U.S. GAO-26-108641, marzo de 2026) auditó el programa Software Asset Management del Department of Veterans Affairs (VA): tenía un plan de riesgos con dashboards, revisiones mensuales y reportes trimestrales previstos en papel, pero sin ejecutar en la práctica y sin un cronograma maestro integrado ni estimación completa de costos. El segundo caso (UK National Audit Office, Pensions Dashboards Programme, con ~16.3 millones de usuarios estimados) registró un aumento de +23 % en su costo estimado y una extensión de +2 años en su entrega.',
    whatWentWrong:
      'En el VA, confundieron tener documentos "en draft" con tener el sistema bajo control: sin [[term:baseline]] aprobada, dueño asignado, cadencia ejecutada ni datos confiables, el marco de monitoreo no controla absolutamente nada. En el UK Pensions Dashboards Programme, el NAO atribuyó las desviaciones a la combinación de escasez de capacidades y habilidades digitales, gobernanza ineficaz para decidir a tiempo y escalada en costos de proveedores externos. Ambos casos demuestran que el monitoreo integral exige conectar costo, cronograma, capacidad de recursos, proveedores y gobernanza efectiva.',
    sixLenses: [
      {
        code: 'G',
        name: 'Gobernanza',
        question: '¿Quién rendía cuentas y operaba la cadencia de control?',
        diagnosis:
          'En VA el plan de reportes existía en papel pero nadie ejecutaba revisiones mensuales ni había dueño efectivo; en Reino Unido la gobernanza ineficaz retrasó decisiones correctivas.',
        linkedSectionId: 'u3-c11-t01',
      },
      {
        code: 'V',
        name: 'Valor',
        question: '¿Se protegió el beneficio para millones de usuarios?',
        diagnosis:
          'Extender 2 años la entrega de Pensions Dashboards postergó el acceso ciudadano a información previsional para 16.3M de usuarios mientras el costo crecía +23 %.',
        linkedSectionId: 'u3-c11-t05',
      },
      {
        code: 'C',
        name: 'Calidad',
        question: '¿Había baselines auditables y datos consistentes?',
        diagnosis:
          'VA carecía de cronograma maestro integrado y estimación completa de costos, imposibilitando calcular variaciones o pronósticos EVM creíbles.',
        linkedSectionId: 'u3-c11-t02',
      },
      {
        code: 'R',
        name: 'Riesgo',
        question: '¿Los KRIs y señales de capacidad activaron respuestas tempranas?',
        diagnosis:
          'El déficit de skills digitales y la dependencia de proveedores en Reino Unido no se contuvieron antes de impactar el cronograma en +2 años.',
        linkedSectionId: 'u3-c11-t07',
      },
      {
        code: 'I',
        name: 'Interesados',
        question: '¿Los tomadores de decisión recibían información útil y oportuna?',
        diagnosis:
          'Sin dashboards operativos reales ni decisiones documentadas con propietario, el monitoreo quedó reducido a intención administrativa.',
        linkedSectionId: 'u3-c11-t06',
      },
      {
        code: 'C',
        name: 'Cambio',
        question: '¿Se adaptó el plan cuando cambió la capacidad y el costo externo?',
        diagnosis:
          'Faltó replanificación oportuna de alcance, recursos y contratos frente a las restricciones reales de talento y proveedores.',
        linkedSectionId: 'u3-c11-t08',
      },
    ],
    takeaways: [
      'Un framework de monitoreo "en borrador" sin cadencia, datos ni dueño no controla nada.',
      'Monitorear es observar tendencias; controlar es decidir acciones correctivas o preventivas.',
      'Un dashboard útil mezcla leading y lagging indicators con umbrales RAG y narrativa ejecutiva.',
      'EVM integra PV, EV y AC para proyectar EAC y validar con TCPI si el presupuesto sigue siendo realista.',
      'SPI mide avance monetario, nunca días calendario; para fechas usa ruta crítica y rangos P50/P80.',
      'La IA amplifica el sistema actual: sin controles ni calidad previa, acelera la inestabilidad.',
    ],
    linkedSectionIds: [
      'u3-c11-t01',
      'u3-c11-t02',
      'u3-c11-t05',
      'u3-c11-t06',
      'u3-c11-t07',
      'u3-c11-t08',
    ],
  },
  bridgeOut:
    'Una vez que el monitoreo y EVM detectan una desviación o surge una nueva necesidad de negocio o seguridad, ¿cómo decidimos formalmente qué cambiar, cómo validamos que el entregable cumpla calidad y cómo replanificamos todo el sistema sin romper la trazabilidad? Eso lo resolvemos en la Clase 12 (Cambios, CCB, Riesgos, Validación y Replanificación).',
  mediaCards: [
    {
      id: 'media-c11-1',
      title: 'Formulario maestro EVM: las 11 siglas que debes dominar sin dudar',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Resumen rápido de fórmulas base, variaciones, índices y pronósticos de cierre para resolver cualquier corte de control.',
      keyPoints: [
        'Base al corte: PV (planeado), EV (ganado), AC (gastado) y BAC (presupuesto total).',
        'Variaciones e índices: CV = EV − AC, SV = EV − PV, CPI = EV/AC, SPI = EV/PV.',
        'Cierre y viabilidad: EAC = BAC/CPI (persistente), ETC = EAC − AC, VAC = BAC − EAC y TCPI = (BAC−EV)/(BAC−AC).',
      ],
    },
    {
      id: 'media-c11-2',
      title: 'Checklist de 60 segundos para tu Dashboard de Semana 11',
      durationLabel: 'Lectura 1 min · Offline',
      summary:
        'Filtro práctico para evitar cementerios de gráficos y vanity metrics antes de presentar al Steering Committee.',
      keyPoints: [
        'Incluye Data Date explícita, máximo 8 métricas y al menos 2 leading indicators tempranos.',
        'Cada semáforo RAG debe explicar causa raíz, tendencia, pronóstico P50/P80 y decisión solicitada.',
        'Separa el tablero del equipo (WIP, Cycle Time, defectos) del tablero ejecutivo (EAC, hitos, riesgos top).',
      ],
    },
  ],
  excludedSlides: [
    { slide: 1, reason: 'cover', note: 'Portada de la Clase 11: Monitoreo y Control del Desempeño.' },
    { slide: 3, reason: 'agenda', note: 'Agenda de los 8 bloques de la sesión 11.' },
    { slide: 6, reason: 'divider', note: 'Separador de sección 1: Monitoring & Controlling Focus Area.' },
    { slide: 16, reason: 'divider', note: 'Separador de sección 2: Desempeño integral.' },
    { slide: 31, reason: 'divider', note: 'Separador de sección 3: Control de Alcance.' },
    { slide: 37, reason: 'divider', note: 'Separador de sección 4: Control de Cronograma.' },
    { slide: 45, reason: 'divider', note: 'Separador de sección 5: Finanzas y Earned Value Management.' },
    { slide: 56, reason: 'divider', note: 'Separador de sección 6: Control de Recursos.' },
    { slide: 61, reason: 'divider', note: 'Separador de sección 7: Comunicaciones e Interesados.' },
    { slide: 65, reason: 'divider', note: 'Separador de sección 8: Control de Riesgo.' },
    { slide: 70, reason: 'divider', note: 'Separador de sección 9: Forecasts y escenarios.' },
  ],
};

import type { ClassContent } from '@/types/curriculum';

export const classU3C12: ClassContent = {
  id: 'u3-c12',
  week: 12,
  unitId: 'U3',
  title: 'Clase 12 · Cambios (CCB), Riesgos, Validación y Replanificación',
  subtitle:
    'Assess and Implement Changes en PMBOK® 8, Comité de Control de Cambios (CCB), MCDA, respuestas a riesgos, QA vs. QC, UAT, replanificación integral y entrega progresiva.',
  sourcePdf: 'clase12.pdf',
  totalSlides: 84,
  learningOutcomes: [
    'Aplicar el proceso Assess and Implement Changes de PMBOK® 8 utilizando Integrated Change Control y Backlog Management como técnicas.',
    'Evaluar solicitudes de cambio mediante análisis de impacto multidominio, matriz MCDA y análisis costo-beneficio (ΔB, ΔC, ΔR).',
    'Ejecutar y monitorear respuestas a riesgos distinguiendo plan de contingencia, fallback plan y workaround, así como riesgo residual y secundario.',
    'Diferenciar entregables verificados (QC) de entregables aceptados (Validate Scope / UAT) y distinguir defecto frente a cambio.',
    'Replanificar líneas base, pronósticos, contratos y backlog sin confundir Rebaseline con Forecast Update, aplicando entrega progresiva y postmortems sin culpa.',
  ],
  bridgeIn:
    'En la Clase 11 aprendimos a construir la torre de control del proyecto: métricas SMART, tableros ejecutivos, [[term:evm]] y pronósticos P50/P80 para detectar desviaciones antes de estrellarnos. Ahora, cuando el tablero alerta una desviación o aparece un nuevo requisito regulatorio o vulnerabilidad, entramos a la Clase 12 para decidir cambios con gobernanza, activar respuestas a riesgos, validar calidad antes de aceptar y replanificar todo el sistema de forma trazable hacia el cierre de PE3.',
  sections: [
    {
      id: 'u3-c12-t00',
      order: 0,
      title: 'Inicio: ¿Cuándo un Cambio Técnico se Vuelve Decisión de Gobernanza?',
      badge: 'Diapositivas 2, 4–5',
      estimatedMinutes: 5,
      sourceSlides: [2, 4, 5],
      summaryLead:
        'Un cambio de configuración aparentemente menor puede tumbar regiones enteras en la nube durante horas si se ejecuta sin evaluación sistémica ni plan de reversión.',
      explanation: [
        'La Clase 12 inicia con un incidente real del 14 de julio de 2026: en Google Cloud VMware Engine, una actualización de red introdujo un conflicto que provocó 10 horas y 40 minutos de fallas de conectividad en clústeres stretched a través de 2 regiones, incluyendo Frankfurt (europe-west3), obligando a ejecutar [[term:rollback]] completo y restauración de red. Un único cambio etiquetado como "técnico" se convirtió de golpe en una decisión crítica de gobernanza y continuidad.',
        'Al contrastar seis posturas expertas —Project Manager, Product Manager, Arquitecto de Software, Quality Lead, Risk Manager y [[term:sponsor]]/[[term:ccb]]— queda claro el equilibrio buscado: controlar el cambio NO significa bloquearlo ni aprobarlo por defecto. Como resume el consenso de apertura, el objetivo no es minimizar cambios, sino maximizar [[term:value]] preservando trazabilidad, gobernanza y control de riesgos.',
        'Esta sesión cierra la Unidad 3 conectando seis capacidades que conforman el expediente integrador PE3: evaluar impacto multidominio, decidir con autoridad explícita, implementar cambios y respuestas a riesgos, validar calidad y aceptación, replanificar líneas base o backlog y capturar lecciones aprendidas.',
      ],
      keyBullets: [
        {
          label: 'Incidente Google Cloud (2026)',
          detail: '1 cambio de red causó 10h 40m de caída en 2 regiones por falta de contención y validación.',
        },
        {
          label: 'Controlar ≠ Bloquear',
          detail: 'El cambio legitima el aprendizaje; la gobernanza asegura que los trade-offs se decidan conscientemente.',
        },
        {
          label: 'Efecto dominó',
          detail: 'Un cambio que reduce un riesgo técnico puede introducir riesgos secundarios en arquitectura o contratos.',
        },
        {
          label: 'Meta de PE3',
          detail: 'Expediente completo: CR + impacto + decisión + plan actualizado + riesgos + lecciones.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'El parche de red antes del turno médico en SaludConecta',
        body: 'El equipo de infraestructura propone actualizar las reglas del balanceador de SaludConecta un martes a mediodía llamándolo "ajuste menor". Al aplicar el enfoque de Clase 12, el arquitecto detecta riesgo de corte en videoconsultas activas: deja de ser una tarea invisible y pasa a evaluarse con ventana controlada, pruebas previas y rollback listo.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c12-t01',
      order: 1,
      title: 'Tema 1: Assess and Implement Changes en PMBOK® 8 y Gobernanza',
      badge: 'Diapositivas 7–12',
      estimatedMinutes: 7,
      sourceSlides: [7, 8, 9, 10, 11, 12],
      summaryLead:
        'Antes de abrir un formulario, debemos diagnosticar si enfrentamos un riesgo, un incidente, un defecto o una verdadera solicitud de cambio dentro del marco PMBOK® 8.',
      explanation: [
        'Los proyectos de software cambian por ocho fuentes legítimas: negocio, usuario, tecnología, riesgo, calidad, regulación, proveedor y entorno. Sin embargo, no todo evento merece convertirse en una [[term:change_request]]: un riesgo incierto va al [[term:risk_register]]; un problema ya ocurrido va al [[term:issue_log]]; un defecto de conformidad se corrige como reparación con evidencia de calidad; un nuevo requisito se elicita y prioriza; y únicamente la petición formal de modificar una [[term:baseline]], producto o plan se gestiona como Change Request.',
        'Aquí hay una precisión crucial de [[term:pmbok]] 8 frente a la edición 6: el proceso oficial ahora se llama Assess and Implement Changes (§2.1.6.8, Fig. 2-10) y pertenece al Dominio de Desempeño de Gobernanza, operando desde el inicio hasta el cierre. Integrated Change Control ya NO es un proceso separado del PMBOK® 6, sino una herramienta y técnica dentro de Assess and Implement Changes junto con [[term:mcda]], análisis costo-beneficio, votación, Backlog Management y herramientas de control.',
        'Además, la autoridad para aprobar cambios se escalona por nivel (equipo dentro de tolerancia, PM por delegación, [[term:ccb]] para impacto en línea base o multidominio, Sponsor para valor/presupuesto y Gobernanza superior para cambios estratégicos) y se adapta según el ciclo de vida: en [[term:predictive]] todo cambio de línea base exige control formal y [[term:rebaseline]] autorizado; en [[term:adaptive]] el cambio entra por priorización del [[term:product_backlog]]; y en [[term:hybrid]] se fijan fronteras claras entre lo flexible y lo contractual.',
      ],
      keyBullets: [
        {
          label: 'PMBOK® 8 §2.1.6.8',
          detail: 'El proceso es Assess and Implement Changes (Gobernanza); Integrated Change Control es su técnica.',
        },
        {
          label: 'Diagnóstico previo (5 rutas)',
          detail: 'Separar riesgo, incidente, defecto, nuevo requisito y solicitud de cambio evita burocracia.',
        },
        {
          label: 'Jerarquía de autoridad',
          detail: 'Equipo (tolerancia) → PM (delegado) → CCB (baseline/multidominio) → Sponsor → Portafolio.',
        },
        {
          label: 'Gobierno por enfoque',
          detail: 'Predictivo protege baselines; adaptativo gestiona backlog; híbrido traza fronteras explícitas.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Clasificando cinco eventos reales en la semana 12 de SaludConecta',
        body: 'En un mismo día aparecen: (1) un bug en el filtro de alergias (defecto: se repara contra QA sin CCB), (2) caída del servidor de correo (incidente: Issue Log), (3) posible demora del proveedor SMS (riesgo: Risk Register), (4) reordenar dos historias del sprint (Backlog Management por el Product Owner) y (5) exigir firma digital biométrica por nueva norma del MINSA afectando fecha y costo (Change Request formal ante el CCB).',
      },
      professorMindset: {
        title: 'Criterio del Profesor: No enseñes PMBOK® 6 disfrazado de PMBOK® 8',
        standardView:
          'PMBOK® 8 ubica Assess and Implement Changes en el Dominio de Gobernanza e incluye Integrated Change Control y Backlog Management como Tools & Techniques.',
        practicalView:
          'Si obligas a un equipo ágil a llenar un formato de CCB para cambiar el orden de dos historias del backlog, creas teatro burocrático. Y si permites que un desarrollador cambie una fecha contractual o un control regulatorio sin CCB, pierdes gobernanza. Define la frontera desde el día uno.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c12-t02',
      order: 2,
      title: 'Tema 2: Flujo del CCB, Impacto Multidominio, MCDA y Escalamiento',
      badge: 'Diapositivas 13–26',
      estimatedMinutes: 11,
      sourceSlides: [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26],
      summaryLead:
        'Aprobar un cambio sin analizar sus ocho dominios ni definir plan de reversión rompe la trazabilidad; el CCB decide sobre trade-offs explícitos, nunca por intuición.',
      explanation: [
        'El flujo completo del cambio sigue diez pasos encadenados: detectar → registrar en el Change Log → analizar → decidir → planificar → implementar → verificar → comunicar → actualizar documentos → aprender. Cada entrada del Change Log mantiene estado trazable (Submitted, Analyzing, Approved, Rejected, Deferred, Implemented, Closed), dueño, fecha y evidencia, respaldada por una Change Request completa de ocho campos que incluye motivo de negocio, valor esperado, análisis de impacto en ocho dominios (Alcance, Cronograma, Finanzas, Recursos, Riesgo, Calidad, Interesados y Adquisiciones), opciones y plan de [[term:rollback]].',
        'No todos los cambios reciben el mismo tratamiento: distinguimos acción correctiva, acción preventiva, reparación de defecto, cambio de línea base, cambio de producto, cambio de proceso y cambio de emergencia. En un cambio de emergencia (como una vulnerabilidad 0-day o caída crítica) se comprime el flujo usando una Autoridad de Cambio de Emergencia, pero JAMÁS se eliminan el registro, la evaluación mínima, el plan de rollback, la evidencia y la revisión posterior obligatoria.',
        'Cuando el cambio cruza tolerancias y sube al [[term:ccb]] —comité integrado según el caso por Sponsor, PM, Product Owner, Arquitectura, Finanzas, Seguridad, Calidad, Compras y Operaciones con quórum y SLA de decisión—, evaluamos con ocho criterios (valor, urgencia, costo/TCO, riesgo, complejidad, calidad, reversibilidad y alineamiento). Para transparentar trade-offs combinamos Análisis Costo-Beneficio (ΔBeneficio vs. ΔCosto y ΔExposición al Riesgo) y [[term:mcda]], donde ponderamos criterios para comparar opciones objetivamente sin olvidar que la matriz transparenta el debate, pero la decisión requiere criterio y escalamiento cuando excede autoridad o genera irreversibilidad.',
      ],
      keyBullets: [
        {
          label: 'Impacto en 8 dominios',
          detail: 'Alcance, Cronograma, Finanzas, Recursos, Riesgo, Calidad, Interesados y Procurement.',
        },
        {
          label: 'Emergency Change',
          detail: 'Comprime tiempos, pero conserva registro, autoridad, plan de rollback y post-review.',
        },
        {
          label: 'MCDA + Cost-Benefit',
          detail: 'Puntaje ponderado (ej. Opción B 4.30 vs. A 3.75) y balance ΔB, ΔC y ΔR en el ciclo de vida.',
        },
        {
          label: '6 gatillos de escalamiento',
          detail: 'Tolerancia excedida, falta de mandato, conflicto valor/compliance, externo, irreversibilidad o impacto estratégico.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Evaluando el cambio "Dashboard de IA explicable" antes del Go-live (Diapositiva 25)',
        body: 'Auditoría solicita incorporar explicabilidad de IA antes de salir a vivo (+S/ 35k, +2 semanas, nueva librería externa, alto riesgo regulatorio si se omite), pero el sponsor pide mantener la fecha. En el CCB de SaludConecta aplicamos MCDA: la Opción A (lanzar completo hoy) compromete calidad; la Opción B (dividir: lanzar core clínico con controles y liberar módulo de auditoría en Release 1.1 con feature flag) logra el mayor score ponderado y se escala al sponsor para validar el riesgo residual.',
      },
      diagrams: ['ccb-change-flow'],
      miniExercise: {
        title: 'Autoridad de decisión y tipos de cambio (Diapositivas 18–26)',
        instructions: 'Asigna cada escenario a la regla de gobernanza de cambios que corresponde.',
        choices: ['PM dentro de tolerancia', 'CCB por impacto multidominio', 'Emergency Change con post-review'],
        items: [
          {
            id: 'c12-ex1-1',
            statement: 'Intercambiar el orden de dos tareas internas del sprint sin alterar hitos, costos ni contratos.',
            answer: 'PM dentro de tolerancia',
            rationale: 'No afecta líneas base ni múltiples dominios; se resuelve con autoridad delegada dentro de tolerancias.',
          },
          {
            id: 'c12-ex1-2',
            statement: 'Agregar autenticación passkey que eleva el costo en +5 %, cambia criterios de QA e introduce nuevo riesgo de compatibilidad.',
            answer: 'CCB por impacto multidominio',
            rationale: 'Impacta presupuesto, calidad, riesgo y líneas base; exige evaluación multidominio y decisión formal del CCB.',
          },
          {
            id: 'c12-ex1-3',
            statement: 'Parchear hoy mismo una vulnerabilidad 0-day en la pasarela de pagos manteniendo registro, prueba mínima y rollback.',
            answer: 'Emergency Change con post-review',
            rationale: 'La urgencia comprime el flujo con autoridad de emergencia, sin suprimir registro ni revisión posterior.',
          },
        ],
      },
    },
    {
      id: 'u3-c12-t03',
      order: 3,
      title: 'Tema 3: Implementar y Monitorear Respuestas a Riesgos',
      badge: 'Diapositivas 28–34',
      estimatedMinutes: 7,
      sourceSlides: [28, 29, 30, 31, 32, 33, 34],
      summaryLead:
        'Un plan de riesgos guardado en una carpeta no protege a nadie: cuando salta un trigger, la respuesta debe ejecutarse, monitorearse y, si altera planes, convertirse en Change Request.',
      explanation: [
        'En [[term:pmbok]] 8, Implement Risk Responses (§2.7.2.5) asegura que las respuestas acordadas se ejecuten realmente cuando llega el momento, conectando seis eslabones: riesgo identificado → trigger observado → dueño activa la respuesta → ejecución → evaluación de impacto → actualización de planes y registros. Por ejemplo, si el riesgo de retraso del proveedor de identidad dispara su trigger a T−20 días, activar el proveedor alterno genera una Change Request que actualiza contrato, cronograma, costos y pruebas.',
        'Posteriormente, Monitor Risks (§2.7.2.6) responde seis preguntas de seguimiento: ¿cambió el riesgo?, ¿se ejecutó la respuesta?, ¿funcionó?, ¿surgieron nuevos riesgos?, ¿qué [[term:residual_risk]] permanece tras mitigar? y ¿qué riesgo secundario creó nuestra propia respuesta? Recordamos las cinco estrategias frente a amenazas (Evitar, Mitigar, Transferir, Aceptar y Escalar) y las cinco frente a oportunidades (Explotar, Mejorar, Compartir, Aceptar y Escalar).',
        'Finalmente, es vital no confundir tres mecanismos de respuesta: un Plan de Contingencia está preparado de antemano y se dispara ante un trigger definido; un [[term:fallback_plan]] es el plan B previsto por si la respuesta primaria falla o resulta insuficiente; y un [[term:workaround]] es una solución temporal improvisada ante un incidente o riesgo no previsto que, una vez aplicada, debe documentarse y pasar por control para no dejar deuda oculta.',
      ],
      keyBullets: [
        {
          label: 'Riesgo → Respuesta → Cambio',
          detail: 'Activar una respuesta que altera costos, proveedores o fechas exige emitir una Change Request.',
        },
        {
          label: 'Residual vs. Secundario',
          detail: 'Residual es lo que sobra tras responder; secundario es un riesgo nuevo creado por la propia respuesta.',
        },
        {
          label: 'Contingency vs. Fallback',
          detail: 'Contingencia se activa por el trigger; Fallback entra si la contingencia primaria no basta.',
        },
        {
          label: 'Workaround controlado',
          detail: 'Solución improvisada ante imprevistos que debe registrarse y regularizarse después.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Vulnerabilidad crítica a 3 semanas del Go-live en SaludConecta (Diapositiva 34)',
        body: 'Tres semanas antes del lanzamiento de SaludConecta aparece una vulnerabilidad crítica en la librería de autenticación. El dueño del riesgo activa la respuesta evaluando tres opciones: parchear y retestear (riesgo residual bajo), sustituir componente (riesgo secundario de incompatibilidad) o diferir el Go-live. La decisión genera actualización de riesgos, Change Request, análisis de impacto, cronograma replanificado y comunicación a clínicas.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c12-t04',
      order: 4,
      title: 'Tema 4: Validación de Alcance, Control de Calidad (QA/QC) y UAT',
      badge: 'Diapositivas 36–45',
      estimatedMinutes: 9,
      sourceSlides: [36, 37, 38, 39, 40, 41, 42, 43, 44, 45],
      summaryLead:
        'Un entregable nunca está terminado porque el equipo diga "ya compila": primero se verifica técnicamente mediante QC y luego se acepta formalmente mediante Validate Scope.',
      explanation: [
        'En [[term:pmbok]] 8 existe una frontera nítida entre dos estados del entregable: un Verified Deliverable (entregable verificado) se obtiene en Monitor and Control Scope cuando [[term:qc]] demuestra con pruebas e inspecciones que cumple especificaciones técnicas; en cambio, un Accepted Deliverable (entregable aceptado) se obtiene en Validate Scope (Fig. 2-19) cuando el cliente o [[term:sponsor]] autorizado revisa la evidencia de calidad y firma formalmente que satisface los [[term:acceptance_criteria]].',
        'Para evitar discusiones subjetivas, todo criterio de aceptación debe incluir cinco elementos: métrica, umbral, escenario, método de prueba y autoridad de aceptación ("El sistema debe ser rápido" es inválido; "95 % de solicitudes autenticadas responden ≤ 1.5 s con 2,000 usuarios concurrentes" es verificable). Asimismo, distinguimos [[term:qa]] (aseguramiento de procesos para prevenir defectos, como auditorías y [[term:dod]]) frente a [[term:qc]] (control sobre el entregable concreto mediante pruebas funcionales, rendimiento, seguridad, usabilidad, compatibilidad y calidad de datos).',
        'También es clave separar Defect Repair de Change Request: un incumplimiento de un requisito ya aprobado es un defecto (pero si repararlo mueve la fecha contractual genera además una CR), mientras que agregar passkeys es un nuevo requisito que exige CR. En software medimos esto con Defect Escape Rate, Pass Rate, Cobertura, MTTR, Change Failure Rate y Acceptance Rate, cerrando con [[term:uat]] estructurada en seis pasos trazados a requisitos (preparar criterios, preparar datos, ejecutar escenarios, registrar hallazgos, corregir y aceptar). Si un proveedor cambia su API 10 días antes del Go-live tras pasar UAT, no basta "parchar código": exige CR, pruebas de regresión, nueva evidencia y reaceptación.',
      ],
      keyBullets: [
        {
          label: 'Verified ≠ Accepted',
          detail: 'QC verifica conformidad técnica; Validate Scope obtiene aceptación formal del interesado autorizado.',
        },
        {
          label: 'Criterio verificable (5 partes)',
          detail: 'Métrica + umbral + escenario + método de prueba + autoridad de aceptación.',
        },
        {
          label: 'QA vs. QC',
          detail: 'QA audita y previene fallas en el proceso; QC inspecciona y prueba el producto resultante.',
        },
        {
          label: 'UAT gobernada',
          detail: 'No es "que el usuario pruebe al azar"; es validación trazada a criterios y firma formal.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'El módulo de citas responde en 3.2 s cuando el criterio exige ≤ 1.5 s',
        body: 'El equipo completa todas las pantallas de SaludConecta, pero las pruebas de carga muestran un percentil 95 de 3.2 segundos frente al criterio aprobado de ≤ 1.5 s. El entregable NO está verificado ni aceptado: se registra como defecto de rendimiento, se corrige la consulta a base de datos, se genera nueva evidencia de QC y recién entonces pasa a UAT con el director médico.',
      },
      diagrams: [],
      miniExercise: {
        title: 'Verificación, Aceptación, Defecto o Cambio (Diapositivas 36–45)',
        instructions: 'Evalúa cada situación de calidad y validación según PMBOK® 8.',
        choices: ['Defecto que además exige Change Request', 'Solo Verified Deliverable, aún no Accepted', 'Falta de criterio de aceptación verificable'],
        items: [
          {
            id: 'c12-ex2-1',
            statement: 'QA aprueba todas las pruebas automatizadas del módulo de pagos, pero el Product Owner y el Sponsor todavía no realizan UAT ni firman aceptación.',
            answer: 'Solo Verified Deliverable, aún no Accepted',
            rationale: 'Las pruebas técnicas producen un Verified Deliverable; la aceptación formal ocurre recién en Validate Scope.',
          },
          {
            id: 'c12-ex2-2',
            statement: 'El contrato especifica "la búsqueda de pacientes debe cargar de manera ágil y amigable" sin latencia ni concurrencia definida.',
            answer: 'Falta de criterio de aceptación verificable',
            rationale: 'Un criterio válido necesita métrica, umbral, escenario, método de prueba y autoridad de firma.',
          },
          {
            id: 'c12-ex2-3',
            statement: 'Un error grave en la firma electrónica incumple un requisito aprobado y su reparación tomará diez días que mueven el hito contractual.',
            answer: 'Defecto que además exige Change Request',
            rationale: 'Es un defecto de conformidad, pero al impactar la fecha contractual requiere Change Request y replanificación.',
          },
        ],
      },
    },
    {
      id: 'u3-c12-t05',
      order: 5,
      title: 'Tema 5: Replanificación Multidominio (Rebaseline vs. Forecast Update)',
      badge: 'Diapositivas 47–55',
      estimatedMinutes: 8,
      sourceSlides: [47, 48, 49, 50, 51, 52, 53, 54, 55],
      summaryLead:
        'Aprobar un cambio no termina el trabajo: hay que devolver coherencia al plan completo sin usar el rebaseline como truco contable para ocultar malos resultados.',
      explanation: [
        'Cuando se aprueba un cambio, debemos actualizar sistemáticamente ocho piezas interconectadas: componentes del plan, líneas base, [[term:forecast]], matriz de trazabilidad de requisitos ([[term:rtm]]), riesgos nuevos y residuales, capacidad de recursos, contratos ([[term:sow]], [[term:sla]], tarifas, [[term:claims]] o salida) y plan de comunicaciones para alinear a quienes ganan, pierden o muestran oposición.',
        'Una distinción ética y técnica fundamental de la diapositiva 48 separa [[term:rebaseline]] de Forecast Update. Rebaseline modifica la línea base oficial aprobada (alcance, cronograma o costo) y exige autorización formal; JAMÁS debe usarse para "borrar" una mala variación pasada y hacer que un [[term:cpi]] de 0.80 vuelva mágicamente a 1.0. En cambio, Forecast Update actualiza la predicción honesta de cierre ([[term:eac]] y fecha probable) con la mejor información actual sin alterar la línea base histórica.',
        'La replanificación también respeta el enfoque del proyecto: en cronograma revisamos ruta crítica y compresión ([[term:crashing]] o [[term:fast_tracking]]); en costos evaluamos si usar [[term:contingency_reserve]] o [[term:management_reserve]]; en entornos [[term:adaptive]] aplicamos Backlog Management (feedback → refinar → estimar → priorizar → comprometer → entregar) sin pasar cada historia por un CCB; y en entornos [[term:hybrid]] definimos tres anillos claros: flexible (orden de historias), controlado (fecha de lanzamiento, presupuesto, arquitectura y seguridad) y formal (regulación, línea base contractual y financiamiento).',
      ],
      keyBullets: [
        {
          label: 'Rebaseline ≠ Forecast Update',
          detail: 'Forecast actualiza el pronóstico sin borrar el pasado; Rebaseline cambia la referencia oficial con autorización.',
        },
        {
          label: 'Coherencia de 8 piezas',
          detail: 'Plan, baselines, forecast, RTM, riesgos, recursos, contratos y comunicaciones deben alinearse.',
        },
        {
          label: 'Replanificación adaptativa',
          detail: 'Se ejecuta vía Backlog Management dentro de guardrails de release sin burocracia innecesaria.',
        },
        {
          label: 'Anillos híbridos',
          detail: 'Separar qué es flexible en sprints de lo que permanece bajo control formal o regulatorio.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Replanificando un lanzamiento híbrido ante 18 puntos nuevos (Práctica 5)',
        body: 'El área clínica pide un nuevo flujo de triaje pediátrico de 18 story points en SaludConecta. Bajo nuestro modelo híbrido, los guardrails fijos (fecha regulatoria de go-live, tope presupuestal y controles de cifrado) no se tocan. El Product Owner y el PM replanifican el backlog sacando dos reportes administrativos secundarios hacia el Release 2, documentan el cambio de prioridades y actualizan la comunicación sin violar la fecha ni el presupuesto.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Nunca uses Rebaseline para maquillar un CPI rojo',
        standardView:
          'PMBOK® 8 distingue entre actualizar pronósticos y reestablecer líneas base mediante aprobación formal.',
        practicalView:
          'Cuando un proyecto lleva sobrecosto del 25 %, la tentación política es pedir "rebaseline" para que el tablero vuelva a verde. Eso destruye el aprendizaje y la trazabilidad. Solo se hace rebaseline cuando cambia legítimamente el alcance o el financiamiento aprobado, conservando el historial de desempeño previo.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c12-t06',
      order: 6,
      title: 'Tema 6: Aprendizaje Continuo: Postmortems Sin Culpa y Causa Raíz',
      badge: 'Diapositivas 57–63',
      estimatedMinutes: 7,
      sourceSlides: [57, 58, 59, 60, 61, 62, 63],
      summaryLead:
        'Esperar al cierre del proyecto para escribir lecciones aprendidas llega demasiado tarde; el aprendizaje útil ocurre en curso y transforma fallas en controles del sistema.',
      explanation: [
        'En lugar de archivar un documento al final del año, [[term:pmbok]] 8 promueve capturar conocimiento durante todo el proyecto mediante el Registro de [[term:lessons_learned]] (situación → insight → acción futura → owner), retrospectivas accionables (Start / Stop / Continue siempre con responsable y fecha) e In-Progress Postmortems tras cada incidente relevante o liberación compleja.',
        'Para analizar incidentes sin cacería de brujas aplicamos [[term:rca]] (evento → síntoma → causa contribuyente → causa sistémica → acción → verificación) y los 5 Porqués. Por ejemplo: ¿por qué cayó el servicio? Configuración incompatible → ¿por qué llegó a producción? Validación insuficiente → ¿por qué no se detectó? El despliegue canario no cubría esa ruta → ¿por qué era parcial? Criterios de riesgo incompletos → ¿por qué? La gobernanza de cambios no clasificaba ese componente como crítico.',
        'Este enfoque se apoya en el [[term:blameless_postmortem]] (diapositiva 62): sin culpa NO significa ausencia de [[term:accountability]] ni ocultar errores; significa analizar las decisiones con la información disponible en ese momento, buscar fallas sistémicas y convertir los hallazgos en controles, runbooks y automatización. El ciclo se cierra en el Learning Loop de seis pasos: Observar → Aprender → Decidir → Cambiar → Medir → Estandarizar.',
      ],
      keyBullets: [
        {
          label: 'In-Progress Postmortem',
          detail: 'Se ejecuta justo después de un incidente o release crítica sin esperar el cierre del proyecto.',
        },
        {
          label: '5 Porqués hasta la gobernanza',
          detail: 'Superar la causa técnica inmediata hasta detectar el hueco en reglas o controles del sistema.',
        },
        {
          label: 'Blameless ≠ Sin accountability',
          detail: 'Mantiene responsabilidad y hechos claros, pero reemplaza el castigo personal por mejora sistémica.',
        },
        {
          label: 'Learning Loop completo',
          detail: 'Aprender sin cambiar procesos no reduce recurrencia; cambiar sin medir no demuestra mejora.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Postmortem en curso tras un rollback lento de 40 minutos en SaludConecta',
        body: 'Durante una actualización nocturna de SaludConecta, revertir una migración tardó 40 minutos por un runbook incompleto. En el blameless postmortem del día siguiente nadie culpa al ingeniero de turno: los 5 Porqués revelan falta de ensayos de reversión. Resultado del Learning Loop: automatizan el rollback, fijan un ensayo mensual con dueño SRE y actualizan la definición de cambios críticos.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c12-t07',
      order: 7,
      title: 'Tema 7: Change Management Moderno: Progressive Delivery y Observabilidad',
      badge: 'Diapositivas 65–72, 74',
      estimatedMinutes: 8,
      sourceSlides: [65, 66, 67, 68, 69, 70, 71, 72, 74],
      summaryLead:
        'DevOps no elimina el control de cambios: sustituye el "teatro de cumplimiento" manual por automatización, radio de explosión acotado y evidencia en tiempo real.',
      explanation: [
        'Mientras PMBOK® 8 aporta la gobernanza de decisiones, la ingeniería moderna reduce el [[term:blast_radius]] mediante [[term:progressive_delivery]]: en lugar de exponer al 100 % de usuarios simultáneamente, avanzamos por oleadas (1 % → 10 % → 50 % → 100 %) verificando telemetría en cada puerta. Aquí destacan tres mecanismos: [[term:feature_flag]] (separa el despliegue técnico del lanzamiento al negocio, aunque flags olvidadas generan deuda técnica), [[term:canary_release]] (libera a 1 % de usuarios bajo guardrails de SLO y revierte automáticamente si falla) y [[term:blue_green]] (mantiene dos entornos intercambiables para cambiar tráfico y revertir en segundos).',
        'Cuando un cambio falla en producción debemos elegir entre [[term:rollback]] (volver a la última versión estable, rápido si no hubo migraciones de datos incompatibles) y Rollforward (aplicar un nuevo parche hacia adelante cuando revertir es inseguro, asumiendo la presión de cambiar en medio del incidente). La evidencia objetiva para decidir proviene de la [[term:observability]]: métricas, logs, trazas end-to-end, Service Level Objectives (SLO), alertas y KPIs de negocio.',
        'Así derrumbamos un mito clásico: DevOps no elimina el control de cambios, sino que elimina el control mal diseñado de tickets burocráticos y aprobaciones por defecto ("compliance theater"). Automatizar pruebas, peer review, policy as code, despliegues graduales y rollback automático permite mejorar las métricas [[term:dora_metrics]] (frecuencia, lead time, tasa de fallos, recuperación y retrabajo) y reservar el juicio humano del CCB para cambios de alto riesgo, irreversibles o regulatorios, cumpliendo las exigencias globales de auditabilidad.',
      ],
      keyBullets: [
        {
          label: 'Deploy ≠ Release',
          detail: 'Las Feature Flags permiten desplegar código oculto y activar la función solo cuando negocio lo decide.',
        },
        {
          label: 'Canary vs. Blue-Green',
          detail: 'Canary expone un porcentaje pequeño bajo SLO; Blue-Green alterna dos entornos completos.',
        },
        {
          label: 'Rollback vs. Rollforward',
          detail: 'Revertir requiere compatibilidad de datos; corregir hacia adelante exige máxima disciplina bajo estrés.',
        },
        {
          label: 'Policy as Code > Compliance Theater',
          detail: 'Automatizar controles repetibles libera al CCB para analizar cambios estratégicos o irreversibles.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Lanzamiento canario de teleorientación en SaludConecta',
        body: 'Al estrenar el nuevo algoritmo de prioridad de triaje en SaludConecta, el equipo despliega bajo feature flag y activa un Canary Release al 5 % de las sedes durante 2 horas monitoreando latencia, tasa de errores y tiempo de atención. Al detectar un aumento de latencia en consultas pediátricas, el guardrail revierte automáticamente al entorno estable sin afectar al 95 % restante de clínicas.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c12-t08',
      order: 8,
      title: 'Tema 8: Prácticas Integradoras y Expediente de Control PE3',
      badge: 'Diapositivas 76–84',
      estimatedMinutes: 6,
      sourceSlides: [76, 77, 78, 79, 80, 81, 82, 83, 84],
      summaryLead:
        'Cerramos la Unidad 3 integrando simulación de CCB, análisis de riesgos, validación de UAT y replanificación híbrida en la estructura oficial del entregable PE3.',
      explanation: [
        'Las cinco prácticas integradoras de cierre consolidan todo el ciclo de control: simular un [[term:ccb]] ante un pedido de MFA adaptativo (+S/ 42k, +8 días) calculando puntaje MCDA; analizar impactos en ocho dominios; responder ante un proveedor crítico que retrasa la integración +3 semanas; decidir sobre un entregable funcionalmente completo pero que incumple el criterio de latencia (3.2 s frente a ≤ 1.5 s); y replanificar un lanzamiento híbrido absorbiendo 18 puntos nuevos sin romper guardrails regulatorios.',
        'Todo ese razonamiento aterriza en el Entregable Integrador PE3 (Expediente de Control del Proyecto), estructurado en ocho secciones obligatorias: (1) Contexto del evento, (2) Change Request formal, (3) Impact Analysis en ocho dominios, (4) Decision Record con autoridad y condiciones, (5) Plan de Implementación con owner y rollback, (6) Replanificación de documentos/baselines/backlog/forecast, (7) Evidencia de Calidad y Aceptación y (8) Lecciones Aprendidas accionables.',
        'Antes de entregar PE3 aplicamos el checklist de ocho preguntas de trazabilidad: conectar evento → cambio → decisión → plan; verificar impacto, autoridad, riesgo residual, evidencia de calidad, actualización del plan, comunicación y acción concreta de aprendizaje. Un proyecto controlado no es el que nunca cambia, sino el que cambia de forma consciente, trazable y coherente con el valor.',
      ],
      keyBullets: [
        {
          label: '8 piezas de PE3',
          detail: 'Contexto, CR, Impact Analysis, Decision Record, Implementación, Replanificación, Validación y Lecciones.',
        },
        {
          label: 'Trazabilidad punta a punta',
          detail: 'Poder demostrar el hilo exacto desde el evento inicial hasta el plan actualizado y comunicado.',
        },
        {
          label: 'Cierre de Unidad 3',
          detail: 'Integra ejecución (C9), contratos (C10), monitoreo EVM (C11) y control de cambios/calidad (C12).',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Expediente PE3 completo para SaludConecta',
        body: 'El equipo compila el expediente PE3 de SaludConecta documentando la solicitud CR-021 (MFA adaptativo tras nueva directiva sanitaria), su análisis de impacto en los 8 dominios, el acta del CCB con puntaje MCDA, la actualización de SOW con el proveedor, el retest de regresión de QC, la firma de UAT del Director Médico y el ajuste al runbook de rollback.',
      },
      diagrams: [],
    },
  ],
  closingCase: {
    id: 'u3-c12-case',
    title: 'Caso Real de Cierre: Cloudflare 2025 → Programa "Code Orange: Fail Small" (2026)',
    subtitle:
      'Cómo un fallo de rollout y configuración global llevó a rediseñar el sistema completo de cambios para acotar el blast radius',
    sourceSlides: [73],
    context:
      'En noviembre de 2025, una modificación relacionada con configuración y despliegue progresivo (rollout) desencadenó un incidente global en la red de Cloudflare. Tras analizar las causas sistémicas, en 2026 la compañía ejecutó el programa de ingeniería y resiliencia "Code Orange: Fail Small" para transformar estructuralmente cómo se evalúan, prueban y propagan los cambios en producción.',
    whatWentWrong:
      'Una actualización técnica pudo propagarse con un radio de impacto demasiado amplio y sin condiciones automáticas de detención suficientemente estrictas ante configuraciones degradadas. La lección central del programa "Fail Small" confirma la tesis de la Clase 12: la mejor lección aprendida no es un documento archivado ni buscar culpables, sino modificar el propio sistema de control de cambios incorporando staged deployment por etapas, last-known-good configuration, políticas fail-safe (fail stale/open/close), mejores health checks, reducción del [[term:blast_radius]] y stop conditions automatizadas.',
    sixLenses: [
      {
        code: 'G',
        name: 'Gobernanza',
        question: '¿Qué reglas gobernaban la propagación de cambios de configuración?',
        diagnosis:
          'Faltaban compuertas automáticas (stop conditions) capaces de detener la propagación global en cuanto aparecieran señales anómalas tempranas.',
        linkedSectionId: 'u3-c12-t02',
      },
      {
        code: 'V',
        name: 'Valor',
        question: '¿Cómo afectó el incidente la disponibilidad percibida por clientes?',
        diagnosis:
          'Un cambio de infraestructura sin acotamiento degradó la disponibilidad global, mostrando que velocidad de despliegue sin resiliencia destruye valor operativo.',
        linkedSectionId: 'u3-c12-t07',
      },
      {
        code: 'C',
        name: 'Calidad',
        question: '¿Los health checks y criterios de validación filtraron la configuración fallida?',
        diagnosis:
          'El programa Fail Small tuvo que reforzar los health checks y conservar configuraciones last-known-good verificadas antes de escalar el rollout.',
        linkedSectionId: 'u3-c12-t04',
      },
      {
        code: 'R',
        name: 'Riesgo',
        question: '¿Estaba acotado el radio de explosión y listo el rollback?',
        diagnosis:
          'El blast radius permitió impacto global; Fail Small rediseñó la arquitectura mediante staged deployment para que cualquier fallo quede confinado a un grupo mínimo.',
        linkedSectionId: 'u3-c12-t03',
      },
      {
        code: 'I',
        name: 'Interesados',
        question: '¿Cómo se transformó la experiencia del incidente en transparencia y confianza?',
        diagnosis:
          'A través de transparencia técnica pública y cierre de brechas verificables en su programa de resiliencia 2026.',
        linkedSectionId: 'u3-c12-t06',
      },
      {
        code: 'C',
        name: 'Cambio',
        question: '¿Las lecciones aprendidas modificaron el sistema real de trabajo?',
        diagnosis:
          'Sí: Cloudflare aplicó el Learning Loop completo convirtiendo un incidente grave en cambios permanentes de arquitectura, despliegue y gobernanza.',
        linkedSectionId: 'u3-c12-t08',
      },
    ],
    takeaways: [
      'En PMBOK® 8 el proceso es Assess and Implement Changes (Gobernanza); Integrated Change Control es una técnica.',
      'No todo evento es Change Request: distingue riesgo, incidente, defecto, nuevo requisito y cambio formal.',
      'Evaluar un cambio exige analizar 8 dominios, usar MCDA/Costo-Beneficio y definir plan de rollback.',
      'Verified Deliverable (QC) no es Accepted Deliverable (Validate Scope / UAT).',
      'Forecast Update actualiza el pronóstico; Rebaseline altera la referencia oficial y nunca debe ocultar malas variaciones.',
      'La mejor lección aprendida modifica el sistema de cambios mediante entrega progresiva, acotamiento de blast radius y stop conditions.',
    ],
    linkedSectionIds: [
      'u3-c12-t02',
      'u3-c12-t03',
      'u3-c12-t04',
      'u3-c12-t06',
      'u3-c12-t07',
      'u3-c12-t08',
    ],
  },
  bridgeOut:
    'Con el expediente de control PE3 cerrado y los cambios gobernados con trazabilidad, damos el salto a la Unidad 4 en la Clase 13 para dominar la gestión adaptativa e híbrida aplicada a software: arquitectura de backlog, priorización por valor (WSJF), flujo Kanban, límites WIP, Ley de Little, DoD y tailoring continuo.',
  mediaCards: [
    {
      id: 'media-c12-1',
      title: 'Guía rápida: Las 5 fronteras clave de la Clase 12',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Contrastes esenciales que suelen evaluarse en exámenes y sustentaciones de PE3.',
      keyPoints: [
        'Verified Deliverable (cumple QC interno) vs. Accepted Deliverable (firma autorizada en Validate Scope).',
        'Rebaseline (cambia línea base autorizada) vs. Forecast Update (recalcula EAC/fecha sin borrar el pasado).',
        'Contingency Plan (por trigger) vs. Fallback Plan (plan B si falla el A) vs. Workaround (improvisado y luego documentado).',
      ],
    },
    {
      id: 'media-c12-2',
      title: 'Entrega progresiva en producción: de Feature Flags a Fail Small',
      durationLabel: 'Lectura 1 min · Offline',
      summary:
        'Cómo unir gobernanza PMBOK® 8 con prácticas modernas de despliegue seguro.',
      keyPoints: [
        'Deploy ≠ Release: separa la subida de código de su activación comercial mediante Feature Flags.',
        'Valida cada tramo (1 % → 10 % → 50 % → 100 %) usando observabilidad y stop conditions automáticas.',
        'Recuerda limpiar flags antiguas para no acumular deuda técnica ni combinaciones sin probar.',
      ],
    },
  ],
  excludedSlides: [
    { slide: 1, reason: 'cover', note: 'Portada de la Clase 12: Cambios, Riesgos, Validación y Replanificación.' },
    { slide: 3, reason: 'agenda', note: 'Agenda de los 8 bloques temáticos de la sesión 12.' },
    { slide: 6, reason: 'divider', note: 'Separador de sección 1: El cambio como sistema.' },
    { slide: 27, reason: 'divider', note: 'Separador de sección 2: Riesgo → respuesta → cambio.' },
    { slide: 35, reason: 'divider', note: 'Separador de sección 3: Validación de alcance y control de calidad.' },
    { slide: 46, reason: 'divider', note: 'Separador de sección 4: Replanificación después del cambio.' },
    { slide: 56, reason: 'divider', note: 'Separador de sección 5: Lecciones aprendidas y aprendizaje continuo.' },
    { slide: 64, reason: 'divider', note: 'Separador de sección 6: Change Management moderno en software.' },
    { slide: 75, reason: 'divider', note: 'Separador de sección 7: Prácticas, simulación y proyecto del curso.' },
  ],
};

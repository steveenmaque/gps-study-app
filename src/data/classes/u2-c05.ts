import type { ClassContent } from '@/types/curriculum';

export const classU2C05: ClassContent = {
  id: 'u2-c05',
  week: 5,
  unitId: 'U2',
  title: 'Clase 5 · Dominio de Alcance: Requisitos, Estructura (EDT/WBS) y Validación',
  subtitle:
    'Planificación del alcance, elicitación y requisitos no funcionales, Scope Statement, WBS/VBS/Product Backlog, RTM, criterios de aceptación, DoD y control del alcance hacia PE2.',
  sourcePdf: 'clase05.pdf',
  totalSlides: 68,
  learningOutcomes: [
    'Distinguir con precisión el alcance del proyecto (Project Scope) del alcance del producto (Product Scope) y su vínculo inseparable con calidad y valor.',
    'Elicitar y analizar requisitos funcionales y no funcionales (NFRs), evitando palabras ambiguas y aplicando GenAI bajo supervisión humana y trazabilidad en RTM.',
    'Redactar un Scope Statement con fronteras explícitas (inclusiones, exclusiones y diagrama de contexto).',
    'Estructurar el trabajo mediante EDT/WBS, VBS/EDV o Product Backlog (con User Stories INVEST), y combinarlos en arquitecturas híbridas.',
    'Diferenciar criterios de aceptación (Given–When–Then), Definition of Done (DoD), verificación y validación formal, evitando scope creep y gold plating.',
  ],
  bridgeIn:
    'En la Clase 4 cerramos la Unidad 1 (PE1) con la arquitectura de gobernanza, el [[term:business_case]], el [[term:project_charter]] y el registro de interesados. Ahora arrancamos la Unidad 2 (Planificación Integrada hacia PE2) entrando al Dominio de Alcance: cómo traducir la necesidad autorizada en requisitos verificables, límites claros, una estructura de entrega ([[term:wbs]], [[term:vbs]] o [[term:product_backlog]]) y evidencia objetiva de aceptación.',
  sections: [
    {
      id: 'u2-c05-t00',
      order: 0,
      title: 'Inicio: Los 6 Procesos del Alcance, Project vs. Product Scope y Tendencia 2026',
      badge: 'Diapositivas 3–10',
      estimatedMinutes: 6,
      sourceSlides: [3, 4, 5, 6, 7, 8, 9, 10],
      summaryLead:
        'El alcance no es una lista de tareas ni una fábrica de funcionalidades: es el puente que materializa la necesidad del negocio en entregables con calidad integrada y valor real.',
      explanation: [
        'El Dominio de Desempeño del Alcance en [[term:pmbok]] 8 organiza seis procesos integrados: (1) Planificar el alcance, (2) Elicitar y analizar requisitos, (3) Definir el alcance, (4) Desarrollar la estructura, (5) Monitorear y controlar, y (6) Validar el alcance. Estos procesos alimentan directamente el segundo entregable integrador del curso (PE2: Plan Integrado del Proyecto).',
        'A lo largo del dominio seguimos la cadena Necesidad (¿qué problema?) → Requisitos (¿qué necesitamos?) → Alcance (¿qué incluye?) → Entregables (¿qué aceptamos?) → Valor (¿valió la pena?). Para no equivocar la gestión, es indispensable separar dos conceptos: el Alcance del Proyecto (Project Scope: todo el trabajo necesario para producir los entregables y completar el proyecto, como migrar datos, configurar ambientes, capacitar usuarios, probar y desplegar) frente al Alcance del Producto (Product Scope: características, funciones y atributos del software en sí, como autenticación MFA, pagos en línea o 99.9 % de disponibilidad).',
        '[[term:pmbok]] 8 integra alcance, calidad y valor en una sola conversación: incluir solo el trabajo necesario evita desperdicio, mientras que incorporar la calidad desde los requisitos evita retrabajo. En la tendencia 2026, los equipos maduros abandonan el patrón "feature factory" (medir éxito por entregar 25 pantallas) y adoptan alcance orientado a resultados (reducir abandono de 12 % a <4 %). Como advierte DORA 2025, la inteligencia artificial acelera el desarrollo, pero también amplifica fallas: con requisitos débiles, la IA solo nos lleva más rápido hacia el error.',
      ],
      keyBullets: [
        {
          label: 'Project Scope',
          detail: 'El trabajo requerido para entregar: migración de datos, pruebas, capacitación, ambientes y despliegue.',
        },
        {
          label: 'Product Scope',
          detail: 'Las funciones y atributos del software: flujos, MFA, disponibilidad 99.9 % y latencia ≤2 s.',
        },
        {
          label: 'Alcance + Calidad + Valor',
          detail: 'La calidad no se añade al final: está incrustada dentro del alcance desde los requisitos.',
        },
        {
          label: 'Anti-patrón Feature Factory',
          detail: 'Priorizar por cantidad de features sin medir outcome desperdicia esfuerzo; con IA el riesgo se amplifica.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Separando Project Scope y Product Scope en SaludConecta',
        body: 'En SaludConecta, el Product Scope incluye la videoconsulta encriptada, reserva de citas en menos de 3 pasos, receta electrónica y latencia p95 ≤2 s. El Project Scope abarca además limpiar y migrar 5 años de historias clínicas, configurar entornos de staging y producción, capacitar a 60 médicos y enfermeras, ejecutar pruebas de carga y gestionar la salida controlada a vivo.',
      },
      diagrams: [],
      miniExercise: {
        title: 'Project Scope vs. Product Scope (Diapositiva 8)',
        instructions: 'Clasifica cada elemento de SaludConecta según pertenezca al alcance del producto o al alcance del proyecto.',
        choices: ['Product Scope', 'Project Scope'],
        items: [
          {
            id: 'c5-sc-1',
            statement: 'Capacitar a 45 recepcionistas y ejecutar la migración de pacientes históricos desde el sistema antiguo.',
            answer: 'Project Scope',
            rationale: 'Es trabajo necesario para completar el proyecto y habilitar el cambio operativo, no una función del software.',
          },
          {
            id: 'c5-sc-2',
            statement: 'Autenticación multifactor obligatoria para médicos y disponibilidad del 99.9 % en horario de consultas.',
            answer: 'Product Scope',
            rationale: 'Describe características, funciones y atributos de calidad propios del producto de software.',
          },
          {
            id: 'c5-sc-3',
            statement: 'Ejecutar pruebas integrales de rendimiento y gestionar el plan de corte hacia producción.',
            answer: 'Project Scope',
            rationale: 'Son actividades y entregables de gestión/aseguramiento necesarios para entregar el producto.',
          },
        ],
      },
    },
    {
      id: 'u2-c05-t01',
      order: 1,
      title: 'Tema 1: Planificar la Gestión del Alcance, Requisitos y Frontera Inicial',
      badge: 'Diapositivas 12–16',
      estimatedMinutes: 5,
      sourceSlides: [12, 13, 14, 15, 16],
      summaryLead:
        'Antes de salir a pedir requisitos a los usuarios, el equipo acuerda las reglas del juego: cómo se documenta, estructura, traza, valida y controla el alcance.',
      explanation: [
        'El proceso Plan Scope Management no produce todavía la lista de funcionalidades, sino el contrato operativo que gobierna cómo el equipo tratará el alcance durante todo el proyecto. Define seis preguntas: cómo se documentará, qué estructura se usará ([[term:wbs]], [[term:product_backlog]] o ambos), quién acepta y con qué evidencia, cómo se procesarán los cambios, cómo se trazará todo y qué decisiones requieren al [[term:sponsor]], [[term:product_owner]] o comité.',
        'En la práctica se apoya en dos planes complementarios: el Scope Management Plan (enfoque predictivo/adaptativo/híbrido, artefactos, autoridad, reglas de descomposición, método de aceptación y umbrales de control) y el Requirements Management Plan (codificación única de requisitos, atributos y prioridades, fuentes/propietarios, reglas de trazabilidad, versionado y repositorio).',
        'Desde esta etapa también se delinea la Frontera de Alcance (Scope Boundary), donde cada elemento "fuera del alcance" debe quedar escrito de forma explícita. En el ejercicio de aula de un asistente GenAI para mesa de ayuda, por ejemplo, delimitar qué consulta sí atiende el bot, qué integraciones quedan fuera y qué supuestos condicionan la frontera evita discusiones tardías.',
      ],
      keyBullets: [
        {
          label: 'Scope Management Plan',
          detail: 'Contrato operativo: enfoque, artefactos, autoridad, descomposición, aceptación y umbrales de cambio.',
        },
        {
          label: 'Requirements Plan',
          detail: 'Reglas de codificación, prioridad, versionado, repositorio y trazabilidad de requisitos.',
        },
        {
          label: 'Frontera explícita',
          detail: 'Documentar tanto lo que entra como lo que queda fuera del alcance protege contra expectativas ocultas.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Reglas operativas del Scope Management Plan de SaludConecta',
        body: 'Para SaludConecta se acuerda enfoque híbrido: los hitos regulatorios se estructuran con WBS y los flujos de usuario en Product Backlog. Ningún requisito entra al backlog sin propietario de negocio ni criterio de verificación. Toda solicitud que supere 20 horas de desarrollo o afecte privacidad clínica requiere aprobación formal del Product Owner y del PM.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Planificar el alcance es acordar reglas, no llenar prosa',
        standardView:
          'PMBOK® 8 ubica Plan Scope Management como guía previa para definir, estructurar, validar y controlar.',
        practicalView:
          'Un Scope Management Plan útil cabe en una o dos páginas concretas: quién prioriza, quién firma la aceptación y con qué umbral escala un cambio. Si nadie sabe qué hacer cuando un médico pide "un reporte más", tu plan de alcance está incompleto.',
      },
      diagrams: [],
    },
    {
      id: 'u2-c05-t02',
      order: 2,
      title: 'Tema 2: Ingeniería de Requisitos, NFRs, GenAI, Priorización y Trazabilidad (RTM)',
      badge: 'Diapositivas 18–37',
      estimatedMinutes: 12,
      sourceSlides: [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37],
      summaryLead:
        'Un requisito que no puede interpretarse sin ambigüedad, trazarse a un objetivo ni verificarse con evidencia objetiva se convierte en deuda técnica y conflicto contractual.',
      explanation: [
        'En Ingeniería de Requisitos, un requisito es una condición o capacidad necesaria para satisfacer una necesidad y permitir verificar su cumplimiento: conecta Necesidad ("matricularme sin ir al campus") → Requisito ("matrícula remota autenticada") → Criterio ("95 % de transacciones ≤2 s") → Evidencia (reporte de prueba de carga). Se organizan en seis tipos: Negocio, Interesados, Funcionales (qué hace el sistema), No Funcionales ([[term:nfr]]: cómo se comporta), Transición (qué requiere migrar) y Calidad (evidencia de cumplimiento).',
        'En software 2026, los NFRs ("-ilities": Security, Privacy, Resilience con RTO/RPO, [[term:observability]], AI safety con guardrails y human oversight, y Accessibility WCAG) son parte inseparable del alcance, pues los sistemas modernos rara vez fallan por falta de una pantalla, sino por ser inseguros, lentos o inoperables. Para descubrirlos, nunca uses una sola técnica: triangula entrevistas enfocadas en decisiones y errores inaceptables, talleres [[term:jad]] para resolver conflictos en vivo, observación directa del trabajo real (detectando reprocesos y workarounds que contradicen el manual), analítica de producto (abandono, latencia p95, tickets), encuestas y prototipos visuales.',
        'Respecto al uso de IA Generativa en requisitos (Cheng et al., 2026 sobre 238 estudios: 30 % en análisis, 22.1 % en elicitación, pero apenas 1.3 % en integración productiva), la GenAI ayuda a generar borradores, preguntas y detectar ambigüedades, pero sufre alucinaciones, baja reproducibilidad y contexto incompleto. El flujo seguro exige mantener a la IA como copiloto, nunca como autoridad: Contexto curado → Prompt → Borrador IA → Revisión humana → Trazabilidad → Aprobación.',
        'Todo requisito analizado debe cumplir seis atributos (Claridad, Valor, Factibilidad, Consistencia, Prioridad y Verificabilidad) evitando antipatrones como "rápido", "intuitivo", "seguro" o "en tiempo real" si carecen de métrica, percentil y carga. Para priorizar sin caer en "todo es Must", combinamos [[term:moscow]] (Must, Should, Could, Won’t now), Valor vs. Esfuerzo, Valor vs. Riesgo y Cost of Delay. Finalmente, la [[term:rtm]] conecta Objetivo → Requisito → Diseño → Entregable → Prueba → Aceptación para detectar requisitos huérfanos, features sin propósito o pruebas faltantes.',
      ],
      keyBullets: [
        {
          label: 'Triangulación de elicitación',
          detail: 'Combina lo que el usuario dice (entrevistas/JAD) + lo que hace (observación/prototipos) + lo que muestran los datos (analítica).',
        },
        {
          label: 'Antipatrones de ambigüedad',
          detail: 'Sustituye "rápido o seguro" por métricas bajo carga: ej. "p95 ≤2 s con 3,000 concurrentes" o "MFA + 100 % eventos auditados".',
        },
        {
          label: 'GenAI como copiloto',
          detail: 'Toda salida de IA en requisitos debe pasar por revisión humana y enlazarse a un stakeholder u objetivo verificable.',
        },
        {
          label: 'RTM / MTR',
          detail: 'Pregunta de control permanente: ¿existe algún requisito sin prueba o alguna funcionalidad sin objetivo de negocio?',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Requisitos cuantificados, MoSCoW y RTM en SaludConecta',
        body: 'Al analizar analítica de soporte, el equipo descubre que 34 % de llamadas ocurren por olvido de clave y caídas en hora pico. En sesión JAD se prioriza con MoSCoW: Must (autenticación OTP/MFA, reserva de cita, enlace encriptado de videoconsulta), Should (recordatorio WhatsApp 24 h antes), Could (resumen automático de síntomas con IA bajo revisión médica) y Won’t now (facturación con aseguradoras internacionales). Un NFR clave en la RTM queda así: REQ-PERF-02 → Objetivo "bajar abandono de reserva" → Entregable "API agenda" → Prueba "carga JMeter 1,500 usuarios p95 ≤1.8 s".',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Cuando todo es "Must", nada está priorizado',
        standardView:
          'Los métodos de priorización y la Matriz de Trazabilidad ordenan el alcance según valor y aseguran cobertura de pruebas.',
        practicalView:
          'Si un Sponsor o Product Owner marca el 90 % del backlog como "Must have", usa la fórmula Prioridad = valor + urgencia + riesgo + dependencia + costo de no hacer, o exhibe la RTM para mostrar qué objetivo real respalda cada ítem. La priorización debe poder defenderse con evidencia, no por jerarquía.',
      },
      diagrams: [],
      miniExercise: {
        title: 'Detecta requisitos ambiguos y NFRs (Diapositivas 20, 31–32)',
        instructions: 'Evalúa si cada requisito está correctamente especificado para entrar a desarrollo y pruebas.',
        choices: ['Ambiguo (Antipatrón)', 'Verificable y bien definido'],
        items: [
          {
            id: 'c5-req-1',
            statement: '"El buscador de médicos de SaludConecta debe ser rápido e intuitivo para cualquier paciente."',
            answer: 'Ambiguo (Antipatrón)',
            rationale: 'Usa adjetivos subjetivos sin percentil, carga concurrente, umbral en segundos ni criterio de usabilidad.',
          },
          {
            id: 'c5-req-2',
            statement: '"Con 2,000 usuarios concurrentes, el 95 % de búsquedas por especialidad responderá en ≤1.5 segundos en prueba de carga."',
            answer: 'Verificable y bien definido',
            rationale: 'Especifica escenario de carga, métrica, percentil, umbral exacto y método objetivo de verificación.',
          },
          {
            id: 'c5-req-3',
            statement: '"La aplicación móvil garantizará autenticación multifactor y cifrado TLS 1.3 validado mediante auditoría OWASP antes del piloto."',
            answer: 'Verificable y bien definido',
            rationale: 'Concreta un NFR de seguridad con controles técnicos y evidencia clara de cumplimiento.',
          },
        ],
      },
    },
    {
      id: 'u2-c05-t03',
      order: 3,
      title: 'Tema 3: Definir el Alcance (Scope Statement, Exclusiones y Diagrama de Contexto)',
      badge: 'Diapositivas 39–43',
      estimatedMinutes: 5,
      sourceSlides: [39, 40, 41, 42, 43],
      summaryLead:
        'Definir el alcance convierte los requisitos priorizados en un acuerdo explícito de entregables, fronteras, interfaces y responsabilidades que previene conflictos futuros.',
      explanation: [
        'El proceso Define Scope consolida los requisitos priorizados en un [[term:scope_statement]] (Enunciado del Alcance del Proyecto). Una plantilla compacta y eficaz reúne ocho puntos: propósito del alcance, descripción del producto y sus capacidades, entregables principales, inclusiones y exclusiones, supuestos y restricciones relevantes, criterios de aceptación de alto nivel, interfaces/dependencias y límites de responsabilidad.',
        'La sección de Inclusions / Exclusions cumple un rol protector decisivo: al escribir explícitamente qué NO incluye el proyecto (por ejemplo, reemplazo total del ERP, rediseño de red del campus, hardware personal o soporte indefinido), se bloquean falsas expectativas de áreas que suelen asumir que "todo viene incluido".',
        'Para visualizar la frontera del sistema con claridad inmediata, se recomienda incluir un Diagrama de Contexto que ubique la plataforma en el centro y grafique todos sus actores y sistemas externos (usuarios, ERP, pasarela de pagos, identidad/IAM), detallando las entradas, salidas y responsabilidades de interfaz en cada frontera.',
      ],
      keyBullets: [
        {
          label: 'Scope Statement',
          detail: 'Acuerdo base suficientemente claro para descomponer trabajo y evaluar solicitudes de cambio.',
        },
        {
          label: 'Exclusiones explícitas',
          detail: 'Un alcance vago solo posterga conflictos; declarar lo que no incluye evita malentendidos costosos.',
        },
        {
          label: 'Diagrama de Contexto',
          detail: 'Hace visibles todas las integraciones, entradas, salidas y dueños de cada interfaz externa.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Scope Statement y Diagrama de Contexto de SaludConecta',
        body: 'En el Scope Statement de SaludConecta se incluye: portal web/móvil de citas, integración con pasarela de pagos, validación RENIEC/IAM, migración de pacientes activos y soporte de estabilización por 30 días. Se excluye explícitamente: rediseño del módulo contable de la clínica, compra de cámaras web para consultorios y soporte indefinido posterior a los 30 días. Su Diagrama de Contexto muestra los flujos exactos entre Paciente, Médico, HIS Clínico, Pasarela de Pagos e IdP.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Un alcance vago no da agilidad, solo posterga peleas',
        standardView:
          'Define Scope produce el Project Scope Statement con entregables, criterios de aceptación y exclusiones.',
        practicalView:
          'Incluso en equipos ágiles, no confundas adaptabilidad con ambigüedad de fronteras. Si no dibujas el Diagrama de Contexto ni listas qué sistemas externos NO vas a tocar, descubrirás integraciones sorpresa a mitad de proyecto cuando ya no quede presupuesto.',
      },
      diagrams: [],
    },
    {
      id: 'u2-c05-t04',
      order: 4,
      title: 'Tema 4: Estructura del Alcance (EDT/WBS, VBS/EDV y Product Backlog Híbrido)',
      badge: 'Diapositivas 45–52, 56–58',
      estimatedMinutes: 10,
      sourceSlides: [45, 46, 47, 48, 49, 50, 51, 52, 56, 57, 58],
      summaryLead:
        'PMBOK® 8 admite estructurar el alcance mediante EDT/WBS, VBS/EDV o Product Backlog según el nivel de estabilidad, e integrarlos en capas híbridas de gobernanza y entrega.',
      explanation: [
        'La [[term:wbs]] (Estructura de Desglose del Trabajo o EDT) es una descomposición jerárquica orientada a entregables que cubre el 100 % del trabajo del alcance. Sus paquetes representan unidades gestionables y estimables identificadas con código para facilitar trazabilidad y control, acompañadas por el WBS Dictionary (código, descripción, entregables, criterios, propietario y supuestos). Una regla fundamental es que EDT ≠ cronograma: primero defines QUÉ se entrega y luego en cronograma defines CUÁNDO y en qué orden.',
        'Como innovación clave, [[term:pmbok]] 8 promueve la [[term:vbs]] (Value Breakdown Structure o EDV), que lee el proyecto desde "valor → entregable → trabajo": descompone qué porcentaje del valor esperado protege cada entregable (por ejemplo, validación de prerrequisitos 30 %, pagos resilientes 25 %, MFA 20 %, recomendación con IA 10 %) para cuestionar funcionalidades vistosas que aportan poco frente a capacidades críticas.',
        'En contextos adaptativos, el alcance se organiza en un [[term:product_backlog]]: una lista ordenada por valor y riesgo que no solo contiene Features, sino también Bugs, Deuda Técnica, Research (spikes), Seguridad y UX. Prácticamente suele organizarse en Épicas → Features → [[term:user_story]] → Tasks, redactando las historias bajo el formato "Como [usuario], quiero [capacidad], para [beneficio]" y validando su calidad con los criterios [[term:invest]] (Independent, Negotiable, Valuable, Estimable, Small, Testable).',
        '¿Cuándo usar WBS y cuándo Backlog? La EDT/WBS encaja mejor en entornos estables, predictivos o contractuales con línea base formal; el Product Backlog destaca en productos evolutivos que requieren reordenamiento continuo por feedback. En software real, la arquitectura híbrida de dos capas combina lo mejor de ambos mundos: Capa 1 de Gobernanza (EDT/WBS de alto nivel, hitos contractuales, presupuesto por entregable y compuertas) conectada por trazabilidad hacia la Capa 2 de Delivery (Backlog priorizado, iteraciones, feedback y [[term:dod]]).',
      ],
      keyBullets: [
        {
          label: 'Regla del 100 % en WBS',
          detail: 'La EDT incluye todo el trabajo dentro del alcance y nada fuera de él, orientada a entregables, nunca a fechas.',
        },
        {
          label: 'VBS / EDV',
          detail: 'Mide cuánto valor esperado aporta cada entregable para evitar priorizar "features bonitas" de bajo impacto.',
        },
        {
          label: 'Backlog e INVEST',
          detail: 'Lista dinámica (features, bugs, tech debt, seguridad) con historias independientes, negociables, valiosas, estimables, pequeñas y verificables.',
        },
        {
          label: 'Puente Híbrido',
          detail: 'EDT/WBS arriba para gobernar contratos, hitos y presupuesto; Backlog abajo para iterar y adaptarse con feedback.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Arquitectura Híbrida WBS + VBS + Backlog en SaludConecta',
        body: 'En SaludConecta, la Capa 1 (WBS) controla los grandes paquetes contractuales: 1.1 Gestión, 1.2 Plataforma Core, 1.3 Integración HIS/Pagos, 1.4 Seguridad/HIPAA, 1.5 Capacitación y Transición. Según la VBS, reserva de citas (40 %) e integración de historia clínica (30 %) concentran el 70 % del valor, mientras el chatbot IA solo 10 %. En Capa 2 (Backlog), el entregable 1.2 se descompone en épicas e historias INVEST priorizadas por valor y riesgo.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Una lista desordenada de deseos no es un Product Backlog',
        standardView:
          'PMBOK® 8 reconoce WBS, VBS y Product Backlog como estructuras válidas según el enfoque de desarrollo.',
        practicalView:
          'Dos errores arruinan esta fase: crear una WBS que en realidad es una lista cronológica de verbos ("Enero: programar"), o llamar "Backlog" a una pila desordenada de 200 pedidos sin prioridad, riesgo ni criterios de calidad. Si tienes contrato fijo e incertidumbre en interfaz, usa el modelo híbrido de dos capas.',
      },
      diagrams: ['scope-wbs-backlog'],
      miniExercise: {
        title: 'Elige la estructura adecuada (Diapositivas 45, 48, 50, 57–58)',
        instructions: 'Identifica qué estructura del alcance describe mejor cada situación práctica.',
        choices: ['EDT / WBS', 'VBS / EDV', 'Product Backlog', 'Modelo Híbrido (WBS + Backlog)'],
        items: [
          {
            id: 'c5-st-1',
            statement: 'Necesitas descomponer cuánto porcentaje del beneficio total aporta cada módulo para frenar una funcionalidad vistosa de bajo retorno.',
            answer: 'VBS / EDV',
            rationale: 'La Value Breakdown Structure descompone el proyecto desde el valor esperado hacia los entregables.',
          },
          {
            id: 'c5-st-2',
            statement: 'Un contrato de salud tiene hitos y presupuesto fijos ante gerencia, pero las pantallas de triaje requieren aprendizaje iterativo con médicos.',
            answer: 'Modelo Híbrido (WBS + Backlog)',
            rationale: 'Combina WBS de alto nivel para gobernanza contractual con un Product Backlog ágil para el delivery iterativo.',
          },
          {
            id: 'c5-st-3',
            statement: 'Debes demostrar al auditor que la estructura cubre el 100 % de los entregables acordados con código y diccionario antes de contratar.',
            answer: 'EDT / WBS',
            rationale: 'La WBS garantiza cobertura del 100 % orientada a entregables con códigos y diccionario formal.',
          },
        ],
      },
    },
    {
      id: 'u2-c05-t05',
      order: 5,
      title: 'Tema 5: Criterios de Aceptación, DoD, Validación y Control del Alcance (PE2)',
      badge: 'Diapositivas 53–55, 60–63, 65–68',
      estimatedMinutes: 10,
      sourceSlides: [53, 54, 55, 60, 61, 62, 63, 65, 66, 67, 68],
      summaryLead:
        'El alcance termina en evidencia, no en código compilado: distinguir DoD, Acceptance Criteria, Verification y Validation protege el valor contra Scope Creep y Gold Plating.',
      explanation: [
        'Los [[term:acceptance_criteria]] son condiciones específicas, observables, medibles y acordadas antes del desarrollo que un ítem concreto debe cumplir para ser aceptado (por ejemplo, "p95 ≤2 s" o "bloquear matrícula con deuda"). Cuando hay riesgo de ambigüedad, conviene escribirlos con la estructura Given–When–Then (Dado / Cuando / Entonces) para alinear negocio, QA y desarrollo. No deben confundirse con la [[term:dod]] (Definition of Done): el DoD es el estándar transversal de calidad del equipo para cualquier incremento (code review, pruebas automáticas, seguridad estática, documentación y despliegue en ambiente objetivo), mientras los criterios de aceptación verifican las reglas particulares de cada historia o entregable.',
        'En el cierre del flujo de alcance se distinguen dos verbos críticos: [[term:verification]] ("¿construimos el entregable correctamente?", mediante revisión técnica, pruebas e inspección interna → entregable verificado) frente a [[term:validation]] ("¿el entregable satisface la necesidad del negocio y puede aceptarse?", mediante demo/[[term:uat]], cliente o [[term:sponsor]] y firma formal en el proceso Validate Scope → entregable aceptado). La calidad queda así incrustada en la cadena Requisito → Criterio → Prueba → Evidencia → Aceptación.',
        'Durante la ejecución debemos evitar dos patologías opuestas al cambio controlado: el [[term:scope_creep]] (expansión no controlada del alcance sin evaluar impacto ni aprobar cambio) y el [[term:gold_plating]] (agregar extras no solicitados "por mejorar" que consumen esfuerzo e introducen riesgo). Toda idea valiosa nueva debe evaluarse y aprobarse formalmente (Approved Change) midiendo su impacto en valor, costo, plazo, riesgo y criterios de aceptación.',
        'La clase culmina integrando los cinco artefactos de Semana 5 hacia PE2 (Scope Management Plan, Catálogo de Requisitos priorizado, RTM, Estructura EDT/WBS o Backlog justificada y Criterios de Aceptación con método de validación) junto con cinco máximas clave: requisito sin evidencia es deuda; EDT ≠ cronograma; backlog ≠ lista desordenada; criterio de aceptación ≠ DoD; y valor, alcance y calidad se gobiernan juntos.',
      ],
      keyBullets: [
        {
          label: 'Acceptance Criteria vs. DoD',
          detail: 'Acceptance Criteria = reglas específicas del entregable o historia. DoD = estándar común de ingeniería para todo incremento.',
        },
        {
          label: 'Verification vs. Validation',
          detail: 'Verification = cumplimiento técnico interno ("built it right"). Validation = aceptación formal del cliente/sponsor ("built the right thing").',
        },
        {
          label: 'Scope Creep vs. Gold Plating',
          detail: 'Scope Creep = cambios sin control externos/internos. Gold Plating = extras no pedidos por iniciativa del equipo.',
        },
        {
          label: '5 máximas de cierre',
          detail: 'El alcance no se "escribe": se descubre, decide, estructura, prueba y acepta con evidencia trazable.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'DoD, Given–When–Then y Control de Cambios en SaludConecta',
        body: 'En SaludConecta, el DoD exige cobertura de pruebas ≥80 %, análisis estático sin alertas críticas y revisión de pares en cada historia. A su vez, el criterio de aceptación en Given–When–Then para cancelar citas dice: "Dado un paciente con cita confirmada a menos de 2 horas, Cuando solicita cancelación, Entonces el sistema registra la cancelación con alerta de política y libera el cupo en ≤5 segundos". Si un desarrollador agrega por su cuenta un filtro animado de avatares sin aprobación, comete Gold Plating; si el jefe médico pide añadir telemonitoreo cardíaco por chat sin cambio aprobado ni ajuste de plazo, ocurre Scope Creep.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: "Lo construimos" jamás equivale a "fue aceptado"',
        standardView:
          'Validate Scope formaliza la aceptación de los entregables completados mediante inspección y revisión con el cliente o sponsor.',
        practicalView:
          'Nunca des por cerrado un sprint o paquete porque el desarrollador diga "ya está en pruebas" o "funciona en mi máquina". Exige primero Verification (QA/DoD) y luego Validation (UAT con evidencia y firma de quien asume el valor). Asimismo, recuerda que un cambio aprobado no es un error: lo peligroso es meter cambios por la puerta trasera sin evaluar impacto.',
      },
      diagrams: [],
      miniExercise: {
        title: 'Diagnóstico de Validación y Control de Alcance (Diapositivas 55, 61, 65)',
        instructions: 'Identifica el concepto exacto que corresponde a cada situación en SaludConecta.',
        choices: ['Definition of Done', 'Verification', 'Validation', 'Scope Creep', 'Gold Plating'],
        items: [
          {
            id: 'c5-val-1',
            statement: 'Un ingeniero decide por iniciativa propia añadir reconocimiento facial experimental que nadie pidió ni aprobó en el backlog.',
            answer: 'Gold Plating',
            rationale: 'Agregar funciones extra no solicitadas "para impresionar" consume tiempo e introduce riesgo sin respaldo de valor.',
          },
          {
            id: 'c5-val-2',
            statement: 'La Directora Médica y pacientes piloto ejecutan la UAT con casos reales y firman formalmente la aceptación del módulo de citas.',
            answer: 'Validation',
            rationale: 'Validate Scope confirma con el cliente o sponsor que el entregable satisface la necesidad y queda formalmente aceptado.',
          },
          {
            id: 'c5-val-3',
            statement: 'El equipo exige que toda historia pase code review, pruebas unitarias automatizadas y escaneo de seguridad antes de cerrarse.',
            answer: 'Definition of Done',
            rationale: 'Es el estándar transversal compartido por el equipo para cualquier incremento, distinto a los criterios particulares de un ítem.',
          },
        ],
      },
    },
  ],
  closingCase: {
    id: 'u2-c05-case',
    title: 'Caso Real de Cierre: Sonos (2024–2026) — Cuando "entregar" no es cumplir el alcance',
    subtitle: 'Cómo el rediseño big-bang de la app móvil omitió funciones base, rompió requisitos no funcionales y obligó a reconstruir la confianza hasta 2026',
    sourceSlides: [2, 64],
    context:
      'En 2024, Sonos lanzó un rediseño integral de su aplicación móvil buscando modernizar su arquitectura y experiencia. Sin embargo, el lanzamiento tipo "big bang" eliminó funcionalidades esenciales que los usuarios ya daban por sentadas (como gestión básica de alarmas, colas y accesibilidad estable), presentó severos fallos de fiabilidad y latencia, y desencadenó una crisis prolongada de reputación y reconstrucción técnica que en marzo de 2026 su propio CEO resumió como haber cambiado "demasiado, demasiado rápido".',
    whatWentWrong:
      'El caso Sonos ilustra la desconexión entre "publicar una nueva versión en la tienda" y cumplir el alcance real orientado a valor y calidad. Capacidades críticas que debían clasificarse como "Must" (paridad funcional mínima) fueron omitidas o tratadas como prescindibles; los [[term:nfr]] de confiabilidad, rendimiento y accesibilidad no actuaron como criterios bloqueantes; faltó una estrategia de [[term:validation]] gradual y un gate de salida con evidencia objetiva antes del [[term:golive]].',
    sixLenses: [
      {
        code: 'A',
        name: 'Alcance y Priorización (MoSCoW)',
        question: '¿Qué era Must y se trató como prescindible?',
        diagnosis:
          'Se lanzaron nuevas vistas omitiendo funciones base existentes de los usuarios, rompiendo la promesa mínima de valor del producto.',
        linkedSectionId: 'u2-c05-t02',
      },
      {
        code: 'N',
        name: 'Requisitos No Funcionales (-ilities)',
        question: '¿Qué NFRs de fiabilidad y latencia fallaron?',
        diagnosis:
          'La confiabilidad, respuesta en red local y accesibilidad quedaron por debajo de lo aceptable; la falla fue operativa y de calidad, no falta de código.',
        linkedSectionId: 'u2-c05-t02',
      },
      {
        code: 'E',
        name: 'Estructura y Trazabilidad (RTM)',
        question: '¿Se trazó paridad funcional hasta pruebas?',
        diagnosis:
          'Sin una RTM vinculando necesidades críticas de clientes actuales con pruebas de regresión y aceptación, las omisiones pasaron a producción.',
        linkedSectionId: 'u2-c05-t04',
      },
      {
        code: 'C',
        name: 'Calidad y Criterios de Aceptación',
        question: '¿Existían criterios objetivos antes de liberar?',
        diagnosis:
          'La calidad no estuvo incrustada en los criterios de aceptación ni en un DoD bloqueante para escenarios críticos de uso diario.',
        linkedSectionId: 'u2-c05-t05',
      },
      {
        code: 'V',
        name: 'Validación y Gate de Release',
        question: '¿Qué debió bloquear el go-live big bang?',
        diagnosis:
          'Un piloto controlado o gate de UAT real con usuarios frecuentes habría detenido la salida masiva al evidenciar regresión funcional.',
        linkedSectionId: 'u2-c05-t05',
      },
      {
        code: 'G',
        name: 'Gobernanza y Frontera de Cambio',
        question: '¿Quién podía frenar un cambio demasiado rápido?',
        diagnosis:
          'La presión de calendario superó la gobernanza del alcance, demostrando que lanzar una fecha sin evidencia de aceptación destruye valor.',
        linkedSectionId: 'u2-c05-t01',
      },
    ],
    takeaways: [
      'Entregar software nuevo que omite capacidades base esenciales incumple el alcance real y destruye valor.',
      'Los NFRs (confiabilidad, latencia, seguridad, accesibilidad) son parte obligatoria del alcance, no adornos opcionales.',
      'Requisito sin criterio medible ni prueba trazada en RTM equivale a deuda oculta de proyecto.',
      'El DoD asegura la ingeniería interna, pero los Acceptance Criteria y Validate Scope aseguran la aceptación real del usuario.',
      'Cambiar demasiado y demasiado rápido sin gates de validación convierte una actualización en una crisis multianual.',
    ],
    linkedSectionIds: ['u2-c05-t01', 'u2-c05-t02', 'u2-c05-t04', 'u2-c05-t05'],
  },
  bridgeOut:
    'Con el alcance delimitado, priorizado y estructurado en WBS/Backlog, en la Clase 6 pasaremos al tiempo y las personas: transformaremos esos entregables en actividades, dependencias PDM, ruta crítica (CPM), nivelación de recursos, matrices RACI y plan de comunicaciones para completar PE2.',
  mediaCards: [
    {
      id: 'media-c5-1',
      title: 'Guía rápida: 4 pares conceptuales que siempre caen en el Parcial',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Contraste directo de las cuatro parejas que más confunden al definir y controlar el alcance.',
      keyPoints: [
        'Project Scope (trabajo para entregar: migrar, capacitar, probar) vs. Product Scope (funciones y atributos del software).',
        'Acceptance Criteria (reglas verificables de un ítem concreto) vs. DoD (estándar transversal del equipo para todo incremento).',
        'Verification (construimos bien según especificación técnica) vs. Validation (el cliente/sponsor acepta que resuelve la necesidad).',
        'Scope Creep (expansión no controlada del alcance) vs. Gold Plating (extras no solicitados añadidos por el propio equipo).',
      ],
    },
    {
      id: 'media-c5-2',
      title: 'Plantilla exprés: De requisito ambiguo a Given–When–Then trazado',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Cómo eliminar palabras prohibidas ("rápido", "intuitivo", "seguro") antes de empezar a programar.',
      keyPoints: [
        'Paso 1: Cambia el adjetivo por métrica + contexto de carga + percentil + umbral (ej. p95 ≤2 s con 2,000 usuarios).',
        'Paso 2: Si hay reglas de negocio sensibles, redáctalas en formato Given–When–Then.',
        'Paso 3: Enlaza en la RTM el Objetivo → Requisito → Entregable → Caso de Prueba → Firmante de Aceptación.',
      ],
    },
  ],
  excludedSlides: [
    {
      slide: 1,
      reason: 'cover',
      note: 'Portada de la Clase 5 (con error tipográfico impreso "CLASE 12" en la lámina; corresponde oficialmente a Semana 5 del sílabo): Dominio de Alcance.',
    },
    {
      slide: 11,
      reason: 'divider',
      note: 'Separador visual de sección 1: Planificar la gestión del alcance.',
    },
    {
      slide: 17,
      reason: 'divider',
      note: 'Separador visual de sección 2: Elicitar y analizar requisitos.',
    },
    {
      slide: 38,
      reason: 'divider',
      note: 'Separador visual de sección 3: Definir el alcance.',
    },
    {
      slide: 44,
      reason: 'divider',
      note: 'Separador visual de sección 4: Desarrollar la estructura del alcance.',
    },
    {
      slide: 59,
      reason: 'divider',
      note: 'Separador visual de sección 5: Aceptación, calidad y validación.',
    },
  ],
};

import type { ClassContent } from '@/types/curriculum';

export const classU1C01: ClassContent = {
  id: 'u1-c01',
  week: 1,
  unitId: 'U1',
  title: 'Clase 1 · Introducción y Evolución PMBOK® 6 → 7 → 8',
  subtitle:
    'Qué es un proyecto, cómo se distingue de producto/programa/portafolio/operación, la cadena de valor y el sistema de entrega de valor en PMBOK® 8.',
  sourcePdf: 'clase01.pdf',
  totalSlides: 51,
  learningOutcomes: [
    'Distinguir con precisión proyecto, producto, programa, portafolio y operación.',
    'Explicar la cadena causal Output → Outcome → Benefit → Value (incluyendo disbeneficios).',
    'Representar un sistema para la entrega de valor con circuito cerrado de feedback.',
    'Comparar PMBOK® 6, 7 y 8 sin simplificaciones erróneas (The Standard + The Guide).',
    'Aplicar los conceptos y las 6 lentes de diagnóstico a un caso real de software/TI.',
  ],
  bridgeIn: null,
  sections: [
    {
      id: 'u1-c01-t00',
      order: 0,
      title: 'Inicio: Mapa del Curso, Mitos Iniciales y Ruta de Clase',
      badge: 'Diapositivas 4–8',
      estimatedMinutes: 4,
      sourceSlides: [4, 5, 6, 7, 8],
      summaryLead:
        'Antes de entrar en definiciones, ubicamos cómo se evalúa el curso en 16 semanas y derribamos 6 mitos comunes sobre qué hace que un proyecto de software tenga éxito.',
      explanation: [
        'El curso dura 16 semanas divididas en 4 unidades y combina teoría aplicada con un proyecto integrador continuo (PE1 → PE2 → PE3 → PE4, 40 % de la nota), un Examen Parcial en la semana 8 (EP, 30 %) y un Examen Final en la semana 16 (EF, 30 %). La Unidad 1 instala los fundamentos: valor, principios, gobernanza y enfoque.',
        'La Clase 1 inicia con un diagnóstico de 6 preguntas rápidas para romper ideas equivocadas: terminar a tiempo y dentro del presupuesto NO basta para considerar exitoso un proyecto si no entrega valor real; proyecto y producto NO son sinónimos; un programa NO es solo un proyecto más grande; las operaciones SÍ integran el sistema de entrega de valor; [[term:pmbok]] NO es una receta rígida paso a paso; y el valor puede ser perfectamente no financiero (seguridad, cumplimiento legal o calidad de atención).',
        'Durante la sesión recorremos seis paradas conectadas: el caso disparador (que analizaremos en profundidad al final), los conceptos base de proyecto, la evolución [[term:pmbok]] 6 → 7 → 8, la estructura dual de la guía, la cadena de valor y el sistema de entrega de valor. Como evidencia semanal, los equipos bosquejan su primer Mapa de Valor.',
      ],
      keyBullets: [
        {
          label: 'Mito 1 — Solo tiempo y costo',
          detail: 'Un proyecto puntual y en presupuesto puede fracasar si nadie usa el sistema o no resuelve el problema.',
        },
        {
          label: 'Mito 2 — Proyecto = Producto',
          detail: 'El producto vive años; el proyecto es temporal y sirve para crearlo, mejorarlo o retirarlo.',
        },
        {
          label: 'Mito 3 — Programa = Proyecto grande',
          detail: 'Un programa agrupa proyectos relacionados para lograr beneficios sinérgicos imposibles por separado.',
        },
        {
          label: 'Mito 4 — Operaciones aparte',
          detail: 'Sin operaciones (soporte, monitoreo, operación diaria), el entregable no sostiene valor en el tiempo.',
        },
        {
          label: 'Mito 5 — PMBOK como receta fija',
          detail: 'Es un marco adaptable; ejecutar procesos sin criterio genera burocracia sin valor.',
        },
        {
          label: 'Mito 6 — Valor solo en dinero',
          detail: 'Reducir errores médicos, cumplir leyes o mejorar la experiencia ciudadana también es valor.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'SaludConecta a lo largo del ciclo PE1–PE4',
        body: 'Imagina nuestra plataforma recurrente de telemedicina SaludConecta. En PE1 definiremos su acta, valor esperado e interesados (médicos, pacientes, clínicas); en PE2 su alcance, cronograma y presupuesto; en PE3 su tablero de control y calidad; y en PE4 validaremos si realmente redujo tiempos de espera en consulta.',
      },
      diagrams: [],
      miniExercise: {
        title: 'Autodiagnóstico rápido (Diapositiva 4)',
        instructions: 'Elige si cada afirmación de diagnóstico inicial es Verdadera o Falsa según PMBOK® 8.',
        choices: ['Verdadero', 'Falso'],
        items: [
          {
            id: 'diag-1',
            statement: '¿Un proyecto exitoso es únicamente el que termina a tiempo y dentro del presupuesto?',
            answer: 'Falso',
            rationale: 'PMBOK® 8 evalúa dos dimensiones: eficacia en la gestión (tiempo/costo/alcance) y logro del valor previsto.',
          },
          {
            id: 'diag-2',
            statement: '¿Las operaciones forman parte del sistema para la entrega de valor?',
            answer: 'Verdadero',
            rationale: 'Las operaciones reciben el entregable, lo operan en el día a día y sostienen o amplifican el beneficio.',
          },
          {
            id: 'diag-3',
            statement: '¿El valor de un proyecto puede ser no financiero?',
            answer: 'Verdadero',
            rationale: 'Incluye impacto social, seguridad, sostenibilidad, cumplimiento normativo o satisfacción del usuario.',
          },
        ],
      },
    },
    {
      id: 'u1-c01-t01',
      order: 1,
      title: 'Tema 1: Proyecto, Operaciones, Producto, Programa y Portafolio',
      badge: 'Diapositivas 10–16',
      estimatedMinutes: 7,
      sourceSlides: [10, 11, 12, 13, 14, 15, 16],
      summaryLead:
        'Para dirigir software sin confundir roles ni responsabilidades, primero distinguimos cinco piezas organizacionales que conviven pero cumplen funciones distintas.',
      explanation: [
        'Según [[term:pmbok]] 8, un proyecto es una iniciativa temporal en un contexto único emprendida para crear valor. Tiene tres pilares inseparables: Temporal (posee inicio y fin definidos para el trabajo del proyecto o de una fase, aunque el software creado dure años), Contexto único (sus metas, tecnología, interesados, riesgos y restricciones nunca son idénticos a otro) y Crear valor (su propósito no termina al entregar el código, sino en el cambio y beneficio que habilita). Ejemplos típicos en tecnología son implementar un [[term:erp]], migrar a la nube, desplegar [[term:sase]] o desarrollar una aplicación móvil.',
        'Proyecto frente a Operaciones: el proyecto es temporal, busca un objetivo específico y produce cambio; las operaciones son ciclos continuos y repetitivos que sostienen el negocio, optimizan la eficiencia y operan el producto ya entregado. Ambas áreas se intersectan en las transiciones (al pasar un sistema a producción) y cuando las operaciones solicitan mejoras.',
        'Proyecto frente a Producto: un producto es un artefacto o plataforma que puede existir durante años y atravesar múltiples proyectos a lo largo de su vida: primero un proyecto crea su [[term:mvp]], luego pasa a operación, más tarde un segundo proyecto lo mejora o migra, vuelve a operación y finalmente otro proyecto lo retira. El proyecto termina; el producto continúa.',
        'Programa y Portafolio: un programa coordina varios proyectos relacionados (por ejemplo, ERP + analítica + ciberseguridad) porque juntos producen un beneficio adicional que no se obtendría gestionándolos aislados. Por encima está el portafolio, que traduce la estrategia organizacional seleccionando programas, proyectos [[term:standalone]] y operaciones para priorizar, balancear, asignar recursos, acelerar o incluso cancelar iniciativas que dejaron de aportar valor estratégico.',
      ],
      keyBullets: [
        {
          label: 'Proyecto (T-U-V)',
          detail: 'Temporal + Contexto Único + Creación de Valor. Produce un cambio acotado.',
        },
        {
          label: 'Operaciones',
          detail: 'Trabajo continuo y repetitivo que sostiene el servicio y opera el producto diario.',
        },
        {
          label: 'Producto',
          detail: 'Vive años a través de ciclos: Idea → Proyecto A (MVP) → Operación → Proyecto B (Mejora) → Retiro.',
        },
        {
          label: 'Programa',
          detail: 'Conjunto coordinado de proyectos relacionados para capturar beneficios sinérgicos.',
        },
        {
          label: 'Portafolio',
          detail: 'Gobernanza estratégica: prioriza, asigna presupuesto, balancea riesgo y cancela iniciativas.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Los 5 conceptos aplicados en SaludConecta',
        body: 'El grupo clínico tiene un Portafolio de Transformación Asistencial. Dentro ejecuta el Programa "Salud Digital 2026", que coordina tres Proyectos: (1) lanzar el MVP de videoconsultas de SaludConecta en 6 meses, (2) integrar facturación electrónica y (3) desplegar acceso seguro SASE. Una vez lanzado, SaludConecta es un Producto vivo mantenido por Operaciones (mesa de ayuda clínica 24/7 y monitoreo de servidores).',
      },
      professorMindset: {
        title: 'Criterio del Profesor: No confundas tamaño con estructura',
        standardView:
          'El estándar define jerarquías limpias de portafolio, programa, proyecto y operaciones.',
        practicalView:
          'En software real, llamar "programa" a un proyecto grande solo añade capas de reunión innecesarias. Crea un programa únicamente si existen dependencias reales entre proyectos cuyos beneficios requieren coordinación conjunta; si no, mantenlo como proyecto autónomo.',
      },
      diagrams: ['hierarchy'],
      miniExercise: {
        title: 'Mini-ejercicio de clasificación (Diapositiva 16)',
        instructions: 'Identifica a qué concepto corresponde cada escenario universitario de la diapositiva 16.',
        choices: ['Proyecto', 'Operación', 'Programa', 'Portafolio', 'Producto'],
        items: [
          {
            id: 'slide16-a',
            statement: 'A) Implementar un nuevo sistema de información de matrícula en 8 meses.',
            answer: 'Proyecto',
            rationale: 'Tiene plazo acotado (8 meses), objetivo único y genera un cambio puntual.',
          },
          {
            id: 'slide16-b',
            statement: 'B) Operar la mesa de ayuda tecnológica todos los días.',
            answer: 'Operación',
            rationale: 'Actividad continua y repetitiva que sostiene el servicio diario.',
          },
          {
            id: 'slide16-c',
            statement: 'C) Transformación digital coordinando ERP + analítica + ciberseguridad.',
            answer: 'Programa',
            rationale: 'Agrupa proyectos relacionados para obtener beneficios integrados.',
          },
          {
            id: 'slide16-d',
            statement: 'D) Conjunto de iniciativas TI priorizadas y balanceadas por rectorado.',
            answer: 'Portafolio',
            rationale: 'Decisiones estratégicas de inversión, prioridad y asignación de recursos.',
          },
          {
            id: 'slide16-e',
            statement: 'E) Plataforma académica que evoluciona año a año mediante mejoras.',
            answer: 'Producto',
            rationale: 'Permanece en el tiempo atravesando varios proyectos de creación y mejora.',
          },
        ],
      },
    },
    {
      id: 'u1-c01-t02',
      order: 2,
      title: 'Tema 2: Cadena de Valor (Output → Value) y Éxito Bidimensional',
      badge: 'Diapositivas 18–23',
      estimatedMinutes: 7,
      sourceSlides: [18, 19, 20, 21, 22, 23],
      summaryLead:
        'Entregar el software terminado no equivale a tener éxito. PMBOK® 8 distingue qué construyes, qué cambia en la realidad y cuánto valor neto percibe cada actor.',
      explanation: [
        'La cadena causal tiene cuatro eslabones que no deben confundirse: [[term:output]] es lo que el proyecto produce (por ejemplo, un sistema ERP configurado e instalado); [[term:outcome]] es el cambio observable que ocurre cuando las personas lo usan (procesos administrativos integrados sin hojas sueltas); [[term:benefit]] es la ganancia positiva y medible (menos reprocesos y menor tiempo de atención); y [[term:value]] es el beneficio neto percibido al restar los costos y efectos negativos.',
        'Todo cambio puede generar tanto beneficios como [[term:disbenefit]] (por ejemplo, dependencia de un proveedor externo, sobrecarga inicial del usuario o deuda técnica acumulada). El Valor Neto resulta de equilibrar ganancias frente a disbeneficios. Además, el valor es relativo según quién lo observa: el usuario final valora facilidad y ahorro de tiempo; el [[term:sponsor]] observa el [[term:roi]] y objetivos estratégicos; el área de TI prioriza mantenibilidad y seguridad; la organización busca eficiencia y resiliencia; y la sociedad evalúa impacto y sostenibilidad.',
        'Por eso [[term:pmbok]] 8 evalúa el éxito del proyecto en dos dimensiones simultáneas: (1) Resultados (¿logró los outcomes, beneficios y valor percibido previstos?) y (2) Proceso de Gestión (¿el trabajo se gestionó eficazmente en alcance, tiempo, costo, calidad, riesgo, gobernanza y aprendizaje?). Un proyecto puede ser sumamente eficiente cumpliendo cronograma y presupuesto y aun así fracasar en valor si nadie adopta lo entregado.',
        'En este marco, dirigir proyectos no es "gestionar documentos", sino gestionar decisiones para mover a la organización desde un Estado Actual (problema, necesidad u oportunidad) mediante actividades, decisiones y entregables hacia un Estado Futuro (outcome, beneficio y valor), apoyándose en cuatro acciones clave: Alinear, Organizar, Anticipar y Aprender.',
      ],
      keyBullets: [
        {
          label: 'Output ≠ Outcome',
          detail: 'Output es la app publicada; Outcome es que los pacientes reserven sin llamadas presenciales.',
        },
        {
          label: 'Disbeneficio',
          detail: 'Efecto colateral negativo (ej. curva de aprendizaje o dependencia de proveedor) que reduce el valor neto.',
        },
        {
          label: 'Éxito bidimensional',
          detail: 'Dimensión 1: Valor y resultados logrados. Dimensión 2: Eficacia del proceso de gestión.',
        },
        {
          label: '4 acciones de dirección',
          detail: 'Alinear (estrategia/valor), Organizar (trabajo/decisiones), Anticipar (riesgo/cambio), Aprender (métricas/feedback).',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Cadena completa y disbeneficios en SaludConecta',
        body: 'Output: módulo de receta electrónica desplegado en la clínica. Outcome: los médicos emiten recetas digitales en consulta sin papel. Benefit: reducción del 40 % en errores de lectura de farmacia. Disbenefit: durante las primeras 3 semanas los médicos mayores tardan 2 minutos extra por consulta y aumenta la dependencia del proveedor de firma digital. Value: una vez superada la curva de adopción, el balance neto para paciente (cero colas) y sponsor (ahorro operativo) es positivo.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Gestionar decisiones, no llenar formatos',
        standardView:
          'Los entregables y métricas de desempeño permiten verificar cumplimiento técnico del proyecto.',
        practicalView:
          'Si tu equipo presume que entregó el 100 % de los módulos a tiempo pero las áreas usuarias siguen usando Excel paralelo, el proyecto NO fue exitoso. El rol del gestor es proteger el outcome real y detectar disbeneficios tempranos antes de que destruyan el valor.',
      },
      diagrams: ['value-chain'],
    },
    {
      id: 'u1-c01-t03',
      order: 3,
      title: 'Tema 3: Evolución PMBOK® 6 → 7 → 8, Estructura y Tailoring',
      badge: 'Diapositivas 25–42',
      estimatedMinutes: 10,
      sourceSlides: [25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42],
      summaryLead:
        'Comparamos las tres ediciones recientes del estándar para entender por qué PMBOK® 8 recupera estructura operativa sin perder la mentalidad de valor y adaptación.',
      explanation: [
        'La disciplina evolucionó en tres saltos claros: [[term:pmbok]] 6 ([[term:pmi]], 2017) era proceso-céntrico con 5 [[term:process_groups]] (Inicio, Planificación, Ejecución, Monitoreo y Control, Cierre), 10 áreas de conocimiento y 49 procesos detallados con entradas, herramientas y salidas; su fortaleza era la estructura explícita, pero su riesgo era aplicarlo como receta rígida. [[term:pmbok]] 7 (2021) dio un giro principio-céntrico hacia resultados: introdujo 12 principios, 8 dominios de desempeño, [[term:tailoring]] y modelos/métodos/artefactos, fortaleciendo la mentalidad adaptable pero dejando a muchos practicantes sin guía operativa concreta.',
        '[[term:pmbok]] 8 (2025) nace de una revisión basada en evidencia (~48,000 datos de investigación, más de 12,000 comentarios públicos, 18 meses de trabajo con 10 países y 5 continentes) para integrar mentalidad de valor con operatividad práctica. Introduce cuatro cambios estructurales: (1) términos actualizados con foco explícito en valor ("cumplir o exceder el valor previsto" en lugar de solo cumplir requisitos); (2) principios depurados de 12 a 6 más accionables (Visión holística, Enfoque en valor, Calidad incorporada, Liderazgo responsable, Sostenibilidad y Cultura empoderada); (3) los 5 grupos históricos reimaginados como 5 [[term:focus_areas]] no necesariamente secuenciales ([[term:initiating]], [[term:planning]], [[term:executing]], [[term:monitoring_controlling]], [[term:closing]]); y (4) 7 [[term:performance_domains]] actualizados que agrupan 40 procesos no prescriptivos.',
        'Los 40 procesos no prescriptivos de la 8.ª edición se distribuyen exactamente en 7 dominios: Gobernanza (9), Alcance (6), Cronograma (3), Finanzas (4), Interesados (7), Recursos (5) y Riesgo (6) — sumando 9 + 6 + 3 + 4 + 7 + 5 + 6 = 40. Además, la pregunta del practicante cambia: en la edición 6 preguntabas "¿qué proceso corresponde?"; en la 7 "¿qué principio y dominio guían?"; en la 8 integras "¿qué principio + área de enfoque + dominio + proceso convienen a este contexto?".',
        'El libro se divide en dos piezas con funciones distintas: [[term:standard]] (marco rector: Introducción, Sistema para la Entrega de Valor, 6 Principios y Ciclos de Vida/Focus Areas; la Clase 1 cubre sus secciones 1 y 2) y [[term:guide]] (aplicación práctica: 7 Dominios de Desempeño con sus 40 procesos, Tailoring, [[term:inputs_outputs]] y [[term:tools_techniques]]). Finalmente, el [[term:tailoring]] sigue cuatro pasos continuos: (1) seleccionar enfoque inicial, (2) adaptar a la organización, (3) adaptar al proyecto y (4) mejora continua.',
      ],
      keyBullets: [
        {
          label: 'PMBOK® 6 (2017)',
          detail: '5 grupos de procesos · 10 áreas de conocimiento · 49 procesos detallados (proceso-céntrico).',
        },
        {
          label: 'PMBOK® 7 (2021)',
          detail: '12 principios · 8 dominios de desempeño · Tailoring fuerte (principio-céntrico).',
        },
        {
          label: 'PMBOK® 8 (2025)',
          detail: '6 principios · 5 Focus Areas · 7 dominios · 40 procesos no prescriptivos (integrado y adaptable).',
        },
        {
          label: 'Conteo exacto (40 procesos)',
          detail: 'Gobernanza (9) + Alcance (6) + Cronograma (3) + Finanzas (4) + Interesados (7) + Recursos (5) + Riesgo (6).',
        },
        {
          label: 'Standard vs. Guide',
          detail: 'Standard = marco rector (valor, principios, ciclos). Guide = dominios, 40 procesos, tailoring y técnicas.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Tailoring de los 40 procesos en SaludConecta',
        body: 'Para lanzar el módulo de triaje con IA de SaludConecta en una startup de 8 personas, no ejecutas los 40 procesos como en una obra pública. Aplicas Tailoring: seleccionas un enfoque híbrido (plan de hitos regulatorios + sprints quincenales), adaptas gobernanza con un comité ágil semanal y usas solo los procesos críticos de Riesgo, Alcance y Calidad clínica.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: PMBOK® 8 se adapta al proyecto, nunca al revés',
        standardView:
          'PMBOK® 8 lista 40 procesos no prescriptivos distribuidos en 7 dominios y 5 áreas de enfoque.',
        practicalView:
          'Que existan 40 procesos no significa que debas producir 40 documentos. Si ya existe un contrato comercial claro con el cliente, no inventes burocracia duplicada; selecciona únicamente lo necesario para gobernar decisiones y proteger el valor.',
      },
      diagrams: ['pmbok-evolution'],
    },
    {
      id: 'u1-c01-t04',
      order: 4,
      title: 'Tema 4: Sistema para la Entrega de Valor, Entorno y Mapa de Valor',
      badge: 'Diapositivas 44–47, 49–51',
      estimatedMinutes: 7,
      sourceSlides: [44, 45, 46, 47, 49, 50, 51],
      summaryLead:
        'Un proyecto nunca vive en el vacío: opera dentro de un sistema que conecta la estrategia con portafolios, programas, productos y operaciones mediante feedback continuo.',
      explanation: [
        'La arquitectura del Sistema para la Entrega de Valor parte de la Visión, Misión, Estrategia y Objetivos de la organización. Desde ahí fluye hacia la Gestión de Portafolio, que articula Programas, Proyectos, Productos y Operaciones para transformar capacidades en entregables → outcomes → beneficios → valor.',
        'Este sistema no es una tubería lineal de un solo sentido, sino un circuito cerrado de valor y [[term:feedback]]: Estrategia → Iniciativas → Entregables → Outcomes → Beneficios → Valor, regresando con feedback, información y ajustes hacia la estrategia y las iniciativas. Sin feedback real desde usuarios y operaciones, el equipo puede seguir ejecutando trabajo perfecto técnicamente que ya dejó de generar valor.',
        'Además, todo proyecto interactúa constantemente con dos entornos: el Entorno Interno (cultura y estructura, gobernanza y liderazgo, infraestructura y tecnología, políticas y procesos, repositorios de conocimiento) y el Entorno Externo (economía y mercado, leyes y regulaciones, tecnología emergente, entorno competitivo y factores sociales y ambientales).',
        'En la diapositiva 47 se ilustra con el proyecto universitario: Estrategia (mejorar experiencia académica) → Portafolio (transformación digital universitaria) → Programa (modernización de servicios) → Proyecto (nuevo sistema de matrícula) → Producto (plataforma académica) → Operación (soporte, monitoreo y mejora) para producir valor estudiantil. Con ese mismo molde arranca el Proyecto Integrador del curso (PE1: acta, valor, gobernanza e interesados) construyendo un Mapa de Valor sujeto a 3 reglas: (1) describir una cadena causal, no una lista de entregables; (2) definir beneficios observables o medibles; y (3) expresar el valor desde la perspectiva de un interesado concreto.',
      ],
      keyBullets: [
        {
          label: 'Circuito con Feedback',
          detail: 'Sin retorno de información desde outcomes y operaciones, el proyecto trabaja a ciegas.',
        },
        {
          label: 'Entorno Interno (5)',
          detail: 'Cultura/estructura, gobernanza/liderazgo, infraestructura/TI, políticas/procesos, repositorios.',
        },
        {
          label: 'Entorno Externo (5)',
          detail: 'Economía/mercado, leyes/regulaciones, tecnología emergente, competencia, factores sociales/ambientales.',
        },
        {
          label: '3 reglas del Mapa de Valor',
          detail: 'Cadena causal real + beneficio observable/medible + perspectiva explícita de interesado.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Primer Mapa de Valor de SaludConecta (3 reglas cumplidas)',
        body: 'Oportunidad: colas de 45 min para reprogramar citas. Proyecto: módulo de autogestión móvil SaludConecta. Entregable (Output): flujo web/móvil conectado a la agenda médica. Outcome: 65 % de pacientes reprograman desde su celular sin llamar. Beneficio medible: caída de llamadas atendidas en un 50 % y espera reducida a 10 min. Valor (perspectiva del paciente): atención oportuna sin perder horas laborales.',
      },
      diagrams: ['value-system'],
    },
  ],
  closingCase: {
    id: 'u1-c01-case',
    title: 'Caso Real de Cierre: Birmingham City Council y el ERP Oracle',
    subtitle: 'Cómo una falla de gobierno, datos, calidad y cambio convirtió un software en una crisis institucional (2023–2025)',
    sourceSlides: [2, 3, 48],
    context:
      'El Ayuntamiento de Birmingham (Birmingham City Council, Reino Unido) emprendió la implementación de un [[term:erp]] Oracle para modernizar procesos institucionales críticos: finanzas, recursos humanos, nómina y control presupuestario. En 2023 la entidad reconoció fallas severas de alto perfil y en 2025 se emitió un [[term:public_interest_report]] específico sobre la implementación del sistema.',
    whatWentWrong:
      'La promesa era modernizar procesos clave, pero el [[term:golive]] expuso fallas simultáneas de gobierno, calidad, migración de datos, pruebas insuficientes y gestión del cambio organizacional. Aunque había tecnología contratada, el sistema completo para entregar valor no estaba preparado: el riesgo dejó de ser meramente "técnico" y escaló a una crisis financiera y operativa de toda la institución. Como demuestra la Clase 1, la pregunta correcta no es solo "¿funcionó el código?", sino "¿estaba preparado todo el sistema de gobernanza, personas y procesos para entregar valor?".',
    sixLenses: [
      {
        code: 'G',
        name: 'Gobernanza',
        question: '¿Quién decide? ¿Quién responde?',
        diagnosis:
          'Sin derechos de decisión claros ni escalamiento oportuno antes de autorizar la salida a vivo, nadie frenó un despliegue inmaduro.',
        linkedSectionId: 'u1-c01-t03',
      },
      {
        code: 'V',
        name: 'Valor',
        question: '¿Qué beneficio justificaba el proyecto?',
        diagnosis:
          'Se persiguió instalar el ERP (output) perdiendo de vista el control financiero confiable (outcome/benefit); los disbeneficios superaron la ganancia esperada.',
        linkedSectionId: 'u1-c01-t02',
      },
      {
        code: 'C',
        name: 'Calidad',
        question: '¿Qué debía funcionar antes del Go-live?',
        diagnosis:
          'La calidad de datos y pruebas integrales de nómina y finanzas no se aseguraron antes de pasar el sistema a operaciones diarias.',
        linkedSectionId: 'u1-c01-t01',
      },
      {
        code: 'R',
        name: 'Riesgo',
        question: '¿Qué podía salir mal y con qué impacto?',
        diagnosis:
          'Señales críticas de riesgo técnico y operativo no se escalaron ni mitigaron a tiempo, convirtiendo la incertidumbre en crisis pública.',
        linkedSectionId: 'u1-c01-t04',
      },
      {
        code: 'I',
        name: 'Interesados',
        question: '¿Usuarios y Sponsor estaban alineados?',
        diagnosis:
          'La brecha entre patrocinadores ejecutivos, equipo implementador y usuarios finales municipales impidió validar la realidad en terreno.',
        linkedSectionId: 'u1-c01-t02',
      },
      {
        code: 'C',
        name: 'Cambio',
        question: '¿La organización estaba preparada?',
        diagnosis:
          'El entorno interno (procesos, políticas y capacitación de personal) no estaba listo para absorber la transición hacia la operación continua.',
        linkedSectionId: 'u1-c01-t04',
      },
    ],
    takeaways: [
      'Proyecto = iniciativa temporal + contexto único + creación de valor.',
      'Proyecto, producto, programa, portafolio y operaciones cumplen funciones distintas.',
      'Output no equivale a outcome, benefit o value.',
      'El valor depende de los interesados y puede incluir disbeneficios.',
      'El sistema de entrega de valor conecta estrategia con ejecución mediante feedback.',
      'PMBOK® 8 integra principios, focus areas, dominios y procesos sin volverlos una receta rígida.',
    ],
    linkedSectionIds: ['u1-c01-t01', 'u1-c01-t02', 'u1-c01-t03', 'u1-c01-t04'],
  },
  bridgeOut:
    'En la Clase 2 profundizaremos en los 6 principios accionables de PMBOK® 8, el análisis detallado del entorno interno/externo, la gobernanza de roles y la ética profesional en proyectos de software.',
  mediaCards: [
    {
      id: 'media-c1-1',
      title: 'Síntesis visual: Output vs. Outcome en productos de software',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Resumen accionable para distinguir cuándo un equipo solo "despacha código" frente a cuándo transforma un proceso real.',
      keyPoints: [
        'Pregúntate siempre después de desplegar: "¿qué cambió en el comportamiento del usuario esta semana?"',
        'Si el indicador solo mide pantallas o tickets cerrados, estás midiendo Output, no Outcome.',
        'Registra al menos un disbeneficio probable (fricción, retrabajo temporal o costo de soporte) en tu Mapa de Valor.',
      ],
    },
    {
      id: 'media-c1-2',
      title: 'Guía rápida de estudio: Las 4 cifras clave de PMBOK® 8 (6·5·7·40)',
      durationLabel: 'Lectura 1 min · Offline',
      summary:
        'Regla mnemotécnica del curso para recordar la arquitectura completa de la 8.ª edición en exámenes.',
      keyPoints: [
        '6 Principios de mentalidad y comportamiento (reducidos y consolidados desde los 12 de PMBOK® 7).',
        '5 Focus Areas prácticas y no rígidamente secuenciales (Initiating, Planning, Executing, M&C, Closing).',
        '7 Performance Domains que organizan 40 procesos no prescriptivos bajo Tailoring continuo.',
      ],
    },
  ],
  excludedSlides: [
    {
      slide: 1,
      reason: 'cover',
      note: 'Portada de la Clase 1: título del curso, docente y resumen numérico PMBOK 6/7/8.',
    },
    {
      slide: 9,
      reason: 'divider',
      note: 'Separador visual de sección 1: Introducción a la gestión de proyectos.',
    },
    {
      slide: 17,
      reason: 'divider',
      note: 'Separador visual de sección 2: Resultados, beneficios y valor.',
    },
    {
      slide: 24,
      reason: 'divider',
      note: 'Separador visual de sección 3: Evolución de la dirección de proyectos.',
    },
    {
      slide: 43,
      reason: 'divider',
      note: 'Separador visual de sección 4: Sistema para la entrega de valor.',
    },
  ],
};

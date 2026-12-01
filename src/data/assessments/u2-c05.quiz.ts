import type { ClassQuiz } from '@/types/curriculum';

export const quizU2C05: ClassQuiz = {
  classId: 'u2-c05',
  passingPercent: 80,
  sessionSize: 10,
  families: [
    {
      familyId: 'u2-c05-f01',
      topicLabel: 'Project Scope vs. Product Scope y Feature Factory',
      remediationSectionId: 'u2-c05-t00',
      sourceSlides: [7, 8, 9, 10],
      variants: [
        {
          variantId: 'u2-c05-f01-v1',
          prompt:
            'En la plataforma SaludConecta, el equipo debe limpiar y migrar cinco años de historias clínicas y capacitar a los médicos antes de lanzar. ¿A qué concepto pertenece ese trabajo?',
          options: [
            { id: 'a', text: 'Al alcance del proyecto necesario para completar la entrega.' },
            { id: 'b', text: 'Al alcance del producto como atributo funcional del software.' },
            { id: 'c', text: 'Al registro de deuda técnica pendiente tras cerrar el contrato.' },
            { id: 'd', text: 'Al estudio financiero inicial previo al acta constitutiva.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Migrar datos, configurar ambientes, probar y capacitar forman parte del Project Scope (trabajo para producir y entregar el resultado).',
          feedbackIncorrect:
            'Distingue ambos conceptos: las funciones y atributos del software son Product Scope; el trabajo de migración y capacitación es Project Scope.',
        },
        {
          variantId: 'u2-c05-f01-v2',
          prompt:
            'Un equipo presume haber entregado treinta funcionalidades en tres meses, pero el abandono de usuarios sigue igual y la IA generó más código defectuoso. ¿Qué patrón de la Clase 5 evidencia este fallo?',
          options: [
            { id: 'a', text: 'Gobernanza híbrida con trazabilidad completa hasta objetivos.' },
            { id: 'b', text: 'Patrón feature factory con requisitos débiles amplificados por IA.' },
            { id: 'c', text: 'Desglose orientado al valor mediante validación formal temprana.' },
            { id: 'd', text: 'Priorización rigurosa basada en costo de retraso y riesgo real.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Medir cantidad de features en vez de outcomes produce desperdicio, y DORA 2025 advierte que la IA amplifica requisitos débiles.',
          feedbackIncorrect:
            'Revisa la diapositiva 10: el patrón antiguo mide features entregadas; el enfoque actual mide outcomes y protege calidad.',
        },
      ],
    },
    {
      familyId: 'u2-c05-f02',
      topicLabel: 'Plan Scope Management y Frontera de Alcance',
      remediationSectionId: 'u2-c05-t01',
      sourceSlides: [12, 13, 14, 15],
      variants: [
        {
          variantId: 'u2-c05-f02-v1',
          prompt:
            '¿Cuál es el propósito central del Scope Management Plan antes de iniciar la elicitación masiva de requisitos?',
          options: [
            { id: 'a', text: 'Definir reglas de documentación, estructura, validación y control.' },
            { id: 'b', text: 'Listar todas las pantallas definitivas del sistema con sus precios.' },
            { id: 'c', text: 'Reemplazar el diagrama de red de actividades y la matriz RACI.' },
            { id: 'd', text: 'Asignar fechas exactas de salida a vivo sin analizar dependencias.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Es el contrato operativo que fija cómo se definirá, descompondrá, trazará, validará y controlará el alcance.',
          feedbackIncorrect:
            'El Scope Management Plan no contiene los requisitos finales ni el cronograma, sino las reglas de gobierno sobre el alcance.',
        },
        {
          variantId: 'u2-c05-f02-v2',
          prompt:
            'Al definir la frontera de alcance de un proyecto universitario, se escribe explícitamente que la renovación de la red del campus queda excluida. ¿Por qué es obligatoria esa precisión?',
          options: [
            { id: 'a', text: 'Para prohibir que el departamento de redes realice mejoras propias.' },
            { id: 'b', text: 'Para bloquear falsas expectativas sobre lo que está fuera de frontera.' },
            { id: 'c', text: 'Para eliminar la necesidad de pruebas integrales de rendimiento.' },
            { id: 'd', text: 'Para evitar redactar criterios de aceptación en el módulo central.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Como recalca la diapositiva 15 y 41, todo "fuera del alcance" debe ser explícito para prevenir malentendidos posteriores.',
          feedbackIncorrect:
            'Declarar exclusiones en la frontera del alcance evita que los interesados asuman entregables no presupuestados.',
        },
      ],
    },
    {
      familyId: 'u2-c05-f03',
      topicLabel: 'Requisitos No Funcionales (NFRs) y Elicitación',
      remediationSectionId: 'u2-c05-t02',
      sourceSlides: [19, 20, 21, 22, 23, 24, 25],
      variants: [
        {
          variantId: 'u2-c05-f03-v1',
          prompt:
            'En la especificación de SaludConecta se exige cifrado de extremo a extremo, tiempo de respuesta p95 menor a dos segundos y cumplimiento WCAG de accesibilidad. ¿Qué categoría agrupan estos requisitos?',
          options: [
            { id: 'a', text: 'Requisitos funcionales de flujo operativo de usuario final.' },
            { id: 'b', text: '[[term:nfr]] de atributos de calidad y operación del sistema.' },
            { id: 'c', text: 'Exclusiones administrativas ajenas al desarrollo de software.' },
            { id: 'd', text: 'Supuestos preliminares que se revisan solo tras el lanzamiento.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Seguridad, privacidad, rendimiento, resiliencia, observabilidad y accesibilidad son NFRs inseparables del alcance en PMBOK® 8.',
          feedbackIncorrect:
            'Revisa las diapositivas 20–21: los "-ilities" definen cómo debe comportarse el sistema y constituyen Requisitos No Funcionales (NFRs).',
        },
        {
          variantId: 'u2-c05-f03-v2',
          prompt:
            'Un analista nota que el manual de admisión clínica describe tres pasos limpios, pero al observar el trabajo real descubre seis reprocesos manuales y hojas ocultas. ¿Qué técnica recomendó la clase para evitar ese sesgo?',
          options: [
            { id: 'a', text: 'Triangular entrevistas, observación, talleres [[term:jad]] y analítica.' },
            { id: 'b', text: 'Confiar únicamente en encuestas cerradas enviadas por correo masivo.' },
            { id: 'c', text: 'Copiar el flujo documentado antiguo sin consultar a operadores.' },
            { id: 'd', text: 'Preguntar a cada usuario qué botones desea en su pantalla principal.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Triangulando lo que el usuario dice, lo que hace en terreno y lo que muestran los datos se descubren fricciones ocultas.',
          feedbackIncorrect:
            'La diapositiva 22 y 25 enfatizan triangular técnicas porque el proceso real suele contradecir al proceso documentado.',
        },
      ],
    },
    {
      familyId: 'u2-c05-f04',
      topicLabel: 'GenAI en Requisitos y Antipatrones de Ambigüedad',
      remediationSectionId: 'u2-c05-t02',
      sourceSlides: [28, 29, 30, 31],
      variants: [
        {
          variantId: 'u2-c05-f04-v1',
          prompt:
            'Un equipo usa GenAI para redactar historias de usuario de SaludConecta y las pasa directo a programación sin validarlas. Según el flujo seguro visto en clase, ¿qué control faltó?',
          options: [
            { id: 'a', text: 'Revisión humana, trazabilidad a fuente real y aprobación formal.' },
            { id: 'b', text: 'Incrementar la temperatura del modelo para obtener ideas creativas.' },
            { id: 'c', text: 'Eliminar el repositorio de requisitos para agilizar la codificación.' },
            { id: 'd', text: 'Permitir que la herramienta priorice automáticamente el presupuesto.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. La IA actúa como copiloto, no como autoridad: toda salida debe revisarse por humanos y trazarse a una fuente o stakeholder verificable.',
          feedbackIncorrect:
            'Revisa la diapositiva 29: Contexto curado → Prompt → Borrador IA → Revisión humana → Trazabilidad → Aprobación.',
        },
        {
          variantId: 'u2-c05-f04-v2',
          prompt:
            '¿Cuál de las siguientes redacciones elimina el antipatrón de ambigüedad y resulta verificable en pruebas?',
          options: [
            { id: 'a', text: 'El módulo de citas debe ser sumamente rápido, seguro e intuitivo.' },
            { id: 'b', text: 'Con tres mil usuarios, el 95 por ciento de consultas responde en dos segundos.' },
            { id: 'c', text: 'La plataforma funcionará en tiempo real con disponibilidad total continua.' },
            { id: 'd', text: 'El buscador médico ofrecerá experiencia moderna y amigable para pacientes.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Especifica carga concurrente, percentil y umbral numérico medible, eliminando adjetivos ambiguos como "rápido" o "intuitivo".',
          feedbackIncorrect:
            'Palabras como "rápido", "intuitivo", "seguro" o "en tiempo real" sin métrica ni contexto esconden riesgo de desacuerdo.',
        },
      ],
    },
    {
      familyId: 'u2-c05-f05',
      topicLabel: 'Priorización MoSCoW y Matriz de Trazabilidad (RTM)',
      remediationSectionId: 'u2-c05-t02',
      sourceSlides: [33, 34, 35, 36],
      variants: [
        {
          variantId: 'u2-c05-f05-v1',
          prompt:
            'Al revisar la [[term:rtm]] de SaludConecta detectas una función de gamificación sin vínculo a ningún objetivo del Business Case y un requisito de seguridad sin caso de prueba asignado. ¿Qué valor aporta la RTM?',
          options: [
            { id: 'a', text: 'Detecta features sin justificación y requisitos huérfanos sin prueba.' },
            { id: 'b', text: 'Calcula automáticamente la holgura libre de las actividades críticas.' },
            { id: 'c', text: 'Sustituye por completo la matriz de poderes de los interesados.' },
            { id: 'd', text: 'Define las tarifas por hora de los proveedores externos contratados.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. La RTM enlaza Objetivo → Requisito → Diseño → Entregable → Prueba → Aceptación para evitar trabajo injustificado o sin cobertura de pruebas.',
          feedbackIncorrect:
            'Revisa las diapositivas 35–36: la RTM responde "¿hay algún requisito sin prueba? ¿alguna feature sin objetivo?".',
        },
        {
          variantId: 'u2-c05-f05-v2',
          prompt:
            'Durante un taller de alcance, un gerente insiste en marcar el noventa y cinco por ciento de los requisitos como Must en [[term:moscow]]. ¿Qué principio de priorización vulnera esta práctica?',
          options: [
            { id: 'a', text: 'Cuando todo es urgente e indispensable, el equipo carece de criterio.' },
            { id: 'b', text: 'La técnica exige excluir cualquier requisito de seguridad y cumplimiento.' },
            { id: 'c', text: 'Los requisitos clasificados como Could tienen mayor prioridad técnica.' },
            { id: 'd', text: 'Solo el equipo técnico puede clasificar prioridades sin el negocio.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Si todo es "Must", nada está priorizado; la prioridad debe justificarse por valor, urgencia, riesgo, dependencia y costo de retraso.',
          feedbackIncorrect:
            'La diapositiva 33 recuerda: "cuando todo es Must, nada lo es", y la priorización debe poder defenderse ante el sponsor.',
        },
      ],
    },
    {
      familyId: 'u2-c05-f06',
      topicLabel: 'Scope Statement y Diagrama de Contexto',
      remediationSectionId: 'u2-c05-t03',
      sourceSlides: [39, 40, 41, 42, 43],
      variants: [
        {
          variantId: 'u2-c05-f06-v1',
          prompt:
            '¿Qué herramienta gráfica del [[term:scope_statement]] permite visualizar de un vistazo qué sistemas externos interactúan con la plataforma y dónde termina la responsabilidad del proyecto?',
          options: [
            { id: 'a', text: 'El Diagrama de Contexto con entradas, salidas y límites.' },
            { id: 'b', text: 'El histograma semanal de carga de trabajo de programadores.' },
            { id: 'c', text: 'La curva S acumulada de costos reales contra el presupuesto.' },
            { id: 'd', text: 'La lista alfabética de casos de prueba unitaria del backend.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Como muestra la diapositiva 42, el Diagrama de Contexto delimita el sistema frente a actores externos, APIs e interfaces.',
          feedbackIncorrect:
            'Para visualizar fronteras de sistemas, entradas, salidas y responsabilidades de interfaz se utiliza el Diagrama de Contexto.',
        },
        {
          variantId: 'u2-c05-f06-v2',
          prompt:
            '¿Por qué la clase afirma que un [[term:scope_statement]] bien definido permite discutir decisiones, mientras uno vago solo posterga conflictos?',
          options: [
            { id: 'a', text: 'Porque acuerda entregables, exclusiones, criterios e interfaces explícitas.' },
            { id: 'b', text: 'Porque prohíbe realizar cambios aprobados durante todo el ciclo de vida.' },
            { id: 'c', text: 'Porque reemplaza la firma del acta de constitución y del caso de negocio.' },
            { id: 'd', text: 'Porque elimina la necesidad de verificar entregables con usuarios clave.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Un Scope Statement claro fija inclusiones, exclusiones, restricciones y criterios de aceptación para evaluar cambios objetivamente.',
          feedbackIncorrect:
            'Revisa las diapositivas 40–43: claridad de frontera no significa rigidez absoluta, sino base objetiva para gobernar cambios.',
        },
      ],
    },
    {
      familyId: 'u2-c05-f07',
      topicLabel: 'EDT/WBS, VBS/EDV y Arquitectura Híbrida',
      remediationSectionId: 'u2-c05-t04',
      sourceSlides: [45, 46, 47, 48, 49, 57, 58],
      variants: [
        {
          variantId: 'u2-c05-f07-v1',
          prompt:
            'Un estudiante organiza su [[term:wbs]] colocando en el primer nivel "1.1 Enero, 1.2 Febrero, 1.3 Marzo". ¿Qué regla fundamental de PMBOK® 8 está violando?',
          options: [
            { id: 'a', text: 'La EDT se orienta a entregables y cubre el cien por ciento del trabajo.' },
            { id: 'b', text: 'La EDT debe listar únicamente errores corregidos en cada semana.' },
            { id: 'c', text: 'La EDT ordena exclusivamente reuniones diarias de sincronización.' },
            { id: 'd', text: 'La EDT solo aplica cuando el proyecto carece de presupuesto inicial.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. EDT ≠ cronograma: primero se descompone QUÉ se entrega con la regla del 100 % y después se modela el CUÁNDO.',
          feedbackIncorrect:
            'La diapositiva 45 advierte expresamente: la WBS es jerárquica y orientada a entregables, no una lista cronológica.',
        },
        {
          variantId: 'u2-c05-f07-v2',
          prompt:
            'En un proyecto de salud con hitos contractuales fijos ante el directorio pero requisitos de interfaz cambiantes, ¿cómo se articula una estructura híbrida según la Clase 5?',
          options: [
            { id: 'a', text: '[[term:wbs]] de alto nivel arriba para gobierno y backlog abajo para entrega.' },
            { id: 'b', text: 'Eliminar cualquier hito contractual para trabajar sin línea base.' },
            { id: 'c', text: 'Bloquear el feedback de usuarios hasta concluir todo el último paquete.' },
            { id: 'd', text: 'Gestionar contratos externos usando únicamente tarjetas sueltas sin código.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Capa 1 (WBS) gobierna hitos, presupuesto y aprobaciones; Capa 2 (Backlog) entrega por iteraciones conectada por trazabilidad.',
          feedbackIncorrect:
            'Revisa la diapositiva 58: el puente Entregable EDT ↔ Épicas/Features ↔ Historias integra gobernanza predictiva con entrega adaptativa.',
        },
      ],
    },
    {
      familyId: 'u2-c05-f08',
      topicLabel: 'Product Backlog, User Stories INVEST y DoD vs. Acceptance Criteria',
      remediationSectionId: 'u2-c05-t05',
      sourceSlides: [50, 51, 52, 53, 54, 55],
      variants: [
        {
          variantId: 'u2-c05-f08-v1',
          prompt:
            '¿Cuál es la diferencia práctica entre la [[term:dod]] y los [[term:acceptance_criteria]] en un equipo de software?',
          options: [
            { id: 'a', text: 'La DoD es estándar del equipo y el criterio evalúa cada ítem.' },
            { id: 'b', text: 'La DoD aplica al contrato legal y los criterios solo al código fuente.' },
            { id: 'c', text: 'Los criterios reemplazan todas las pruebas automáticas de seguridad.' },
            { id: 'd', text: 'Ambos términos significan exactamente lo mismo dentro de PMBOK 8.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. DoD es el estándar transversal compartido (code review, pruebas auto, escaneo estático); los Acceptance Criteria verifican la lógica particular de cada historia.',
          feedbackIncorrect:
            'Revisa la diapositiva 55: no confundas el estándar general de terminado del equipo (DoD) con las condiciones específicas de un entregable.',
        },
        {
          variantId: 'u2-c05-f08-v2',
          prompt:
            'Para evitar interpretaciones distintas entre negocio, QA y desarrollo sobre una regla crítica de cobro, ¿qué formato recomienda la clase cuando existe ambigüedad?',
          options: [
            { id: 'a', text: 'Redactar el criterio bajo la estructura Given, When y Then.' },
            { id: 'b', text: 'Escribir únicamente una nota breve diciendo validar pagos bien.' },
            { id: 'c', text: 'Dejar la regla de negocio sin documentar hasta la demo final.' },
            { id: 'd', text: 'Reemplazar la regla por una estimación en puntos de historia.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Given–When–Then convierte una necesidad de negocio en comportamiento observable y comprobable compartido por todos.',
          feedbackIncorrect:
            'La diapositiva 54 muestra Given–When–Then como herramienta clave para eliminar ambigüedad en criterios de aceptación.',
        },
      ],
    },
    {
      familyId: 'u2-c05-f09',
      topicLabel: 'Verification vs. Validation, Scope Creep y Gold Plating',
      remediationSectionId: 'u2-c05-t05',
      sourceSlides: [60, 61, 62, 65],
      variants: [
        {
          variantId: 'u2-c05-f09-v1',
          prompt:
            'Un entregable supera todas las pruebas técnicas internas de QA, pero durante la sesión de [[term:uat]] el [[term:sponsor]] lo rechaza porque no resuelve el flujo real de consulta. ¿Qué falló?',
          options: [
            { id: 'a', text: 'Superó la [[term:verification]] técnica, pero falló la [[term:validation]].' },
            { id: 'b', text: 'Falló la verificación interna pero obtuvo validación formal del cliente.' },
            { id: 'c', text: 'No existía diferencia entre ambos controles dentro del proyecto.' },
            { id: 'd', text: 'El equipo olvidó añadir funcionalidades extra no solicitadas al final.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Verification confirma que construimos bien el entregable técnicamente; Validation confirma con el cliente/sponsor que resuelve la necesidad y se acepta.',
          feedbackIncorrect:
            'Revisa la diapositiva 61: Verification → entregable verificado (interno); Validation → entregable aceptado (cliente/sponsor).',
        },
        {
          variantId: 'u2-c05-f09-v2',
          prompt:
            'Sin consultar al Product Owner ni aprobar cambio alguno, un desarrollador dedica tres días a construir un modo de realidad aumentada para lucirse en la demo. ¿Cómo clasifica esto la Clase 5?',
          options: [
            { id: 'a', text: '[[term:gold_plating]] por agregar trabajo no pedido que añade riesgo.' },
            { id: 'b', text: 'Cambio aprobado formalmente tras evaluar impacto en valor.' },
            { id: 'c', text: 'Validación temprana orientada a reducir la deuda técnica previa.' },
            { id: 'd', text: 'Aplicación rigurosa de la Matriz de Trazabilidad de Requisitos.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Añadir extras no solicitados "por mejorar" sin aprobación es Gold Plating y consume tiempo e introduce riesgo innecesario.',
          feedbackIncorrect:
            'Revisa la diapositiva 65: Scope Creep es expansión externa sin control; Gold Plating es añadir trabajo no solicitado por cuenta propia.',
        },
      ],
    },
    {
      familyId: 'u2-c05-f10',
      topicLabel: 'Diagnóstico del caso Sonos',
      remediationSectionId: 'u2-c05-case',
      sourceSlides: [2, 64],
      variants: [
        {
          variantId: 'u2-c05-f10-v1',
          prompt:
            'En 2024 Sonos publicó el rediseño completo de su app móvil eliminando funciones base usadas a diario y sufriendo caídas de fiabilidad. ¿Qué demuestra este caso sobre el Dominio de Alcance?',
          options: [
            { id: 'a', text: 'Lanzar sin paridad funcional ni [[term:nfr]] incumple el alcance.' },
            { id: 'b', text: 'Cumplir la fecha de tienda basta aunque se pierdan funciones clave.' },
            { id: 'c', text: 'Los lanzamientos big bang eliminan la necesidad de criterios de salida.' },
            { id: 'd', text: 'Las funciones previas deben clasificarse por defecto como Won’t.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Entregar un artefacto técnico nuevo omitiendo funciones Must y violando NFRs de fiabilidad rompe la aceptación y destruye valor.',
          feedbackIncorrect:
            'Revisa el caso Sonos: "entregar" código en tiendas no equivale a cumplir el alcance si faltan capacidades base y evidencia de calidad.',
        },
        {
          variantId: 'u2-c05-f10-v2',
          prompt:
            'Desde la perspectiva de prácticas de validación y calidad de la Clase 5, ¿qué mecanismo debió impedir el lanzamiento masivo fallido de Sonos?',
          options: [
            { id: 'a', text: 'Un gate de release con regresión Must, NFRs y piloto UAT.' },
            { id: 'b', text: 'Omitir las pruebas de rendimiento para acelerar la actualización.' },
            { id: 'c', text: 'Delegar la definición de alcance únicamente al departamento de prensa.' },
            { id: 'd', text: 'Eliminar el registro de requisitos para ganar flexibilidad visual.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Un gate objetivo exigiendo paridad de requisitos Must, métricas NFR y validación con usuarios reales habría bloqueado el big bang.',
          feedbackIncorrect:
            'La práctica 4 de la diapositiva 64 pregunta qué debió bloquear el release: requisitos Must claros, NFRs medibles y un gate de aceptación formal.',
        },
      ],
    },
  ],
};

import type { ClassQuiz } from '@/types/curriculum';

export const quizU1C02: ClassQuiz = {
  classId: 'u1-c02',
  passingPercent: 80,
  sessionSize: 10,
  families: [
    {
      familyId: 'u1-c02-f01',
      topicLabel: 'Mindset, Mechanics y dimensiones de principios',
      remediationSectionId: 'u1-c02-t00',
      sourceSlides: [9, 10, 11],
      variants: [
        {
          variantId: 'u1-c02-f01-v1',
          prompt:
            'Un equipo ejecuta todos los formularios del proyecto con rigor, pero nadie cuestiona si la solución sigue sirviendo al usuario. ¿Qué falla según [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'Falta adquirir licencias automáticas que reemplacen por completo las revisiones humanas.' },
            { id: 'b', text: 'Se aplican mechanics procesales sin el [[term:mindset]] de principios que orienta el criterio.' },
            { id: 'c', text: 'Sobran objetivos estratégicos y faltan actas firmadas al cierre de cada semana.' },
            { id: 'd', text: 'Los seis principios sustituyen cualquier dominio operativo durante la construcción.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Los procesos y dominios sin el mindset de principios degeneran en burocracia sin criterio de valor.',
          feedbackIncorrect:
            'Recuerda la diferencia entre Mindset y Mechanics: los procesos ordenan el trabajo, pero los principios guían el juicio y el propósito.',
        },
        {
          variantId: 'u1-c02-f01-v2',
          prompt:
            'Dentro de las tres dimensiones del [[term:mindset]] de [[term:pmbok]] 8, ¿qué principios integran la dimensión de Ownership que pregunta qué asumir y habilitar?',
          options: [
            { id: 'a', text: 'Visión holística y calidad incorporada para anticipar fallas técnicas.' },
            { id: 'b', text: 'Enfoque en valor y sostenibilidad para proteger impactos futuros.' },
            { id: 'c', text: 'Liderazgo responsable y cultura empoderada para rendir cuentas.' },
            { id: 'd', text: 'Planificación anticipada y control estricto de contratos externos.' },
          ],
          correctOptionId: 'c',
          feedbackCorrect:
            'Correcto. Ownership une Liderazgo responsable y Cultura empoderada para asumir decisiones y habilitar al equipo.',
          feedbackIncorrect:
            'Revisa la diapositiva 9: Proactivo une Visión holística + Calidad; Ownership une Liderazgo responsable + Cultura empoderada; Value-Driven une Valor + Sostenibilidad.',
        },
      ],
    },
    {
      familyId: 'u1-c02-f02',
      topicLabel: 'Principio 1 · Visión holística y optimización local',
      remediationSectionId: 'u1-c02-t01',
      sourceSlides: [13, 14, 15, 16],
      variants: [
        {
          variantId: 'u1-c02-f02-v1',
          prompt:
            'Compras elige la base de datos más barata, Desarrollo agrega funciones extras y Seguridad revisa recién antes de lanzar. ¿Qué antipatrón ilustra el escenario?',
          options: [
            { id: 'a', text: 'Optimización local donde cada área cumple su meta pero daña el sistema.' },
            { id: 'b', text: 'Exceso de seguridad psicológica que frena la autonomía del equipo técnico.' },
            { id: 'c', text: 'Elaboración progresiva aplicada correctamente entre dominios independientes.' },
            { id: 'd', text: 'Gobernanza distribuida con umbrales claros para cada departamento funcional.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Muy bien. Optimizar una variable local sin mirar interdependencias provoca retrabajo, lock-in y fallas sistémicas.',
          feedbackIncorrect:
            'Cuando cada gerencia optimiza su métrica aislada sin evaluar efectos cruzados en el sistema completo, ocurre optimización local.',
        },
        {
          variantId: 'u1-c02-f02-v2',
          prompt:
            'Una clínica planea migrar su sistema de historia médica a la nube para reducir servidores físicos. ¿Qué refleja aplicar visión holística en esa decisión?',
          options: [
            { id: 'a', text: 'Congelar el proyecto hasta analizar cada línea de código del sistema heredado.' },
            { id: 'b', text: 'Evaluar impactos cruzados en seguridad, finanzas [[term:opex]], datos, [[term:sla]] y proveedor.' },
            { id: 'c', text: 'Delegar la decisión exclusivamente al proveedor cloud con menor tarifa mensual.' },
            { id: 'd', text: 'Ignorar capacitación del personal de soporte porque el cambio es solo técnico.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Visión holística implica identificar las interdependencias clave en seguridad, costos, operación, datos, personas y proveedor.',
          feedbackIncorrect:
            'Visión holística no significa parálisis por análisis, sino mapear los efectos cruzados que cambian la decisión técnica y de negocio.',
        },
      ],
    },
    {
      familyId: 'u1-c02-f03',
      topicLabel: 'Principio 2 · Enfoque en valor',
      remediationSectionId: 'u1-c02-t01',
      sourceSlides: [18, 19, 20, 21],
      variants: [
        {
          variantId: 'u1-c02-f03-v1',
          prompt:
            'Un proyecto entrega veintiocho funcionalidades personalizadas en nueve meses con alta complejidad, mientras otro entrega diez capacidades clave en cinco meses con adopción alta. ¿Qué demuestra?',
          options: [
            { id: 'a', text: 'El primer equipo fue más exitoso porque produjo mayor cantidad de código.' },
            { id: 'b', text: 'El enfoque centrado en valor prioriza [[term:outcome]] real sobre volumen de funciones.' },
            { id: 'c', text: 'Reducir funcionalidades anula de inmediato los [[term:disbenefit]] de operación.' },
            { id: 'd', text: 'La duración del cronograma define por sí sola el valor percibido por usuarios.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Un enfoque value-centric entrega capacidades críticas que logran adopción y beneficios reales con menor fricción.',
          feedbackIncorrect:
            'Recuerda la diapositiva 20: más funcionalidades y personalizaciones pueden destruir valor si encarecen capacitación y frenan adopción.',
        },
        {
          variantId: 'u1-c02-f03-v2',
          prompt:
            'Durante la ejecución, el mercado cambia y el caso de negocio pierde sentido económico incluso reduciendo alcance. ¿Qué invita a hacer el principio de enfoque en valor?',
          options: [
            { id: 'a', text: 'Continuar ejecutando hasta gastar el presupuesto aprobado para evitar reclamos.' },
            { id: 'b', text: 'Ocultar la pérdida de valor y medir únicamente tareas técnicas completadas.' },
            { id: 'c', text: 'Replantear el proyecto o recomendar su cierre si desaparece el [[term:value]].' },
            { id: 'd', text: 'Aumentar personalizaciones gratuitas para convencer al comité directivo actual.' },
          ],
          correctOptionId: 'c',
          feedbackCorrect:
            'Exacto. PMBOK® 8 indica ajustar el rumbo o incluso terminar el proyecto si ya no maximiza ni justifica el valor esperado.',
          feedbackIncorrect:
            'El valor es el indicador final de éxito: insistir en un proyecto sin justificación de valor desperdicia recursos organizacionales.',
        },
      ],
    },
    {
      familyId: 'u1-c02-f04',
      topicLabel: 'Principio 3 · Calidad incorporada',
      remediationSectionId: 'u1-c02-t01',
      sourceSlides: [23, 24, 25],
      variants: [
        {
          variantId: 'u1-c02-f04-v1',
          prompt:
            'Un equipo deja todas las pruebas de seguridad y rendimiento para la última semana previa al lanzamiento. ¿Qué principio de [[term:pmbok]] 8 está vulnerando?',
          options: [
            { id: 'a', text: 'Calidad incorporada que exige diseñar prevención y criterios desde el inicio.' },
            { id: 'b', text: 'Liderazgo compartido para rotar la jefatura técnica cada tres semanas.' },
            { id: 'c', text: 'Gestión de portafolio enfocada en equilibrar inversiones financieras anuales.' },
            { id: 'd', text: 'Optimización de adquisiciones basada en contratos de precio fijo cerrado.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Inspeccionar calidad tarde dispara retrabajo y riesgo; la calidad debe incorporarse en requisitos, diseño y flujo continuo.',
          feedbackIncorrect:
            'El Principio 3 establece que la calidad se previene y construye desde los requisitos y la arquitectura, no al final.',
        },
        {
          variantId: 'u1-c02-f04-v2',
          prompt:
            'En software, el código compila y pasa pruebas unitarias funcionales, pero falla bajo concurrencia real y expone secretos en logs. ¿Qué faltó definir antes de declarar terminado?',
          options: [
            { id: 'a', text: 'Un presupuesto adicional para contratar soporte telefónico tras el lanzamiento.' },
            { id: 'b', text: 'Criterios verificables de [[term:dod]] en seguridad, rendimiento y confiabilidad.' },
            { id: 'c', text: 'Un acta administrativa que prohíba modificar código luego de la compilación.' },
            { id: 'd', text: 'Un calendario de reuniones diarias más extensas para revisar minutas.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Que compile no es suficiente: la Definition of Done debe incluir capas verificables de seguridad, rendimiento, confiabilidad, mantenibilidad y usabilidad.',
          feedbackIncorrect:
            'Revisa la diapositiva 25: en software la calidad abarca seis capas verificables antes de aceptar un incremento como terminado.',
        },
      ],
    },
    {
      familyId: 'u1-c02-f05',
      topicLabel: 'Principio 4 · Liderazgo responsable y seguridad psicológica',
      remediationSectionId: 'u1-c02-t02',
      sourceSlides: [28, 29, 30, 31],
      variants: [
        {
          variantId: 'u1-c02-f05-v1',
          prompt:
            'Una desarrolladora sin cargo directivo advierte una falla de diseño, propone un plan de mitigación y moviliza a dos áreas para corregirlo. ¿Qué ilustra?',
          options: [
            { id: 'a', text: 'Confusión jerárquica porque solo el gestor formal puede ejercer liderazgo.' },
            { id: 'b', text: 'Incumplimiento del acta por intervenir fuera de su descripción contractual.' },
            { id: 'c', text: 'Liderazgo distinto de autoridad formal dentro de un equipo de alto desempeño.' },
            { id: 'd', text: 'Sustitución automática del patrocinador ejecutivo por el equipo técnico.' },
          ],
          correctOptionId: 'c',
          feedbackCorrect:
            'Correcto. La autoridad viene del cargo, pero el liderazgo es influencia basada en credibilidad y puede emerger en cualquier miembro.',
          feedbackIncorrect:
            'PMBOK® 8 distingue autoridad jerárquica de liderazgo: en proyectos de alto desempeño múltiples personas ejercen liderazgo.',
        },
        {
          variantId: 'u1-c02-f05-v2',
          prompt:
            'En un proyecto de software se castiga públicamente a quien reporta retrasos o fallas tempranas. ¿Cuál es el efecto directo sobre la gobernanza?',
          options: [
            { id: 'a', text: 'Aumenta la eficiencia operativa porque el equipo resuelve errores en silencio.' },
            { id: 'b', text: 'Se destruye la [[term:psychological_safety]] y la gobernanza decide a ciegas.' },
            { id: 'c', text: 'Se reducen los costos de calidad al eliminar reuniones de escalamiento.' },
            { id: 'd', text: 'Se fortalece la [[term:accountability]] individual sin necesidad de reportes.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Si el equipo calla los riesgos por miedo, las señales no escalan y el comité decide sobre información falsa.',
          feedbackIncorrect:
            'Revisa la diapositiva 30: una cultura que penaliza malas noticias crea un riesgo sistémico al cegar la toma de decisiones.',
        },
      ],
    },
    {
      familyId: 'u1-c02-f06',
      topicLabel: 'Principios 5 y 6 · Sostenibilidad y Cultura empoderada',
      remediationSectionId: 'u1-c02-t02',
      sourceSlides: [33, 34, 35, 38, 39, 40],
      variants: [
        {
          variantId: 'u1-c02-f06-v1',
          prompt:
            'Para cumplir una fecha arbitraria, el proyecto acumula deuda técnica severa, exige jornadas extenuantes y excluye usuarios con baja conectividad. ¿Qué principio se ignora?',
          options: [
            { id: 'a', text: 'Sostenibilidad en sus dimensiones humanas, económicas y de largo plazo.' },
            { id: 'b', text: 'Control de adquisiciones mediante licitaciones públicas internacionales.' },
            { id: 'c', text: 'Segmentación de portafolio para acelerar proyectos de infraestructura física.' },
            { id: 'd', text: 'Estandarización de formatos administrativos para auditorías financieras.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Sostenibilidad abarca People, Profit y Planet: accesibilidad, fatiga del equipo, mantenibilidad y costo total de vida.',
          feedbackIncorrect:
            'La sostenibilidad en TI va más allá del ambiente: incluye bienestar de personas, accesibilidad y evitar deuda técnica impagable.',
        },
        {
          variantId: 'u1-c02-f06-v2',
          prompt:
            'Un gerente anuncia que el equipo es totalmente autónomo, pero no fija objetivos medibles, [[term:decision_rights]] ni límites de riesgo. ¿Qué resultado describe [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'Empoderamiento maduro que elimina toda necesidad de coordinación.' },
            { id: 'b', text: 'Anarquía operativa donde la ambigüedad supera a la autonomía del equipo.' },
            { id: 'c', text: 'Gobernanza estructurada con compuertas claras de control presupuestal.' },
            { id: 'd', text: 'Alineamiento inmediato basado en habilidades técnicas individuales.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Empoderamiento exige objetivos claros, Team Agreement y guardrails; sin límites explícitos se cae en anarquía y parálisis.',
          feedbackIncorrect:
            'Revisa la diapositiva 39: el empoderamiento funciona cuando la autonomía está respaldada por guardrails y claridad de roles.',
        },
      ],
    },
    {
      familyId: 'u1-c02-f07',
      topicLabel: 'Entorno del proyecto: EEFs, OPAs y Estructura',
      remediationSectionId: 'u1-c02-t03',
      sourceSlides: [43, 44, 45, 46],
      variants: [
        {
          variantId: 'u1-c02-f07-v1',
          prompt:
            'En una empresa de salud, ¿cómo se clasifican respectivamente la Ley de Protección de Datos Personales y la plantilla interna de evaluación de riesgos?',
          options: [
            { id: 'a', text: 'Ambos son activos internos que el equipo puede modificar libremente.' },
            { id: 'b', text: 'La ley es un [[term:eef]] externo y la plantilla corporativa es un [[term:opa]].' },
            { id: 'c', text: 'La ley es un [[term:opa]] regulatorio y la plantilla es un factor ambiental.' },
            { id: 'd', text: 'Ambos constituyen entregables temporales creados al cerrar el proyecto.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. La ley está fuera del control del equipo y restringe el proyecto como EEF externo; la plantilla es conocimiento reutilizable OPA.',
          feedbackIncorrect:
            'Distingue control: EEF condiciona sin control directo del equipo; OPA es plantilla, política o histórico reutilizable y adaptable.',
        },
        {
          variantId: 'u1-c02-f07-v2',
          prompt:
            'Un Project Manager trabaja en una estructura matricial débil donde los programadores reportan a gerentes funcionales y no tiene control presupuestal. ¿Cuál es su realidad práctica?',
          options: [
            { id: 'a', text: 'Posee autoridad total y equipo dedicado exclusivamente a su proyecto.' },
            { id: 'b', text: 'Tiene autoridad baja y opera principalmente como coordinador entre áreas.' },
            { id: 'c', text: 'Puede reasignar salarios y contratar proveedores sin aprobación gerencial.' },
            { id: 'd', text: 'Goza de mayor poder de decisión que en una estructura orientada a proyectos.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. En matriz débil la autoridad del PM y disponibilidad de recursos son bajas, exigiendo mayor influencia y negociación.',
          feedbackIncorrect:
            'Revisa la tabla de la diapositiva 45: en funcional y matriz débil el PM tiene autoridad baja y actúa como coordinador.',
        },
      ],
    },
    {
      familyId: 'u1-c02-f08',
      topicLabel: 'Ética profesional PMI y dilemas en TI',
      remediationSectionId: 'u1-c02-t03',
      sourceSlides: [48, 49, 50],
      variants: [
        {
          variantId: 'u1-c02-f08-v1',
          prompt:
            'El patrocinador pide retirar un riesgo crítico del reporte porque aún no ocurre en producción. ¿Qué valor del Código de Ética del [[term:pmi]] protege mantenerlo visible?',
          options: [
            { id: 'a', text: 'Honestidad y responsabilidad al presentar la verdad objetiva sin maquillar datos.' },
            { id: 'b', text: 'Obediencia jerárquica absoluta por encima de la evidencia técnica verificada.' },
            { id: 'c', text: 'Competitividad comercial para evitar alertas tempranas ante el comité.' },
            { id: 'd', text: 'Confidencialidad selectiva para ocultar desviaciones al patrocinador.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Los cuatro valores del PMI son Responsabilidad, Respeto, Fairness y Honestidad; maquillar riesgos viola Honestidad y Responsabilidad.',
          feedbackIncorrect:
            'Ocultar un riesgo real para lucir bien ante el comité infringe la honestidad y responsabilidad profesional del Código PMI.',
        },
        {
          variantId: 'u1-c02-f08-v2',
          prompt:
            'Un líder técnico forma parte del comité evaluador de una licitación donde postula la empresa de su hermano. ¿Qué exige el valor ético de Fairness e imparcialidad?',
          options: [
            { id: 'a', text: 'Guardar silencio si promete calificar todas las propuestas con objetividad.' },
            { id: 'b', text: 'Aprobar la propuesta familiar solo si ofrece el precio inicial más bajo.' },
            { id: 'c', text: 'Declarar el conflicto de interés de inmediato y apartarse de la evaluación.' },
            { id: 'd', text: 'Modificar las bases técnicas para favorecer criterios que nadie más conozca.' },
          ],
          correctOptionId: 'c',
          feedbackCorrect:
            'Exacto. Fairness obliga a actuar con imparcialidad y revelar de forma transparente cualquier conflicto de interés real o aparente.',
          feedbackIncorrect:
            'Ante un conflicto de interés, prometer objetividad en silencio no basta: debe declararse y recabarse transparencia o abstención.',
        },
      ],
    },
    {
      familyId: 'u1-c02-f09',
      topicLabel: 'Gobernanza, escalamiento y antipatrones',
      remediationSectionId: 'u1-c02-t04',
      sourceSlides: [52, 53, 54, 55, 56],
      variants: [
        {
          variantId: 'u1-c02-f09-v1',
          prompt:
            'Un comité se reúne cada semana durante dos horas, revisa diapositivas de avance y nunca aprueba cambios porque nadie sabe su límite de autoridad. ¿Qué antipatrón ocurre?',
          options: [
            { id: 'a', text: 'Autogobernanza adaptativa con límites claros y retroalimentación continua.' },
            { id: 'b', text: 'Comité sin [[term:decision_rights]] claros y reportes decorativos sin disparadores.' },
            { id: 'c', text: 'Escalamiento efectivo al nivel ejecutivo para proteger la continuidad estratégica.' },
            { id: 'd', text: 'Tailoring equilibrado que evita la sobrecarga documental en el equipo.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Reuniones sin autoridad explícita ni KPIs vinculados a decisiones generan burocracia inútil sin gobernanza real.',
          feedbackIncorrect:
            'Revisa los antipatrones de la diapositiva 56: un comité útil exige decision rights, thresholds y métricas ligadas a acción.',
        },
        {
          variantId: 'u1-c02-f09-v2',
          prompt:
            'Un cambio solicitado por un gerente modifica la línea base aprobada de alcance y aumenta el presupuesto en ocho por ciento. Según la escalera de escalamiento, ¿a qué nivel corresponde decidir?',
          options: [
            { id: 'a', text: 'Nivel equipo dentro de sus acuerdos diarios de reasignación de tareas.' },
            { id: 'b', text: 'Nivel desarrollador individual para ajustar el código directamente.' },
            { id: 'c', text: 'Nivel [[term:sponsor]] o [[term:ccb]] porque afecta la línea base acordada.' },
            { id: 'd', text: 'Nivel mesa de ayuda operativa tras el despliegue final en producción.' },
          ],
          correctOptionId: 'c',
          feedbackCorrect:
            'Exacto. El equipo y el PM deciden dentro de guardrails y tolerancias; cambios a la baseline o presupuesto crítico escalan al Sponsor/CCB.',
          feedbackIncorrect:
            'Consulta la escalera de la diapositiva 55: Nivel 0 Equipo, Nivel 1 PM en tolerancias, Nivel 2 Sponsor/CCB para cambios de baseline.',
        },
      ],
    },
    {
      familyId: 'u1-c02-f10',
      topicLabel: 'Roles del proyecto y Caso NASA Starliner',
      remediationSectionId: 'u1-c02-case',
      sourceSlides: [2, 3, 4, 26, 60, 61],
      variants: [
        {
          variantId: 'u1-c02-f10-v1',
          prompt:
            'En el caso NASA Commercial Crew y Boeing Starliner, la cápsula realizó tres vuelos de prueba pero seguía sin certificación y con pagos cuestionados. ¿Qué lección central deja al PM?',
          options: [
            { id: 'a', text: 'Lograr un hito técnico visible garantiza la sostenibilidad financiera del programa.' },
            { id: 'b', text: 'El éxito exige demostrar confiabilidad, seguridad y valor sistémico completo.' },
            { id: 'c', text: 'Acelerar entregas compensatorias resuelve por sí solo las brechas de calidad.' },
            { id: 'd', text: 'Las auditorías externas reemplazan la necesidad de criterios de salida internos.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Que el vehículo vuele es un output parcial; sin certificación, seguridad incorporada ni accountability, el sistema no entrega valor confiable.',
          feedbackIncorrect:
            'Revisa el caso Starliner: la paradoja muestra que plazo, costo, seguridad, certificación y confianza se tensionan y exigen criterio de principios.',
        },
        {
          variantId: 'u1-c02-f10-v2',
          prompt:
            'En un proyecto de software, un [[term:sponsor]] ejecutivo firma el acta pero nunca asiste a revisiones ni resuelve bloqueos de presupuesto entre áreas. ¿Qué consecuencia advierte [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'El equipo técnico asume automáticamente autoridad presupuestal sin restricciones.' },
            { id: 'b', text: 'La ausencia del patrocinador compromete el [[term:outcome]] por falta de respaldo.' },
            { id: 'c', text: 'El [[term:product_owner]] reemplaza al patrocinador asumiendo contratos corporativos.' },
            { id: 'd', text: 'Los usuarios finales aprueban el financiamiento anual directamente en sprints.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Muchas decisiones estratégicas y desbloqueos están fuera del poder del PM; un sponsor ausente daña directamente el resultado.',
          feedbackIncorrect:
            'Revisa la diapositiva 60: el Sponsor conecta estrategia, asegura recursos y remueve obstáculos fuera de la autoridad del PM.',
        },
      ],
    },
  ],
};

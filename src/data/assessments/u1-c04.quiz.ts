import type { ClassQuiz } from '@/types/curriculum';

export const quizU1C04: ClassQuiz = {
  classId: 'u1-c04',
  passingPercent: 80,
  sessionSize: 10,
  families: [
    {
      familyId: 'u1-c04-f01',
      topicLabel: 'Gobernanza efectiva vs. gobernanza pesada',
      remediationSectionId: 'u1-c04-t01',
      sourceSlides: [8, 9, 11],
      variants: [
        {
          variantId: 'u1-c04-f01-v1',
          prompt:
            'Un proyecto de salud exige que el [[term:sponsor]] firme cada ajuste menor de interfaz, mientras los riesgos se ocultan para no alarmar. ¿Qué falla ilustra respecto a la gobernanza en [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'Aplica gobernanza pesada que bloquea el flujo sin proteger el valor.' },
            { id: 'b', text: 'Demuestra autogobierno guiado con límites claros para decidir rápido.' },
            { id: 'c', text: 'Cumple exactamente el ideal de supervisión ágil en entornos regulados.' },
            { id: 'd', text: 'Elimina toda ambigüedad al centralizar decisiones menores en gerencia.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. La meta es "just enough governance": controles suficientes con delegación explícita, no acumular firmas ni ocultar riesgos.',
          feedbackIncorrect:
            'Revisa el Tema 1: la gobernanza pesada escala todo al sponsor y ralentiza el trabajo, mientras los riesgos críticos permanecen ocultos.',
        },
        {
          variantId: 'u1-c04-f01-v2',
          prompt:
            '¿Cuál es el principal riesgo que debe mitigarse al adoptar un modelo de autogobierno guiado en equipos ágiles de software?',
          options: [
            { id: 'a', text: 'Exceso de compuertas ejecutivas semanales que frenan los despliegues.' },
            { id: 'b', text: 'Fragmentación de decisiones cuando faltan [[term:guardrails]] claros.' },
            { id: 'c', text: 'Incapacidad total del equipo para organizar tareas dentro de un sprint.' },
            { id: 'd', text: 'Obligación de redactar cuarenta actas formales antes de cada reunión.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. En autogobierno guiado la autonomía funciona bien solo si existen objetivos comunes y guardrails explícitos.',
          feedbackIncorrect:
            'La diapositiva 11 advierte que el autogobierno guiado arriesga fragmentar decisiones si carece de límites claros.',
        },
      ],
    },
    {
      familyId: 'u1-c04-f02',
      topicLabel: 'Decision Rights y tolerancias de escalamiento',
      remediationSectionId: 'u1-c04-t01',
      sourceSlides: [12, 13, 16],
      variants: [
        {
          variantId: 'u1-c04-f02-v1',
          prompt:
            'En la arquitectura de [[term:decision_rights]] de un sistema crítico, ¿qué nivel debe decidir ante un cambio que altera la viabilidad del [[term:business_case]]?',
          options: [
            { id: 'a', text: 'El equipo técnico durante la reunión diaria de coordinación interna.' },
            { id: 'b', text: 'El Project Manager por su cuenta usando la reserva de contingencia.' },
            { id: 'c', text: 'El [[term:sponsor]] o [[term:steering_committee]] tras recomendación.' },
            { id: 'd', text: 'El proveedor externo de nube según las cláusulas estándar de soporte.' },
          ],
          correctOptionId: 'c',
          feedbackCorrect:
            'Exacto. El equipo analiza y el PM recomienda, pero solo el Sponsor o Comité Directivo decide cambios que alteran el Business Case.',
          feedbackIncorrect:
            'Revisa la tabla de Decision Rights: los cambios dentro de tolerancia los decide el PM, pero alterar el Business Case escala al Sponsor.',
        },
        {
          variantId: 'u1-c04-f02-v2',
          prompt:
            'En una migración cloud con tolerancia de +5 % en costo para el PM y regla stop-the-line para seguridad Sev1, ¿qué ocurre si aparece una vulnerabilidad crítica antes del corte?',
          options: [
            { id: 'a', text: 'Se detiene el pase a producción hasta resolver y aprobar el gate.' },
            { id: 'b', text: 'El PM autoriza salir en vivo si el costo sigue debajo del cinco por ciento.' },
            { id: 'c', text: 'El equipo oculta el hallazgo para cumplir la ventana nocturna acordada.' },
            { id: 'd', text: 'Se pospone la revisión de seguridad para después de estabilizar el servicio.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Una regla stop-the-line actúa como compuerta no negociable de seguridad que impide el go-live aunque el presupuesto esté dentro de rango.',
          feedbackIncorrect:
            'Las tolerancias de costo no autorizan saltar un gate obligatorio de seguridad Sev1.',
        },
      ],
    },
    {
      familyId: 'u1-c04-f03',
      topicLabel: 'Propósito y análisis de opciones del Business Case',
      remediationSectionId: 'u1-c04-t02',
      sourceSlides: [19, 20, 21, 23],
      variants: [
        {
          variantId: 'u1-c04-f03-v1',
          prompt:
            'Al estructurar un [[term:business_case]], ¿por qué se incluye explícitamente la alternativa de no hacer nada junto a mejorar, comprar SaaS o desarrollar propio?',
          options: [
            { id: 'a', text: 'Para demostrar que cualquier desarrollo interno resulta más económico.' },
            { id: 'b', text: 'Para establecer una línea base de comparación frente al riesgo actual.' },
            { id: 'c', text: 'Para alargar el estudio de viabilidad con opciones meramente formales.' },
            { id: 'd', text: 'Para evitar estimar gastos operativos recurrentes en soluciones en nube.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Evaluar "no hacer" fija la línea base contra la cual se comparan costos, riesgos y beneficios de intervenir.',
          feedbackIncorrect:
            'La diapositiva 23 explica que "no hacer" sirve como baseline de comparación para visibilizar el riesgo operativo que permanece si no se actúa.',
        },
        {
          variantId: 'u1-c04-f03-v2',
          prompt:
            'Una clínica descarta contratar un SaaS genérico porque implicaría alto [[term:opex]] recurrente y riesgo de [[term:vendor_lock_in]], optando por desarrollo propio. ¿Qué factor justificó esa opción?',
          options: [
            { id: 'a', text: 'Diferenciación estratégica y control directo sobre la capacidad interna.' },
            { id: 'b', text: 'Eliminación inmediata de costos de transición y capacitación clínica.' },
            { id: 'c', text: 'Garantía absoluta de despliegue más rápido que una solución comercial.' },
            { id: 'd', text: 'Ausencia total de riesgos técnicos o de deuda en sistemas internos.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Desarrollar propio requiere más tiempo y capacidad interna, pero se justifica cuando el control y la diferenciación son estratégicos.',
          feedbackIncorrect:
            'Compara las 4 opciones en la diapositiva 23: el SaaS aporta rapidez pero genera lock-in y OPEX; el desarrollo propio aporta control y diferenciación.',
        },
      ],
    },
    {
      familyId: 'u1-c04-f04',
      topicLabel: 'Benefits Management Plan y Disbeneficios',
      remediationSectionId: 'u1-c04-t02',
      sourceSlides: [24, 25, 26, 27],
      variants: [
        {
          variantId: 'u1-c04-f04-v1',
          prompt:
            '¿Qué elementos exige un [[term:benefits_plan]] para que un beneficio prometido sea realmente gestionable y verificable?',
          options: [
            { id: 'a', text: 'Solo una descripción inspiradora redactada por el equipo de desarrollo.' },
            { id: 'b', text: 'Indicador, línea base, meta numérica, fecha de medición y responsable.' },
            { id: 'c', text: 'Únicamente la lista de pantallas nuevas que entregará el proveedor.' },
            { id: 'd', text: 'Un presupuesto detallado por actividad y un diagrama de clases finales.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Un beneficio sin métrica, baseline, target, momento de verificación y owner es solo una aspiración.',
          feedbackIncorrect:
            'Revisa la diapositiva 26: cada beneficio requiere indicador, baseline, target, cuándo se mide y quién es su owner.',
        },
        {
          variantId: 'u1-c04-f04-v2',
          prompt:
            'Al automatizar un portal clínico, se proyecta menor espera del paciente pero también mayor superficie de ataque y pérdida temporal de productividad. ¿Cómo trata esto la gobernanza madura?',
          options: [
            { id: 'a', text: 'Oculta los efectos negativos en el acta para acelerar la aprobación ejecutiva.' },
            { id: 'b', text: 'Hace explícitos los [[term:disbenefit]] y valida si el valor neto justifica.' },
            { id: 'c', text: 'Traslada toda pérdida de productividad al proveedor como penalidad directa.' },
            { id: 'd', text: 'Clasifica la curva de aprendizaje como fallo exclusivo de los usuarios finales.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Reconocer explícitamente los disbeneficios permite evaluar el valor neto real y preparar mitigaciones.',
          feedbackIncorrect:
            'La diapositiva 27 recalca que la gobernanza madura transparenta los disbeneficios y evalúa si el balance neto sigue siendo positivo.',
        },
      ],
    },
    {
      familyId: 'u1-c04-f05',
      topicLabel: 'Criterios de éxito defendibles vs. débiles',
      remediationSectionId: 'u1-c04-t02',
      sourceSlides: [28, 29, 30, 31],
      variants: [
        {
          variantId: 'u1-c04-f05-v1',
          prompt:
            '¿Por qué el criterio "entregar el sistema funcionando en la fecha acordada" se considera débil al evaluar el éxito de un proyecto de software?',
          options: [
            { id: 'a', text: 'Porque ignora calidad operativa, adopción real y beneficio esperado.' },
            { id: 'b', text: 'Porque el cronograma carece de importancia en cualquier iniciativa TI.' },
            { id: 'c', text: 'Porque prohíbe usar fechas hito dentro del acta de constitución inicial.' },
            { id: 'd', text: 'Porque los criterios de éxito solo aplican tras retirar el producto.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Medir solo "sistema funcionando" o "a tiempo" mide output y proceso, pero omite calidad, uso real y valor entregado.',
          feedbackIncorrect:
            'Revisa las diapositivas 28–30: un criterio defendible une entrega/desempeño con calidad medible, adopción y KPIs del estado futuro.',
        },
        {
          variantId: 'u1-c04-f05-v2',
          prompt:
            '¿Cuál de las siguientes formulaciones representa un criterio de éxito defendible para el módulo de citas de SaludConecta?',
          options: [
            { id: 'a', text: 'Los pacientes usarán la aplicación móvil con entusiasmo desde el primer día.' },
            { id: 'b', text: 'Reducir el trámite de 45 a 15 minutos con 99.9 por ciento de disponibilidad.' },
            { id: 'c', text: 'Completar el código fuente sin superar las reuniones previstas del comité.' },
            { id: 'd', text: 'Publicar el portal web antes de iniciar las pruebas integrales de carga.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Combina línea base, meta cuantitativa de beneficio y umbral objetivo de calidad operativa.',
          feedbackIncorrect:
            'Un criterio defendible requiere métricas claras con baseline y target verificables, no adjetivos vagos ni solo cumplimiento de código.',
        },
      ],
    },
    {
      familyId: 'u1-c04-f06',
      topicLabel: 'Rol del Project Charter frente al Business Case y Plan',
      remediationSectionId: 'u1-c04-t03',
      sourceSlides: [35, 36, 37, 41, 52],
      variants: [
        {
          variantId: 'u1-c04-f06-v1',
          prompt:
            '¿Qué distingue con mayor precisión al [[term:project_charter]] frente al [[term:business_case]] y al plan detallado del proyecto?',
          options: [
            { id: 'a', text: 'Autoriza formalmente el proyecto y otorga autoridad de alto nivel al PM.' },
            { id: 'b', text: 'Detalla todas las tareas diarias, estimaciones de horas y código fuente.' },
            { id: 'c', text: 'Reemplaza por completo el estudio de viabilidad financiera y opciones.' },
            { id: 'd', text: 'Congela los requisitos desde el primer día prohibiendo cualquier cambio.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. El Business Case justifica por qué invertir; el Charter autoriza qué, para qué y con qué autoridad; el Plan define cómo ejecutar y controlar.',
          feedbackIncorrect:
            'Revisa la diapositiva 35 y 37: el Charter no es un plan detallado ni reemplaza al Business Case; su función es autorizar y empoderar.',
        },
        {
          variantId: 'u1-c04-f06-v2',
          prompt:
            '¿Para qué sirve incluir una lista explícita de exclusiones de alto nivel dentro del [[term:project_charter]] desde la fase de iniciación?',
          options: [
            { id: 'a', text: 'Para impedir que el cliente solicite mejoras mediante control de cambios.' },
            { id: 'b', text: 'Para gobernar límites tempranos y prevenir expectativas irreales.' },
            { id: 'c', text: 'Para reducir la extensión del documento omitiendo objetivos medibles.' },
            { id: 'd', text: 'Para reemplazar la estructura de desglose del trabajo en planificación.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Como señala la diapositiva 41, las exclusiones iniciales son un mecanismo de gobernanza para alinear expectativas desde el comienzo.',
          feedbackIncorrect:
            'Declarar lo que NO se autoriza evita falsas expectativas desde la iniciación, sin sustituir la planificación posterior del alcance.',
        },
      ],
    },
    {
      familyId: 'u1-c04-f07',
      topicLabel: 'Supuestos, restricciones y autoridad Sponsor–PM',
      remediationSectionId: 'u1-c04-t03',
      sourceSlides: [44, 46, 47],
      variants: [
        {
          variantId: 'u1-c04-f07-v1',
          prompt:
            'En la iniciación de SaludConecta se registra que la API del laboratorio estará lista en octubre y que los datos clínicos no pueden salir del país. ¿Cómo se clasifican ambos enunciados?',
          options: [
            { id: 'a', text: 'El primero es un supuesto por validar y el segundo una restricción fija.' },
            { id: 'b', text: 'Ambos son supuestos opcionales que el equipo puede ignorar al diseñar.' },
            { id: 'c', text: 'El primero es una restricción legal y el segundo un objetivo de negocio.' },
            { id: 'd', text: 'Ambos constituyen entregables técnicos aprobados en pruebas de usuario.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Un supuesto se asume verdadero para planificar pero debe validarse; una restricción limita de forma obligatoria las opciones.',
          feedbackIncorrect:
            'Revisa la diapositiva 44: disponibilidad futura esperada de una API es un supuesto; una prohibición legal de residencia de datos es una restricción.',
        },
        {
          variantId: 'u1-c04-f07-v2',
          prompt:
            'Al comparar responsabilidades entre [[term:sponsor]] y Project Manager en el Charter, ¿qué corresponde propiamente al Sponsor?',
          options: [
            { id: 'a', text: 'Asignar tareas diarias de programación dentro de cada iteración del equipo.' },
            { id: 'b', text: 'Poseer el valor a largo plazo, asegurar recursos y decidir escalamientos.' },
            { id: 'c', text: 'Redactar las pruebas unitarias de aceptación técnica del módulo principal.' },
            { id: 'd', text: 'Elaborar semanalmente el registro detallado de defectos de integración.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. El Sponsor es dueño del valor, remueve barreras organizacionales y resuelve decisiones que exceden las tolerancias del PM.',
          feedbackIncorrect:
            'Revisa la diapositiva 47: el PM integra trabajo y decide dentro de tolerancias; el Sponsor posee el valor y resuelve fuera de tolerancias.',
        },
      ],
    },
    {
      familyId: 'u1-c04-f08',
      topicLabel: 'Matriz Poder–Interés y Modelo de Saliencia',
      remediationSectionId: 'u1-c04-t04',
      sourceSlides: [56, 59, 60, 61, 62],
      variants: [
        {
          variantId: 'u1-c04-f08-v1',
          prompt:
            '¿Por qué la clase advierte que la Matriz Poder–Interés puede resultar insuficiente frente a ciertos actores como un regulador sanitario?',
          options: [
            { id: 'a', text: 'Porque un regulador puede tener bajo interés diario pero alta urgencia.' },
            { id: 'b', text: 'Porque los reguladores externos quedan excluidos del registro de actores.' },
            { id: 'c', text: 'Porque el poder e interés permanecen fijos durante todo el ciclo de vida.' },
            { id: 'd', text: 'Porque la matriz solo clasifica a los integrantes internos de ingeniería.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. El Modelo de Saliencia combina Poder, Legitimidad y Urgencia para priorizar actores cuya urgencia normativa es crítica aunque su seguimiento diario sea bajo.',
          feedbackIncorrect:
            'Revisa la diapositiva 62: cuando Poder–Interés queda corto, el Modelo de Saliencia integra Poder + Legitimidad + Urgencia.',
        },
        {
          variantId: 'u1-c04-f08-v2',
          prompt:
            'Un grupo de pacientes frecuentes tiene alto interés en SaludConecta pero bajo poder formal de decisión presupuestaria. ¿Qué estrategia corresponde en la Matriz Poder–Interés?',
          options: [
            { id: 'a', text: 'Monitorear con comunicación mínima únicamente al finalizar el proyecto.' },
            { id: 'b', text: 'Mantener informado mediante demos, pilotos, preguntas frecuentes y escucha.' },
            { id: 'c', text: 'Dejar que aprueben el acta constitutiva y las tolerancias financieras.' },
            { id: 'd', text: 'Excluirlos del registro hasta después del lanzamiento en producción.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Los actores de bajo poder y alto interés como usuarios finales se mantienen informados y participando en demos, pilotos y feedback.',
          feedbackIncorrect:
            'Revisa la diapositiva 61: bajo poder + alto interés equivale a "Mantener informado" con demos, pilotos y capacitación.',
        },
      ],
    },
    {
      familyId: 'u1-c04-f09',
      topicLabel: 'Comunicación vs. Involucramiento y manejo de resistencia',
      remediationSectionId: 'u1-c04-t04',
      sourceSlides: [63, 64, 65, 66, 67, 68],
      variants: [
        {
          variantId: 'u1-c04-f09-v1',
          prompt:
            'Un jefe de admisión recibe todos los reportes semanales por correo pero sigue oponiéndose al sistema porque teme mayor carga operativa. ¿Qué principio de la Clase 4 explica esta situación?',
          options: [
            { id: 'a', text: 'Comunicar no equivale a involucrar ni transforma por sí solo el apoyo.' },
            { id: 'b', text: 'Todo [[term:stakeholder]] debe ser llevado obligatoriamente al nivel Leading.' },
            { id: 'c', text: 'La resistencia demuestra falta de capacidad técnica del usuario clínico.' },
            { id: 'd', text: 'Faltó enviar más boletines automáticos diarios con capturas de pantalla.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Un actor puede estar muy informado y aun así oponerse activamente; involucrar requiere escuchar, validar carga, cocrear y pilotar.',
          feedbackIncorrect:
            'Revisa las diapositivas 66 y 68: comunicar entrega datos, mientras que involucrar cambia comprensión, apoyo y decisiones.',
        },
        {
          variantId: 'u1-c04-f09-v2',
          prompt:
            'En la matriz de evaluación de involucramiento, varios usuarios clave están en estado Resistant y la meta del proyecto es llevarlos a Supportive. ¿Cuál es la secuencia correcta de intervención?',
          options: [
            { id: 'a', text: 'Imponer uso obligatorio desde gerencia y reportar incumplimientos semanales.' },
            { id: 'b', text: 'Escuchar, validar impacto real, cocrear el flujo, pilotar y ajustar.' },
            { id: 'c', text: 'Evitar invitarlos a las pruebas tempranas para no retrasar el diseño inicial.' },
            { id: 'd', text: 'Reemplazar al equipo operativo antes de activar el primer entorno piloto.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Tratar la resistencia como señal legítima y aplicar escuchar → validar → cocrear → pilotar → medir → ajustar construye adopción genuina.',
          feedbackIncorrect:
            'La diapositiva 68 advierte no etiquetar la resistencia como "problema del usuario", sino cocrear y validar en piloto.',
        },
      ],
    },
    {
      familyId: 'u1-c04-f10',
      topicLabel: 'Diagnóstico del caso ArriveCAN',
      remediationSectionId: 'u1-c04-case',
      sourceSlides: [2, 3, 15, 70],
      variants: [
        {
          variantId: 'u1-c04-f10-v1',
          prompt:
            'El proyecto canadiense ArriveCAN operó más de un año sin acuerdo formal entre agencias, sin costo exacto trazable y con 177 versiones con escasas pruebas. ¿Qué lección central deja sobre urgencia y gobernanza?',
          options: [
            { id: 'a', text: 'La urgencia justifica simplificar procesos, pero no eliminar [[term:accountability]].' },
            { id: 'b', text: 'En emergencias sanitarias resulta imposible documentar costos o roles.' },
            { id: 'c', text: 'Liberar muchas versiones semanales compensa la falta de pruebas formales.' },
            { id: 'd', text: 'Las decisiones contractuales corresponden al contratista técnico principal.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Como concluyó el Auditor General y resume la diapositiva 15, la urgencia permite hacer tailoring, nunca suprimir accountability, trazabilidad o gates de calidad.',
          feedbackIncorrect:
            'Revisa el caso ArriveCAN: la ausencia de acuerdo interinstitucional, baseline financiera y gates de pruebas convirtió la velocidad en crisis pública.',
        },
        {
          variantId: 'u1-c04-f10-v2',
          prompt:
            'En el análisis de interesados de ArriveCAN, los viajeros tuvieron bajo poder formal durante el desarrollo pero alto impacto posterior cuando 10,000 fueron enviados erróneamente a cuarentena. ¿Qué evidencia este fallo?',
          options: [
            { id: 'a', text: 'Solo los patrocinadores ejecutivos deben figurar en el registro inicial.' },
            { id: 'b', text: 'Ignorar a afectados sin poder formal directo genera crisis de confianza.' },
            { id: 'c', text: 'Los usuarios finales únicamente aportan valor después de cerrar contratos.' },
            { id: 'd', text: 'Un producto público no necesita criterios explícitos de calidad previa.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Quienes sufren el impacto directo del sistema aunque carezcan de voto en el comité pueden afectar la legitimidad y detonar escrutinio parlamentario y social.',
          feedbackIncorrect:
            'Revisa la diapositiva 70: viajeros y ciudadanía tenían alto impacto/poder posterior y debían protegerse mediante pruebas y trazabilidad.',
        },
      ],
    },
  ],
};

import type { ClassQuiz } from '@/types/curriculum';

export const quizU1C03: ClassQuiz = {
  classId: 'u1-c03',
  passingPercent: 80,
  sessionSize: 10,
  families: [
    {
      familyId: 'u1-c03-f01',
      topicLabel: 'Ciclo de vida, Phase Gates y ciclo de producto',
      remediationSectionId: 'u1-c03-t00',
      sourceSlides: [6, 8, 9, 10, 11],
      variants: [
        {
          variantId: 'u1-c03-f01-v1',
          prompt:
            'Entre las fases de diseño e implementación, el comité evalúa riesgos de seguridad, arquitectura y presupuesto antes de aprobar recursos. ¿Qué representa este punto?',
          options: [
            { id: 'a', text: 'Un [[term:phase_gate]] que actúa como decisión de inversión y riesgo.' },
            { id: 'b', text: 'Una reunión diaria de sincronización técnica para asignar tareas menores.' },
            { id: 'c', text: 'El cierre definitivo del producto comercial ante operaciones diarias.' },
            { id: 'd', text: 'La sustitución automática del cronograma por entregas continuas.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Un phase gate entre fases evalúa si conviene continuar, ajustar, pausar o reformular la inversión.',
          feedbackIncorrect:
            'Revisa la diapositiva 9: una compuerta entre fases no es burocracia, sino una decisión formal sobre inversión y riesgo.',
        },
        {
          variantId: 'u1-c03-f01-v2',
          prompt:
            'Al analizar el ciclo de vida de un sistema universitario, ¿qué relación existe entre el proyecto de implementación y el producto académico resultante?',
          options: [
            { id: 'a', text: 'Ambos finalizan exactamente el mismo día cuando se firma el acta inicial.' },
            { id: 'b', text: 'El producto es temporal y el proyecto dura mientras exista la universidad.' },
            { id: 'c', text: 'El proyecto cierra tras la transición y el producto sigue generando valor.' },
            { id: 'd', text: 'La incertidumbre del proyecto aumenta al máximo luego del cierre formal.' },
          ],
          correctOptionId: 'c',
          feedbackCorrect:
            'Correcto. El proyecto es temporal, mientras que el producto continúa operando y evolucionando durante años tras el cierre.',
          feedbackIncorrect:
            'Recuerda la diapositiva 10: el proyecto termina después de migrar, capacitar y transferir; el producto sigue vivo en operación.',
        },
      ],
    },
    {
      familyId: 'u1-c03-f02',
      topicLabel: 'Fases del ciclo vs. Focus Areas',
      remediationSectionId: 'u1-c03-t00',
      sourceSlides: [6, 13, 52],
      variants: [
        {
          variantId: 'u1-c03-f02-v1',
          prompt:
            'Un equipo afirma que las cinco [[term:focus_areas]] equivalen exactamente a las cinco fases del cronograma. ¿Por qué [[term:pmbok]] 8 corrige esta idea?',
          options: [
            { id: 'a', text: 'Porque las áreas de enfoque agrupan acciones de dirección que conviven en una fase.' },
            { id: 'b', text: 'Porque solo existe una fase obligatoria para todo proyecto de software moderno.' },
            { id: 'c', text: 'Porque las áreas de enfoque aplican únicamente cuando se usa enfoque predictivo.' },
            { id: 'd', text: 'Porque las fases del proyecto prohíben ejecutar monitoreo durante construcción.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Muy bien. En una sola fase como Construcción planificas, ejecutas y controlas simultáneamente mediante las Focus Areas.',
          feedbackIncorrect:
            'Revisa la diapositiva 13: las fases organizan el trabajo en el tiempo; las Focus Areas organizan las acciones de dirección.',
        },
        {
          variantId: 'u1-c03-f02-v2',
          prompt:
            'Durante la fase de Migración de datos de un sistema clínico, el gestor revisa avances, ajusta desvíos y coordina pruebas. ¿Qué muestra este comportamiento?',
          options: [
            { id: 'a', text: 'Un error metodológico porque el monitoreo solo corresponde a la fase final.' },
            { id: 'b', text: 'La interacción dinámica de múltiples [[term:focus_areas]] dentro de una fase.' },
            { id: 'c', text: 'La eliminación total del ciclo de vida en favor de un tablero sin hitos.' },
            { id: 'd', text: 'La fusión del enfoque adaptativo con la anarquía operativa del equipo.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Las Focus Areas se solapan y repiten dinámicamente dentro de cada fase del ciclo de vida.',
          feedbackIncorrect:
            'Planning, Executing y Monitoring & Controlling interactúan activamente dentro de las fases del proyecto.',
        },
      ],
    },
    {
      familyId: 'u1-c03-f03',
      topicLabel: 'Enfoque Predictivo: fit, baseline y antipatrones',
      remediationSectionId: 'u1-c03-t01',
      sourceSlides: [16, 17, 18, 19, 20, 22],
      variants: [
        {
          variantId: 'u1-c03-f03-v1',
          prompt:
            'Una entidad construye un data center físico con especificaciones eléctricas conocidas, regulación estricta y fecha contractual fija. ¿Por qué encaja un enfoque [[term:predictive]]?',
          options: [
            { id: 'a', text: 'Porque los requisitos son estables, la tecnología es conocida y cambiar es caro.' },
            { id: 'b', text: 'Porque prohíbe definir presupuestos o contratos formales antes de empezar.' },
            { id: 'c', text: 'Porque elimina la necesidad de pruebas de carga y compuertas de calidad.' },
            { id: 'd', text: 'Porque garantiza que ningún factor externo alterará el diseño inicial.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Cuando hay estabilidad de requisitos, alta trazabilidad regulatoria y alto costo del cambio tardío, el predictivo ofrece buen fit.',
          feedbackIncorrect:
            'Revisa las diapositivas 19 y 21: el enfoque predictivo brilla cuando el alcance es contratable, conocido y costoso de modificar.',
        },
        {
          variantId: 'u1-c03-f03-v2',
          prompt:
            'Un equipo congela el alcance durante diez meses pese a que los usuarios aún no saben qué reportes necesitan y rechaza cualquier ajuste. ¿Qué antipatrón predictivo comete?',
          options: [
            { id: 'a', text: 'Elaboración progresiva equilibrada mediante compuertas tempranas de diseño.' },
            { id: 'b', text: 'Confundir plan detallado con certeza congelando requisitos aún inciertos.' },
            { id: 'c', text: 'Gobernanza distribuida con cadencia continua orientada al aprendizaje.' },
            { id: 'd', text: 'Control formal contra línea base integrado con validación temprana.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Un plan puede verse muy preciso y aun así estar equivocado si congela suposiciones sin validar con usuarios.',
          feedbackIncorrect:
            'Predictivo no significa negar cambios necesarios ni congelar incertidumbre sin validación; revisar diapositivas 16 y 22.',
        },
      ],
    },
    {
      familyId: 'u1-c03-f04',
      topicLabel: 'Enfoque Adaptativo: iterativo, incremental y disciplina',
      remediationSectionId: 'u1-c03-t02',
      sourceSlides: [24, 25, 26, 27, 31],
      variants: [
        {
          variantId: 'u1-c03-f04-v1',
          prompt:
            'Un equipo construye primero un prototipo de citas, lo prueba con pacientes y lo rediseña tres veces antes de programarlo. ¿Qué describe mejor esa práctica?',
          options: [
            { id: 'a', text: 'Enfoque iterativo que refina una misma solución mediante ciclos de prueba.' },
            { id: 'b', text: 'Enfoque incremental que solo suma módulos terminados sin rediseñar nada.' },
            { id: 'c', text: 'Entrega única por gran lote al término completo de la fase contractual.' },
            { id: 'd', text: 'Planificación predictiva cerrada con especificación inamovible inicial.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Iterativo significa refinar repetidamente una solución hasta acertar; incremental agrega nuevas partes funcionales.',
          feedbackIncorrect:
            'Distingue los conceptos de la diapositiva 25: iterativo refina una solución; incremental añade piezas; adaptativo combina ambos y reprioriza.',
        },
        {
          variantId: 'u1-c03-f04-v2',
          prompt:
            'Un equipo usa sprints de dos semanas pero elimina la [[term:dod]], no planifica horizontes y evita medir adopción en usuarios. ¿En qué deriva según [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'En aprendizaje acelerado con mínima deuda técnica y máxima previsibilidad.' },
            { id: 'b', text: 'En [[term:agile_theatre]] e improvisación rápida sin control ni valor claro.' },
            { id: 'c', text: 'En gobernanza estructurada ideal para contratos públicos regulados.' },
            { id: 'd', text: 'En enfoque predictivo maduro basado en líneas base de alcance cerrado.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Adaptabilidad sin visión, priorización por valor, Definition of Done ni métricas degenera en caos rápido y teatro ágil.',
          feedbackIncorrect:
            'Revisa las diapositivas 24 y 31: en adaptativo la planificación no desaparece, sino que se vuelve más frecuente y disciplinada.',
        },
      ],
    },
    {
      familyId: 'u1-c03-f05',
      topicLabel: 'Enfoque Híbrido: patrones y errores frecuentes',
      remediationSectionId: 'u1-c03-t03',
      sourceSlides: [33, 34, 35, 36, 37, 38],
      variants: [
        {
          variantId: 'u1-c03-f05-v1',
          prompt:
            'Una clínica desarrolla su app móvil mediante sprints adaptativos, pero despliega por oleadas controladas con ventanas de cambio y [[term:rollback]]. ¿Qué patrón aplica?',
          options: [
            { id: 'a', text: 'Enfoque [[term:hybrid]] que combina desarrollo adaptativo con rollout predictivo.' },
            { id: 'b', text: 'Enfoque predictivo puro con especificación congelada desde la primera semana.' },
            { id: 'c', text: 'Improvisación informal donde cada desarrollador libera directo a producción.' },
            { id: 'd', text: 'Eliminación completa de criterios de salida antes de pasar a operaciones.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Muy bien. Combinar iteraciones adaptativas para descubrir valor con un despliegue controlado en oleadas es un patrón híbrido clásico.',
          feedbackIncorrect:
            'Revisa las diapositivas 34 y 37: híbrido asigna el enfoque adecuado a cada etapa o componente bajo un gobierno común.',
        },
        {
          variantId: 'u1-c03-f05-v2',
          prompt:
            'En un proyecto híbrido, el cronograma maestro promete fechas distintas al [[term:product_backlog]] y la PMO exige todos los formatos cascada más ceremonias ágiles. ¿Qué falla ocurre?',
          options: [
            { id: 'a', text: 'Sincronización óptima entre cadencia contractual y entrega continua.' },
            { id: 'b', text: 'Doble burocracia y dos verdades paralelas por falta de diseño híbrido.' },
            { id: 'c', text: 'Tailoring exitoso que equilibra seguridad regulatoria con autonomía.' },
            { id: 'd', text: 'Integración madura de métricas de valor sobre porcentaje de avance.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Sumar burocracia predictiva y eventos ágiles sin alinear roles, métricas y fuente única de verdad destruye el híbrido.',
          feedbackIncorrect:
            'Consulta la diapositiva 38: doble burocracia, roles contradictorios y dos verdades son errores típicos de un híbrido mal diseñado.',
        },
      ],
    },
    {
      familyId: 'u1-c03-f06',
      topicLabel: 'Criterios de selección de enfoque',
      remediationSectionId: 'u1-c03-t03',
      sourceSlides: [39, 40, 41, 42, 43],
      variants: [
        {
          variantId: 'u1-c03-f06-v1',
          prompt:
            'Una universidad lanza un asistente de IA estudiantil con hipótesis incierta de uso, riesgo de sesgo y necesidad urgente de probar en campo. ¿Qué enfoque conviene más?',
          options: [
            { id: 'a', text: 'Predictivo rígido definiendo dos años de respuestas exactas por adelantado.' },
            { id: 'b', text: 'Adaptativo o híbrido con experimentos cortos y controles éticos tempranos.' },
            { id: 'c', text: 'Entrega única masiva sin pilotos previos ni validación con estudiantes.' },
            { id: 'd', text: 'Contratación fija cerrada prohibiendo ajustar prompts durante doce meses.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. La alta incertidumbre y necesidad de feedback temprano exigen ciclos adaptativos, sumando gates éticos si hay riesgo de sesgo.',
          feedbackIncorrect:
            'Revisa el taller de la diapositiva 43: cuando la hipótesis es incierta y el feedback es crítico, conviene adaptativo o híbrido.',
        },
        {
          variantId: 'u1-c03-f06-v2',
          prompt:
            'Al decidir el enfoque de desarrollo en [[term:pmbok]] 8, ¿qué tres dimensiones de contexto deben evaluarse antes de elegir una etiqueta metodológica?',
          options: [
            { id: 'a', text: 'Únicamente la preferencia personal del programador líder y el lenguaje usado.' },
            { id: 'b', text: 'Características de entregables, perfil del proyecto y realidad organizacional.' },
            { id: 'c', text: 'Solo la moda del mercado tecnológico y el costo de licencias comerciales.' },
            { id: 'd', text: 'Exclusivamente la cantidad de pantallas gráficas del primer prototipo.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Las diapositivas 40 a 42 estructuran la selección evaluando Entregables, Proyecto y Organización.',
          feedbackIncorrect:
            'Seleccionar enfoque requiere cruzar criticidad/cambio de entregables, complejidad/riesgo del proyecto y cultura/contratos de la organización.',
        },
      ],
    },
    {
      familyId: 'u1-c03-f07',
      topicLabel: 'Cadencia de entrega, trade-offs y antipatrones',
      remediationSectionId: 'u1-c03-t04',
      sourceSlides: [45, 46, 47, 48, 49, 50],
      variants: [
        {
          variantId: 'u1-c03-f07-v1',
          prompt:
            'Un equipo técnico automatiza despliegues diarios a producción, pero el personal médico se confunde porque la interfaz cambia cada dos días sin aviso. ¿Qué error de [[term:delivery_cadence]] ocurre?',
          options: [
            { id: 'a', text: 'Entregar con mayor frecuencia de la que el usuario y operación absorben.' },
            { id: 'b', text: 'Trabajar con lotes demasiado grandes que retrasan el retorno de valor.' },
            { id: 'c', text: 'Aplicar un modelo de entrega única al final del proyecto de seis meses.' },
            { id: 'd', text: 'Exceso de coordinación entre las áreas de soporte y los usuarios finales.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. La cadencia útil depende de la capacidad real del negocio y operaciones para absorber y aprovechar el cambio.',
          feedbackIncorrect:
            'Revisa los trade-offs y antipatrones de las diapositivas 48 y 50: velocidad técnica sin capacidad de absorción operativa destruye valor.',
        },
        {
          variantId: 'u1-c03-f07-v2',
          prompt:
            'Una gerencia recibe reportes semanales del proyecto, pero solo libera versiones utilizables a clientes cada mes tras validar estabilidad. ¿Es válida esa diferencia?',
          options: [
            { id: 'a', text: 'No, porque la frecuencia de reportes debe coincidir con cada despliegue.' },
            { id: 'b', text: 'Sí, porque la cadencia de gestión y la de entrega pueden ser distintas.' },
            { id: 'c', text: 'No, porque los enfoques modernos prohíben liberar en ciclos mensuales.' },
            { id: 'd', text: 'Sí, únicamente cuando el proyecto carece de métricas de seguimiento.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Como señala la diapositiva 45, puedes monitorear semanalmente y liberar incrementos al usuario cada mes o por oleadas.',
          feedbackIncorrect:
            'Cadencia de gestión y cadencia de entrega son independientes y se diseñan según necesidad de control y absorción.',
        },
      ],
    },
    {
      familyId: 'u1-c03-f08',
      topicLabel: 'Las cinco Focus Areas de PMBOK® 8',
      remediationSectionId: 'u1-c03-t04',
      sourceSlides: [52, 53, 54, 55, 56, 57, 58, 59],
      variants: [
        {
          variantId: 'u1-c03-f08-v1',
          prompt:
            'Un gestor revisa tendencias reales, compara el avance contra la meta de valor esperada y decide activar una mitigación correctiva. ¿Qué área de enfoque ejerce?',
          options: [
            { id: 'a', text: '[[term:initiating]] al autorizar por primera vez el presupuesto del proyecto.' },
            { id: 'b', text: '[[term:closing]] al archivar contratos terminados y liberar al equipo.' },
            { id: 'c', text: '[[term:monitoring_controlling]] al observar, analizar desvíos y decidir.' },
            { id: 'd', text: '[[term:executing]] al redactar únicamente las actas iniciales del caso.' },
          ],
          correctOptionId: 'c',
          feedbackCorrect:
            'Correcto. Monitoring & Controlling sigue exactamente esa tríada: observar estado real, analizar variaciones y controlar actuando.',
          feedbackIncorrect:
            'Revisa la diapositiva 56: Observar → Analizar → Controlar define el corazón de Monitoring & Controlling.',
        },
        {
          variantId: 'u1-c03-f08-v2',
          prompt:
            'Al llegar a la recta final de un proyecto de software, ¿qué distingue a una [[term:closing]] Focus Area bien hecha frente a solo firmar un acta de recepción?',
          options: [
            { id: 'a', text: 'Aceptar resultados, transferir a operación, cerrar contratos y evaluar valor.' },
            { id: 'b', text: 'Borrar historiales técnicos antiguos para reducir espacio en la nube.' },
            { id: 'c', text: 'Congelar lecciones aprendidas hasta que inicie otro contrato distinto.' },
            { id: 'd', text: 'Omitir la transferencia a soporte dejando al equipo de desarrollo de guardia.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Closing en PMBOK® 8 incluye aceptar outcomes, transferir operación/conocimiento, cerrar contratos, archivar, aprender y evaluar valor.',
          feedbackIncorrect:
            'Consulta la diapositiva 57: terminar de verdad exige transferir a operaciones, capturar aprendizaje y verificar beneficios.',
        },
      ],
    },
    {
      familyId: 'u1-c03-f09',
      topicLabel: 'Tailoring en 4 pasos, 5 acciones y Suitability Filter',
      remediationSectionId: 'u1-c03-t05',
      sourceSlides: [62, 63, 64, 65, 66, 67],
      variants: [
        {
          variantId: 'u1-c03-f09-v1',
          prompt:
            'En su proyecto integrador, un equipo elimina reportes redundantes que nadie lee e incorpora una compuerta obligatoria de ciberseguridad. ¿Qué acciones de [[term:tailoring]] aplica?',
          options: [
            { id: 'a', text: 'Remove para quitar costo sin valor y Add para agregar rigor ante riesgo.' },
            { id: 'b', text: 'Incumplimiento normativo por no ejecutar los cuarenta procesos completos.' },
            { id: 'c', text: 'Simplificación arbitraria motivada únicamente por falta de tiempo semanal.' },
            { id: 'd', text: 'Sustitución del enfoque elegido sin registrar justificación ni trazabilidad.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Las cinco acciones de tailoring sobre procesos son Add, Modify, Remove, Blend y Align según riesgo y valor.',
          feedbackIncorrect:
            'Revisa la diapositiva 65: Remove quita desperdicio sin valor y Add refuerza controles donde el riesgo o la regulación lo exigen.',
        },
        {
          variantId: 'u1-c03-f09-v2',
          prompt:
            'Según el proceso de [[term:tailoring]] en cuatro pasos de [[term:pmbok]] 8, ¿qué ocurre después de seleccionar el enfoque y adaptarlo a organización y proyecto?',
          options: [
            { id: 'a', text: 'Se prohíbe modificar cualquier proceso hasta el cierre definitivo.' },
            { id: 'b', text: 'Se aplica mejora continua inspeccionando y reajustando en marcha.' },
            { id: 'c', text: 'Se archiva el filtro de idoneidad porque solo sirve en la semana uno.' },
            { id: 'd', text: 'Se delegan todas las decisiones de proceso exclusivamente a compras.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. El paso 4 del tailoring exige inspeccionar, aprender y adaptar continuamente mientras evoluciona el proyecto.',
          feedbackIncorrect:
            'Revisa la diapositiva 64: el tailoring no termina al inicio; el paso 4 obliga a mejorar y ajustar durante toda la ejecución.',
        },
      ],
    },
    {
      familyId: 'u1-c03-f10',
      topicLabel: 'Caso real FBI Virtual Case File → Sentinel',
      remediationSectionId: 'u1-c03-case',
      sourceSlides: [2, 3, 60],
      variants: [
        {
          variantId: 'u1-c03-f10-v1',
          prompt:
            'Tras perder US$170 millones en Virtual Case File y sufrir sobrecostos en Sentinel inicial, el FBI asumió gestión directa y adoptó ciclos ágiles en 2010. ¿Cuál es la lección clave?',
          options: [
            { id: 'a', text: 'La metodología ágil garantiza éxito automático sin necesidad de gobernanza.' },
            { id: 'b', text: 'El enfoque debe encajar con contexto, control de requisitos y gobernanza.' },
            { id: 'c', text: 'Los proyectos estatales grandes evitan involucrar usuarios finales operativos.' },
            { id: 'd', text: 'Abandonar el proyecto cada cinco años resuelve los problemas de alcance.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Como enfatiza la diapositiva 2, la lección no es que ágil gana siempre, sino que enfoque, contexto y gobernanza directa deben alinearse.',
          feedbackIncorrect:
            'Revisa el caso FBI VCF/Sentinel: el giro de 2010 combinó gobierno directo del FBI con planificación corta, incrementos y monitoreo activo.',
        },
        {
          variantId: 'u1-c03-f10-v2',
          prompt:
            'Al comparar FBI Virtual Case File con la etapa final de Sentinel, ¿qué cambio concreto en las [[term:focus_areas]] permitió completar el despliegue en julio de 2012?',
          options: [
            { id: 'a', text: 'Eliminar por completo el monitoreo de riesgos para acelerar entregas.' },
            { id: 'b', text: 'Pasar a ciclos cortos de priorización, incrementos probados y oversight.' },
            { id: 'c', text: 'Delegar toda supervisión gerencial en contratistas externos sin control.' },
            { id: 'd', text: 'Postergar todas las pruebas con agentes reales hasta después de la entrega.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. La tabla de la diapositiva 60 muestra cómo gobernanza directa, priorización corta, incrementos frecuentes y monitoreo permitieron completar Sentinel.',
          feedbackIncorrect:
            'Revisa la diapositiva 60: VCF falló por requisitos débiles, larga espera y supervisión débil; Sentinel corrigió gobernanza, Planning, Executing y M&C.',
        },
      ],
    },
  ],
};

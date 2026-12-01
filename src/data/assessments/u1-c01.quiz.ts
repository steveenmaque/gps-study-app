import type { ClassQuiz } from '@/types/curriculum';

export const quizU1C01: ClassQuiz = {
  classId: 'u1-c01',
  passingPercent: 80,
  sessionSize: 10,
  families: [
    {
      familyId: 'u1-c01-f01',
      topicLabel: 'Definición de proyecto (T-U-V)',
      remediationSectionId: 'u1-c01-t01',
      sourceSlides: [10],
      variants: [
        {
          variantId: 'u1-c01-f01-v1',
          prompt:
            'Una clínica desea implementar telemedicina por primera vez con plazo de seis meses. ¿Qué rasgos definen esa iniciativa como proyecto según [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'Es temporal, ocurre en un contexto único y crea valor.' },
            { id: 'b', text: 'Es una rutina repetitiva sin fecha de cierre para sostener la clínica.' },
            { id: 'c', text: 'Consiste únicamente en comprar licencias comerciales sin cambiar procesos.' },
            { id: 'd', text: 'Equivale al soporte diario continuo aplicado tras el despliegue técnico.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. PMBOK® 8 define un proyecto por tres pilares: temporalidad, contexto único y propósito de crear valor.',
          feedbackIncorrect:
            'Revisa el Tema 1: lo repetitivo y sin fin definido describe operaciones, no un proyecto.',
        },
        {
          variantId: 'u1-c01-f01-v2',
          prompt:
            'Dos bancos instalan el mismo [[term:erp]] en años distintos. ¿Por qué cada iniciativa sigue considerándose un proyecto distinto?',
          options: [
            { id: 'a', text: 'Porque el proveedor reescribe desde cero todo el código fuente base en cada contrato.' },
            { id: 'b', text: 'Porque cada entidad tiene metas, riesgos y entorno único.' },
            { id: 'c', text: 'Porque ningún proyecto financiero puede superar doce meses continuos de trabajo.' },
            { id: 'd', text: 'Porque la instalación de software empresarial carece de cierre administrativo formal.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Aunque la tecnología base sea similar, metas, interesados, cultura y riesgos hacen único cada contexto.',
          feedbackIncorrect:
            'Recuerda el pilar de Contexto Único: incluso usando el mismo software, el entorno y los interesados cambian por completo.',
        },
      ],
    },
    {
      familyId: 'u1-c01-f02',
      topicLabel: 'Proyecto vs. Operaciones vs. Producto',
      remediationSectionId: 'u1-c01-t01',
      sourceSlides: [11, 12, 16],
      variants: [
        {
          variantId: 'u1-c01-f02-v1',
          prompt:
            'En una universidad, la plataforma académica funciona diez años y atraviesa una creación inicial, dos rediseños y un retiro futuro. ¿Qué es la plataforma?',
          options: [
            { id: 'a', text: 'Un proyecto único de diez años que permanece abierto hasta su retiro.' },
            { id: 'b', text: 'Un producto vivo que atraviesa varios proyectos temporales.' },
            { id: 'c', text: 'Una operación aislada que impide ejecutar proyectos de mejora posteriores.' },
            { id: 'd', text: 'Un portafolio financiero dirigido directamente por la mesa de ayuda diaria.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Bien hecho. Un producto permanece en el tiempo y es creado, mejorado o retirado mediante sucesivos proyectos temporales.',
          feedbackIncorrect:
            'Proyecto y producto no son sinónimos: el proyecto termina tras crear o mejorar el producto; el producto continúa.',
        },
        {
          variantId: 'u1-c01-f02-v2',
          prompt:
            'Un equipo atiende tickets diarios de soporte y aplica parches rutinarios para sostener el sistema de citas. ¿Cómo clasifica esto [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'Como proyecto continuo porque involucra ingenieros de software especializados.' },
            { id: 'b', text: 'Como programa táctico de mejoras trimestrales independientes entre sí.' },
            { id: 'c', text: 'Como operaciones continuas que sostienen el producto.' },
            { id: 'd', text: 'Como fase final obligatoria de un proyecto antes de su cierre definitivo.' },
          ],
          correctOptionId: 'c',
          feedbackCorrect:
            'Correcto. Las tareas repetitivas y continuas que sostienen el servicio diario corresponden a operaciones.',
          feedbackIncorrect:
            'Las operaciones no tienen fecha de cierre programada ni producen un cambio único: operan y sostienen el producto.',
        },
      ],
    },
    {
      familyId: 'u1-c01-f03',
      topicLabel: 'Programa vs. Portafolio',
      remediationSectionId: 'u1-c01-t01',
      sourceSlides: [13, 14, 15, 16],
      variants: [
        {
          variantId: 'u1-c01-f03-v1',
          prompt:
            'Rectorado evalúa veinte iniciativas de tecnología, asigna presupuesto anual, acelera tres y cancela dos que perdieron sentido. ¿Qué gestión ejerce?',
          options: [
            { id: 'a', text: 'Gestión de portafolio alineada con estrategia y valor.' },
            { id: 'b', text: 'Gestión de programa técnico para unificar bases de datos administrativas.' },
            { id: 'c', text: 'Operación continua de infraestructura para mantener servidores institucionales.' },
            { id: 'd', text: 'Ejecución de un proyecto grande dividido en fases secuenciales clásicas.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Priorizar, balancear, financiar y cancelar iniciativas según estrategia es la función central del portafolio.',
          feedbackIncorrect:
            'No confundas programa con portafolio: el portafolio gobierna y selecciona inversiones para alinear con la estrategia.',
        },
        {
          variantId: 'u1-c01-f03-v2',
          prompt:
            'Tres proyectos (ERP financiero, analítica académica y red [[term:sase]]) se dirigen de forma coordinada porque juntos habilitan reportes en vivo. ¿Qué forman?',
          options: [
            { id: 'a', text: 'Un portafolio operativo de mantenimiento rutinario institucional anual.' },
            { id: 'b', text: 'Un programa para lograr beneficios adicionales conjuntos.' },
            { id: 'c', text: 'Un producto único sin fecha de inicio ni entregables concretos definidos.' },
            { id: 'd', text: 'Tres proyectos independientes gestionados sin coordinación ni dependencias mutuas.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Un programa coordina proyectos relacionados para lograr beneficios que no existirían por separado.',
          feedbackIncorrect:
            'Cuando proyectos relacionados requieren coordinación para desbloquear un beneficio conjunto, conforman un programa.',
        },
      ],
    },
    {
      familyId: 'u1-c01-f04',
      topicLabel: 'Cadena Output → Outcome → Benefit → Value',
      remediationSectionId: 'u1-c01-t02',
      sourceSlides: [18, 50],
      variants: [
        {
          variantId: 'u1-c01-f04-v1',
          prompt:
            'Un equipo entrega un módulo web de matrícula, los alumnos lo usan desde casa y las colas presenciales caen 70 %. ¿Qué representa el cambio de hábito al reservar?',
          options: [
            { id: 'a', text: 'Representa el [[term:output]] tangible generado por el equipo técnico.' },
            { id: 'b', text: 'Representa el [[term:outcome]] observable tras usar el módulo.' },
            { id: 'c', text: 'Representa el costo operativo oculto de la mesa de ayuda tecnológica.' },
            { id: 'd', text: 'Representa el portafolio institucional de transformación digital universitaria.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Muy bien. El módulo web es el output; que los estudiantes cambien su conducta y reserven en línea es el outcome.',
          feedbackIncorrect:
            'Distingue artefacto de cambio: el software instalado es Output; el cambio observable en la práctica es Outcome.',
        },
        {
          variantId: 'u1-c01-f04-v2',
          prompt:
            'Si un hospital instala historia clínica digital, ¿qué enunciado describe correctamente el [[term:benefit]] frente al [[term:output]]?',
          options: [
            { id: 'a', text: 'El sistema instalado en servidores propios equivale al beneficio final esperado.' },
            { id: 'b', text: 'La compra de tabletas médicas resume todo el cambio organizacional esperado.' },
            { id: 'c', text: 'Reducir 35 % la espera médica refleja ganancia positiva.' },
            { id: 'd', text: 'El manual técnico redactado equivale al valor neto percibido por pacientes.' },
          ],
          correctOptionId: 'c',
          feedbackCorrect:
            'Exacto. El beneficio es la ganancia positiva y medible (35 % menos espera), distinta del entregable técnico.',
          feedbackIncorrect:
            'Servidores, tabletas o manuales son Outputs (entregables), mientras que la ganancia medible es el Benefit.',
        },
      ],
    },
    {
      familyId: 'u1-c01-f05',
      topicLabel: 'Disbeneficios y relatividad del valor',
      remediationSectionId: 'u1-c01-t02',
      sourceSlides: [19, 20],
      variants: [
        {
          variantId: 'u1-c01-f05-v1',
          prompt:
            'Al automatizar facturas se ahorra papel, pero el equipo contable sufre sobrecarga operativa y dependencia de un proveedor. ¿Cómo se llaman esos efectos negativos?',
          options: [
            { id: 'a', text: 'Son [[term:disbenefit]] que reducen el valor neto.' },
            { id: 'b', text: 'Son errores menores ajenos a la evaluación de entrega de valor.' },
            { id: 'c', text: 'Son hitos formales de cierre dentro del acta constitutiva inicial.' },
            { id: 'd', text: 'Son entregas parciales propias de un producto mínimo viable temprano.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. PMBOK® 8 reconoce que un cambio genera beneficios y disbeneficios; el valor neto pondera ambos.',
          feedbackIncorrect:
            'Los efectos colaterales negativos percibidos por interesados se denominan disbeneficios y restan al valor neto.',
        },
        {
          variantId: 'u1-c01-f05-v2',
          prompt:
            'Un portal médico entrega gran rapidez al paciente, pero genera alta complejidad de mantenimiento para TI. ¿Qué principio de valor ilustra este caso?',
          options: [
            { id: 'a', text: 'El valor resulta idéntico y fijo para todos los actores de la organización.' },
            { id: 'b', text: 'El valor cambia según la perspectiva de cada interesado.' },
            { id: 'c', text: 'Solo importa la apreciación financiera declarada por el [[term:sponsor]] ejecutivo.' },
            { id: 'd', text: 'La calidad técnica del código anula cualquier impacto operativo en usuarios.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Cada grupo (usuario, sponsor, TI, organización, sociedad) percibe el valor desde sus propias prioridades.',
          feedbackIncorrect:
            'El valor es subjetivo y multidimensional: lo que beneficia al usuario puede suponer carga o riesgo para TI.',
        },
      ],
    },
    {
      familyId: 'u1-c01-f06',
      topicLabel: 'Éxito bidimensional del proyecto',
      remediationSectionId: 'u1-c01-t02',
      sourceSlides: [4, 21, 22, 23],
      variants: [
        {
          variantId: 'u1-c01-f06-v1',
          prompt:
            'Una app corporativa terminó en la fecha exacta y sin gastar un sol de más, pero casi ningún empleado la utiliza. ¿Cómo evalúa su éxito [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'Exitoso por completo al respetar alcance, costo y cronograma inicial.' },
            { id: 'b', text: 'Eficiente en proceso, insuficiente en valor.' },
            { id: 'c', text: 'Irrelevante para evaluación porque las operaciones deben imponer su uso.' },
            { id: 'd', text: 'Fallido en gestión interna aunque haya generado alto retorno organizacional.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Cumplir tiempo y costo mide eficacia del proceso, pero sin adopción ni valor falta la dimensión de resultados.',
          feedbackIncorrect:
            'PMBOK® 8 separa dos dimensiones: Proceso de Gestión y Resultados/Valor. Ser eficiente no garantiza éxito de valor.',
        },
        {
          variantId: 'u1-c01-f06-v2',
          prompt:
            'Según la definición práctica vista en clase, ¿qué busca la dirección de proyectos al mover la organización del estado actual al futuro?',
          options: [
            { id: 'a', text: 'Completar la mayor cantidad posible de plantillas documentales administrativas.' },
            { id: 'b', text: 'Alinear, organizar, anticipar y aprender para entregar valor.' },
            { id: 'c', text: 'Congelar los requisitos al inicio evitando cualquier ajuste futuro.' },
            { id: 'd', text: 'Reemplazar a las áreas operativas asumiendo el soporte técnico permanente.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Muy bien. Dirigir proyectos no es llenar documentos sino gobernar decisiones mediante alinear, organizar, anticipar y aprender.',
          feedbackIncorrect:
            'Revisa las diapositivas 22–23: la gestión busca un cambio gobernado, medible y orientado a valor, no papeleo rígido.',
        },
      ],
    },
    {
      familyId: 'u1-c01-f07',
      topicLabel: 'Evolución PMBOK® 6 → 7 → 8',
      remediationSectionId: 'u1-c01-t03',
      sourceSlides: [25, 26, 27, 28, 29, 30, 31, 32, 34],
      variants: [
        {
          variantId: 'u1-c01-f07-v1',
          prompt:
            '¿Qué distingue estructuralmente a [[term:pmbok]] 8 (2025) frente a las ediciones 6 y 7?',
          options: [
            { id: 'a', text: 'Elimina los procesos por completo y conserva doce principios abstractos.' },
            { id: 'b', text: 'Retoma cuarenta y nueve procesos rígidos en diez áreas obligatorias.' },
            { id: 'c', text: 'Integra 6 principios, 5 [[term:focus_areas]], 7 dominios y 40 procesos.' },
            { id: 'd', text: 'Sustituye la gestión de riesgos por reportes semanales de programación.' },
          ],
          correctOptionId: 'c',
          feedbackCorrect:
            'Exacto. La clave 6·5·7·40 sintetiza cómo PMBOK® 8 une mentalidad de valor con operatividad adaptable.',
          feedbackIncorrect:
            'Recuerda la comparativa: PMBOK 6 tenía 49 procesos; PMBOK 7 tenía 12 principios y 8 dominios; PMBOK 8 integra 6·5·7·40.',
        },
        {
          variantId: 'u1-c01-f07-v2',
          prompt:
            '¿Cómo cambia la pregunta central del profesional al pasar de [[term:pmbok]] 6 hacia [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'Pasa a integrar principio, foco, dominio y proceso al contexto.' },
            { id: 'b', text: 'Pasa de evaluar valor percibido a memorizar entradas y salidas obligatorias.' },
            { id: 'c', text: 'Pasa de adaptar el marco al proyecto a exigir cumplimiento uniforme rígido.' },
            { id: 'd', text: 'Pasa de coordinar interesados a delegar toda decisión en herramientas automáticas.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Evoluciona de proceso-céntrico (ed. 6) y principio-céntrico (ed. 7) a integrado y adaptable al contexto (ed. 8).',
          feedbackIncorrect:
            'En la diapositiva 30 se contrasta el cambio: PMBOK® 8 combina principios, áreas de enfoque, dominios y procesos según contexto.',
        },
      ],
    },
    {
      familyId: 'u1-c01-f08',
      topicLabel: 'The Standard, The Guide y Tailoring',
      remediationSectionId: 'u1-c01-t03',
      sourceSlides: [35, 36, 37, 40, 41, 42],
      variants: [
        {
          variantId: 'u1-c01-f08-v1',
          prompt:
            'Dentro de [[term:pmbok]] 8, ¿qué diferencia funcional existe entre [[term:standard]] y [[term:guide]]?',
          options: [
            { id: 'a', text: 'Uno fija el marco rector y el otro la aplicación práctica.' },
            { id: 'b', text: 'El primero aplica a software ágil y el segundo exclusivamente a obras civiles.' },
            { id: 'c', text: 'El primero lista cuarenta técnicas y el segundo resume casos legales.' },
            { id: 'd', text: 'Ambos textos repiten exactamente los mismos capítulos con distinto título.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Muy bien. The Standard establece fundamentos, valor, principios y ciclos; The Guide desarrolla dominios, 40 procesos, tailoring y técnicas.',
          feedbackIncorrect:
            'Revisa las diapositivas 35–37: Standard es el marco rector normativo y Guide aporta la caja práctica de dominios y procesos.',
        },
        {
          variantId: 'u1-c01-f08-v2',
          prompt:
            'Un equipo pequeño de software quiere aplicar [[term:tailoring]] bajo [[term:pmbok]] 8. ¿Cuál es el criterio correcto?',
          options: [
            { id: 'a', text: 'Ejecutar los cuarenta procesos completos para demostrar rigor documental.' },
            { id: 'b', text: 'Omitir toda planificación formal para ganar velocidad inicial sin control.' },
            { id: 'c', text: 'Seleccionar enfoque, adaptar a organización y proyecto, y mejorar.' },
            { id: 'd', text: 'Copiar exactamente los artefactos usados por otra empresa distinta.' },
          ],
          correctOptionId: 'c',
          feedbackCorrect:
            'Correcto. El objetivo no es usar todo el PMBOK, sino adaptar en 4 pasos para gobernar decisiones y proteger el valor.',
          feedbackIncorrect:
            'El Tailoring evita tanto la burocracia rígida como el caos sin control: adapta al contexto organizacional y del proyecto.',
        },
      ],
    },
    {
      familyId: 'u1-c01-f09',
      topicLabel: 'Sistema para la entrega de valor y Feedback',
      remediationSectionId: 'u1-c01-t04',
      sourceSlides: [44, 45, 46, 47, 50],
      variants: [
        {
          variantId: 'u1-c01-f09-v1',
          prompt:
            '¿Por qué el Sistema para la Entrega de Valor funciona como un circuito con [[term:feedback]] y no como una línea de un solo sentido?',
          options: [
            { id: 'a', text: 'Permite ajustar rumbo si el trabajo dejó de crear valor.' },
            { id: 'b', text: 'Obliga a repetir el acta constitutiva completa cada semana del año.' },
            { id: 'c', text: 'Impide que factores externos influyan sobre la estrategia inicial.' },
            { id: 'd', text: 'Reemplaza la gestión de portafolio mediante encuestas anónimas simples.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Como advierte la diapositiva 45, sin feedback el sistema puede seguir ejecutando trabajo perfecto que ya no crea valor.',
          feedbackIncorrect:
            'El circuito cerrado conecta Valor → Feedback/Información/Ajustes → Estrategia e Iniciativas para corregir desviaciones a tiempo.',
        },
        {
          variantId: 'u1-c01-f09-v2',
          prompt:
            'Al bosquejar un Mapa de Valor para el proyecto integrador, ¿qué regla es indispensable según la clase?',
          options: [
            { id: 'a', text: 'Enumerar todas las pantallas programadas sin indicar impacto operativo real.' },
            { id: 'b', text: 'Trazar cadena causal, beneficio medible y perspectiva de actor.' },
            { id: 'c', text: 'Garantizar que todo beneficio se exprese únicamente en dólares netos.' },
            { id: 'd', text: 'Excluir factores del entorno externo para simplificar la presentación final.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Las 3 reglas de la diapositiva 50 exigen cadena causal, beneficio observable/medible y perspectiva de interesado.',
          feedbackIncorrect:
            'Una lista de entregables no es un Mapa de Valor: debe mostrar la cadena causal hasta un beneficio medible para alguien concreto.',
        },
      ],
    },
    {
      familyId: 'u1-c01-f10',
      topicLabel: 'Diagnóstico del caso Birmingham ERP',
      remediationSectionId: 'u1-c01-case',
      sourceSlides: [2, 3, 48],
      variants: [
        {
          variantId: 'u1-c01-f10-v1',
          prompt:
            'En el caso Birmingham City Council, el [[term:golive]] del [[term:erp]] expuso fallas en nómina, datos, pruebas y adopción. ¿Qué enseña desde [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'El software falló exclusivamente por errores de sintaxis en el código fuente.' },
            { id: 'b', text: 'Si fallan gobierno, calidad y cambio, el riesgo excede lo técnico.' },
            { id: 'c', text: 'Un contrato con proveedor reconocido garantiza el éxito sin supervisión.' },
            { id: 'd', text: 'Las pruebas integrales pueden posponerse hasta después de salir en vivo.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Birmingham demostró que el sistema completo (gobernanza, calidad, riesgo, interesados, cambio y valor) debe estar listo.',
          feedbackIncorrect:
            'Revisa el bloque final del caso Birmingham: reducir una crisis organizacional a "problema técnico" oculta fallas de gobierno y valor.',
        },
        {
          variantId: 'u1-c01-f10-v2',
          prompt:
            'Al analizar Birmingham con las 6 lentes, ¿qué pregunta corresponde directamente a la lente de Gobernanza?',
          options: [
            { id: 'a', text: '¿Qué funcionalidades visuales preferían los ciudadanos en el portal público?' },
            { id: 'b', text: '¿Quién tiene autoridad para decidir y quién responde?' },
            { id: 'c', text: '¿Qué lenguaje de programación ofrecía menor latencia en los servidores?' },
            { id: 'd', text: '¿Cuántos manuales impresos se repartieron tras declararse la crisis?' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. La lente de Gobernanza evalúa derechos de decisión, rendición de cuentas y escalamiento oportuno.',
          feedbackIncorrect:
            'Cada lente tiene un foco preciso: Gobernanza responde a "¿Quién decide? ¿Quién responde?".',
        },
      ],
    },
  ],
};

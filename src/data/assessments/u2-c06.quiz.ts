import type { ClassQuiz } from '@/types/curriculum';

export const quizU2C06: ClassQuiz = {
  classId: 'u2-c06',
  passingPercent: 80,
  sessionSize: 10,
  families: [
    {
      familyId: 'u2-c06-f01',
      topicLabel: 'Modelo de cronograma, Schedule Management Plan y Data Date',
      remediationSectionId: 'u2-c06-t00',
      sourceSlides: [4, 8, 9, 10, 35],
      variants: [
        {
          variantId: 'u2-c06-f01-v1',
          prompt:
            'Un jefe de proyecto coloca fechas límite directamente sobre los paquetes de la EDT sin secuenciar actividades ni revisar disponibilidad de ingenieros. ¿Qué principio de la Clase 6 ignora?',
          options: [
            { id: 'a', text: 'El cronograma es un modelo y las fechas salen de red y recursos.' },
            { id: 'b', text: 'La EDT contiene por defecto todas las holguras y calendarios reales.' },
            { id: 'c', text: 'Las fechas comerciales fijan automáticamente la capacidad efectiva.' },
            { id: 'd', text: 'El diagrama de red resulta innecesario en proyectos de software.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Como enfatiza la diapositiva 10, el cronograma es un modelo: las fechas son una salida de dependencias, duraciones y recursos, nunca el punto de partida.',
          feedbackIncorrect:
            'Revisa la regla de oro de modelado: poner fechas directo sobre la EDT sin dependencias ni capacidad genera cronogramas irreales.',
        },
        {
          variantId: 'u2-c06-f01-v2',
          prompt:
            'En el control semanal de SaludConecta, cada área reporta avances de días distintos: desarrollo al martes, QA al jueves y soporte al viernes. ¿Qué concepto resuelve esta inconsistencia?',
          options: [
            { id: 'a', text: 'Fijar una [[term:data_date]] única que separe pasado real y pronóstico.' },
            { id: 'b', text: 'Eliminar el registro de duración restante en todas las tareas activas.' },
            { id: 'c', text: 'Aumentar el número de hitos decorativos de cero días en el tablero.' },
            { id: 'd', text: 'Reemplazar el control semanal por una reunión única al cierre final.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Sin una Data Date consistente, los reportes mezclan datos de momentos distintos y destruyen la credibilidad del forecast.',
          feedbackIncorrect:
            'Revisa la diapositiva 35: la Data Date define "el ahora" del proyecto para separar progreso real de duración remanente.',
        },
      ],
    },
    {
      familyId: 'u2-c06-f02',
      topicLabel: 'Dependencias PDM, Lead y Lag',
      remediationSectionId: 'u2-c06-t01',
      sourceSlides: [12, 13, 14],
      variants: [
        {
          variantId: 'u2-c06-f02-v1',
          prompt:
            'En SaludConecta, las pruebas de integración no pueden iniciar antes de desplegar la API por imposibilidad técnica, y además esperan un certificado emitido por el ministerio. ¿Cómo se clasifican ambas dependencias?',
          options: [
            { id: 'a', text: 'La primera es obligatoria e interna y la segunda es externa.' },
            { id: 'b', text: 'Ambas son dependencias discrecionales elegidas por el equipo técnico.' },
            { id: 'c', text: 'La primera es externa y la segunda es discrecional sin impacto.' },
            { id: 'd', text: 'Ambas son relaciones Start-to-Finish exclusivas de contratos fijos.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Probar tras implementar es inherente al trabajo e interno; esperar un certificado de un ente externo fuera del proyecto es dependencia externa.',
          feedbackIncorrect:
            'Revisa la diapositiva 12: Mandatory es inherente al trabajo, Discretionary es preferencia, External viene de fuera del proyecto e Internal es entre tareas propias.',
        },
        {
          variantId: 'u2-c06-f02-v2',
          prompt:
            'Un planificador introduce un retraso FS más cinco días entre desarrollo y despliegue para cubrir el tiempo de una auditoría de seguridad sin crear la tarea. ¿Por qué esto es una mala práctica?',
          options: [
            { id: 'a', text: 'Porque oculta trabajo real en un Lag sin dueño ni seguimiento.' },
            { id: 'b', text: 'Porque el método [[term:pdm]] prohíbe aplicar tiempos de espera técnicos.' },
            { id: 'c', text: 'Porque todo Lead negativo convierte la ruta crítica en holgura libre.' },
            { id: 'd', text: 'Porque la auditoría debe ejecutarse después de salir a producción.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Como advierte la diapositiva 14, los Lags son para esperas técnicas pasivas; si existe trabajo real debe modelarse como actividad con responsable.',
          feedbackIncorrect:
            'No uses Lags para esconder trabajo real: si alguien debe ejecutar o aprobar algo, créalo como actividad visible en la red.',
        },
      ],
    },
    {
      familyId: 'u2-c06-f03',
      topicLabel: 'Esfuerzo vs. Duración, PERT y Pronóstico Probabilístico',
      remediationSectionId: 'u2-c06-t01',
      sourceSlides: [16, 17, 18, 19],
      variants: [
        {
          variantId: 'u2-c06-f03-v1',
          prompt:
            'Una tarea requiere cuarenta horas de esfuerzo. El gerente asume que asignando cinco desarrolladores terminará exactamente en un día laboral. ¿Qué error conceptual comete?',
          options: [
            { id: 'a', text: 'Confunde esfuerzo con duración ignorando coordinación y calendarios.' },
            { id: 'b', text: 'Aplica correctamente la estimación paramétrica de tres puntos.' },
            { id: 'c', text: 'Reduce la complejidad de comunicación al sumar más programadores.' },
            { id: 'd', text: 'Elimina las dependencias obligatorias mediante mayor capacidad nominal.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. 40 horas-persona de esfuerzo no equivalen a 1 día con 5 personas; en software importan calendarios, onboarding, dependencias y coordinación.',
          feedbackIncorrect:
            'Revisa la diapositiva 16: Esfuerzo son unidades de trabajo humano y Duración son períodos calendario reales considerando restricciones.',
        },
        {
          variantId: 'u2-c06-f03-v2',
          prompt:
            'Al estimar una migración con [[term:pert]], el equipo obtiene Optimista 4 días, Más probable 7 días y Pesimista 13 días; luego simula con [[term:monte_carlo]] obteniendo P50 y P85. ¿Qué fecha conviene comprometer externamente?',
          options: [
            { id: 'a', text: 'La media PERT de 7.5 días junto con el escenario P85 de confianza.' },
            { id: 'b', text: 'El estimado optimista de cuatro días para presionar al equipo técnico.' },
            { id: 'c', text: 'El valor P50 porque garantiza cien por ciento de certeza en la entrega.' },
            { id: 'd', text: 'La suma directa de los tres puntos dividida entre diez iteraciones.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. La media PERT es (4 + 4×7 + 13)/6 = 7.5 días, y P85 ofrece mayor confianza probabilística para compromisos externos que P50.',
          feedbackIncorrect:
            'Revisa las diapositivas 18–19: P50 solo da 50 % de probabilidad de cumplimiento; P85 protege compromisos externos frente a la incertidumbre.',
        },
      ],
    },
    {
      familyId: 'u2-c06-f04',
      topicLabel: 'Cálculo CPM: Forward Pass, Backward Pass y Holgura',
      remediationSectionId: 'u2-c06-t02',
      sourceSlides: [22, 23, 24, 25, 38],
      variants: [
        {
          variantId: 'u2-c06-f04-v1',
          prompt:
            'En la red de plataforma digital con A de 3 días, B de 4 días tras A, C de 5 días tras A, D de 6 días tras B y C, E de 5 días tras C, y F de 4 días tras D y E, ¿cuál es la ruta crítica y la holgura de B?',
          options: [
            { id: 'a', text: 'Ruta A, C, D y F con 18 días totales y [[term:float]] de un día en B.' },
            { id: 'b', text: 'Ruta A, B, D y F con 17 días totales y holgura cero en B y E.' },
            { id: 'c', text: 'Ruta A, C, E y F con 17 días totales y holgura de tres días en D.' },
            { id: 'd', text: 'Ruta A, C, D y F con 27 días sumando todas las actividades juntas.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Las rutas miden 17, 18 y 17 días: la ruta crítica A–C–D–F fija 18 días y B tiene holgura total de 1 día.',
          feedbackIncorrect:
            'Revisa el cálculo de las diapositivas 23–25: B va de ES=4 a EF=7, pero su sucesora D no puede iniciar hasta día 9 porque espera a C (EF=8), dejando Float=1.',
        },
        {
          variantId: 'u2-c06-f04-v2',
          prompt:
            'En la red de autenticación de SaludConecta con A de 2d, B de 4d tras A, C de 5d tras A, D de 3d tras B, E de 4d tras B, C y D, y F de 2d tras E, ¿qué ocurre si la actividad C se retrasa tres días adicionales?',
          options: [
            { id: 'a', text: 'C pasa a duración ocho, cambia la ruta crítica y extiende el total a 16d.' },
            { id: 'b', text: 'La holgura de dos días absorbe los tres días manteniendo quince días.' },
            { id: 'c', text: 'La ruta A, B, D, E y F sigue siendo única crítica con quince días.' },
            { id: 'd', text: 'La actividad D reduce automáticamente su duración para compensar a C.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Inicialmente A–B–D–E–F = 15d y A–C–E–F = 13d (float de C = 2d). Al retrasarse +3d, A–C–E–F sube a 16d y se convierte en la nueva ruta crítica.',
          feedbackIncorrect:
            'Calcula la Práctica 1 de la diapositiva 38: C solo tenía 2 días de holgura; un retraso de 3 días supera la holgura y mueve la fecha final a 16 días.',
        },
      ],
    },
    {
      familyId: 'u2-c06-f05',
      topicLabel: 'Critical Path Drag y Compresión (Crashing vs. Fast Tracking)',
      remediationSectionId: 'u2-c06-t02',
      sourceSlides: [26, 27, 28],
      variants: [
        {
          variantId: 'u2-c06-f05-v1',
          prompt:
            'Un PM quiere acortar la fecha final de SaludConecta y decide pagar horas extra en una actividad no crítica que posee cuatro días de holgura. ¿Qué efecto tendrá sobre la fecha de entrega?',
          options: [
            { id: 'a', text: 'Aumentará el costo sin reducir ni un día la duración mínima total.' },
            { id: 'b', text: 'Acortará exactamente cuatro días la ruta crítica de manera automática.' },
            { id: 'c', text: 'Eliminará la necesidad de gestionar riesgos en actividades críticas.' },
            { id: 'd', text: 'Convertirá la tarea acelerada en el nuevo cuello de botella principal.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Como recalca la diapositiva 28, solo comprimir actividades en la ruta crítica reduce la fecha final.',
          feedbackIncorrect:
            'Invertir en acelerar una tarea con holgura gasta presupuesto sin mover el final del proyecto; debes enfocarte en actividades con Critical Path Drag > 0.',
        },
        {
          variantId: 'u2-c06-f05-v2',
          prompt:
            'Para recuperar atraso en la ruta crítica sin contratar personal adicional, el equipo inicia pruebas de aceptación mientras aún termina de codificar módulos críticos. ¿Qué técnica aplica y qué riesgo asume?',
          options: [
            { id: 'a', text: 'Aplica [[term:fast_tracking]] asumiendo riesgo de retrabajo e integración.' },
            { id: 'b', text: 'Aplica [[term:crashing]] pagando mayor presupuesto sin alterar la secuencia.' },
            { id: 'c', text: 'Aplica estabilización de recursos aprovechando la holgura existente.' },
            { id: 'd', text: 'Aplica estimación análoga para reducir el esfuerzo requerido total.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Solapar actividades originalmente secuenciales es Fast Tracking: evita subir costo inmediato, pero eleva el riesgo de retrabajo.',
          feedbackIncorrect:
            'Distingue ambos métodos: Crashing añade recursos/costo; Fast Tracking paraleliza tareas secuenciales asumiendo retrabajo.',
        },
      ],
    },
    {
      familyId: 'u2-c06-f06',
      topicLabel: 'Resource Leveling vs. Resource Smoothing y Métricas Adaptativas',
      remediationSectionId: 'u2-c06-t02',
      sourceSlides: [29, 30, 31, 32, 36, 37],
      variants: [
        {
          variantId: 'u2-c06-f06-v1',
          prompt:
            'Dos actividades paralelas requieren al único especialista de seguridad durante tres días; una está en ruta crítica y la otra tiene dos días de holgura. ¿Qué ocurre si aplicamos [[term:resource_leveling]] para que no trabaje doble turno?',
          options: [
            { id: 'a', text: 'La fecha final puede extenderse y la ruta crítica podría cambiar.' },
            { id: 'b', text: 'La fecha final permanece intacta porque solo usa la holgura libre.' },
            { id: 'c', text: 'Se resuelve el conflicto sin mover ni una sola fecha del cronograma.' },
            { id: 'd', text: 'El especialista ejecuta ambas tareas en paralelo con doble eficiencia.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Como la tarea paralela solo tiene 2 días de holgura pero requiere 3 días secuenciales, el suavizado no alcanza y Resource Leveling extiende la fecha final.',
          feedbackIncorrect:
            'Revisa las diapositivas 29 y 64: Resource Smoothing no mueve la fecha final, pero no siempre resuelve conflictos; Resource Leveling sí puede mover la ruta crítica.',
        },
        {
          variantId: 'u2-c06-f06-v2',
          prompt:
            'Un gerente exige que los dos squads de SaludConecta igualen su [[term:velocity]] de cuarenta [[term:story_points]] por sprint y convierte cada punto en ocho horas exactas. ¿Qué consecuencia advierte la Clase 6?',
          options: [
            { id: 'a', text: 'Incentiva gaming de puntos y falsa precisión por ser métrica local.' },
            { id: 'b', text: 'Permite comparar objetivamente la productividad entre ambos equipos.' },
            { id: 'c', text: 'Garantiza automáticamente mayor estabilidad de entregas en producción.' },
            { id: 'd', text: 'Elimina la necesidad de medir tiempo de ciclo y rendimiento de flujo.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. La velocity es local a cada equipo y los story points miden complejidad relativa, no horas; compararlos genera inflación artificial.',
          feedbackIncorrect:
            'Revisa la diapositiva 31: convertir puntos en horas o comparar velocity entre equipos es un antipatrón clásico.',
        },
      ],
    },
    {
      familyId: 'u2-c06-f07',
      topicLabel: 'RBS, WBS/OBS/RAM y Matriz RACI',
      remediationSectionId: 'u2-c06-t03',
      sourceSlides: [43, 44, 45, 46, 47, 63],
      variants: [
        {
          variantId: 'u2-c06-f07-v1',
          prompt:
            'En la matriz [[term:raci]] para autorizar el paso a producción de SaludConecta figuran como Accountable simultáneamente el PM, el Tech Lead y Operaciones. ¿Qué antipatrón presenta esa fila?',
          options: [
            { id: 'a', text: 'Demasiados aprobadores finales diluyen quién tiene la última palabra.' },
            { id: 'b', text: 'Exceso de personas informadas que saturan los boletines semanales.' },
            { id: 'c', text: 'Uso de niveles de paquete de trabajo en lugar de tareas individuales.' },
            { id: 'd', text: 'Falta de consultados externos para revisar las pruebas de seguridad.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. La regla práctica de RACI exige exactamente un único "A" por decisión o entregable clave; múltiples "A" destruyen el ownership.',
          feedbackIncorrect:
            'Revisa las diapositivas 46–47: para cada decisión importante debe existir un único Accountable claramente identificable.',
        },
        {
          variantId: 'u2-c06-f07-v2',
          prompt:
            '¿Cómo se relacionan jerárquicamente la [[term:wbs]], la [[term:obs]] y la [[term:ram]] al organizar el proyecto?',
          options: [
            { id: 'a', text: 'La RAM cruza entregables de WBS con unidades de OBS asignando dueños.' },
            { id: 'b', text: 'La OBS reemplaza la WBS eliminando la lista de entregables técnicos.' },
            { id: 'c', text: 'La RBS clasifica dependencias lógicas entre actividades secuenciales.' },
            { id: 'd', text: 'La RAM define exclusivamente los salarios mensuales de contratistas.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. WBS responde qué trabajo existe, OBS qué unidades/roles existen, y RAM/RACI cruza ambos para aclarar quién responde por qué.',
          feedbackIncorrect:
            'Revisa la diapositiva 45: WBS (qué trabajo) × OBS (qué áreas) = RAM (quién se responsabiliza de qué).',
        },
      ],
    },
    {
      familyId: 'u2-c06-f08',
      topicLabel: 'Capacidad efectiva vs. headcount y recurso unicornio',
      remediationSectionId: 'u2-c06-t03',
      sourceSlides: [48, 49, 50, 51, 61, 62],
      variants: [
        {
          variantId: 'u2-c06-f08-v1',
          prompt:
            'Un equipo de cinco ingenieros durante diez días hábiles suma cincuenta persona-días nominales, pero descuenta quince por ciento en ceremonias, dos días de ausencia y diez por ciento en soporte. ¿Qué dato debe alimentar el cronograma?',
          options: [
            { id: 'a', text: 'La capacidad efectiva cercana a treinta y seis punto cinco persona-días.' },
            { id: 'b', text: 'Los cincuenta persona-días nominales asumiendo intercambio total.' },
            { id: 'c', text: 'Cien persona-días duplicando el horario ante cualquier eventualidad.' },
            { id: 'd', text: 'Únicamente las horas de reuniones descontando el desarrollo real.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Como muestra la diapositiva 50, el cronograma debe modelarse con capacidad efectiva y respetar límites de especialización.',
          feedbackIncorrect:
            'Capacidad ≠ headcount: debes descontar ceremonias, ausencias y soporte operativo antes de comprometer fechas.',
        },
        {
          variantId: 'u2-c06-f08-v2',
          prompt:
            'Un único especialista de identidad IAM aparece asignado en paralelo al diseño, configuración MFA, hardening y soporte de piloto. ¿Qué revela esta situación sobre el Gantt?',
          options: [
            { id: 'a', text: 'El paralelismo visual es ficticio porque las tareas compiten por un recurso.' },
            { id: 'b', text: 'La ruta crítica se acorta automáticamente por concentración de talento.' },
            { id: 'c', text: 'El calendario de recursos resulta irrelevante cuando el rol es senior.' },
            { id: 'd', text: 'Las tareas paralelas se completan juntas sin necesidad de nivelación.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Es el síntoma clásico del "recurso unicornio": aunque las barras parezcan paralelas, el recurso único las serializa hasta que niveles o capacites backup.',
          feedbackIncorrect:
            'Revisa la diapositiva 51: un especialista único compartido entre ramas paralelas cambia la duración real del cronograma.',
        },
      ],
    },
    {
      familyId: 'u2-c06-f09',
      topicLabel: 'Team Charter, Conflictos y Complejidad de Comunicaciones',
      remediationSectionId: 'u2-c06-t04',
      sourceSlides: [52, 54, 55, 57, 58, 59, 60],
      variants: [
        {
          variantId: 'u2-c06-f09-v1',
          prompt:
            'Un equipo de software pasa de cinco a doce integrantes para acelerar una entrega en zona horaria distribuida entre Lima y Madrid. Según la heurística de canales n por n menos uno entre dos, ¿cuántos canales potenciales pasan a existir?',
          options: [
            { id: 'a', text: 'Pasan de diez canales potenciales a sesenta y seis canales.' },
            { id: 'b', text: 'Pasan de cinco canales lineales a doce canales directos.' },
            { id: 'c', text: 'Pasan de diez canales potenciales a veintiocho canales.' },
            { id: 'd', text: 'Se mantienen en diez canales gracias al uso de correo diario.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Con n=5: 5×4/2 = 10 canales; con n=12: 12×11/2 = 66 canales, incrementando drásticamente el costo de coordinación.',
          feedbackIncorrect:
            'Aplica n(n−1)/2 visto en la diapositiva 59: 5 personas = 10 canales; 8 = 28; 12 = 66; 20 = 190.',
        },
        {
          variantId: 'u2-c06-f09-v2',
          prompt:
            'Para evitar fatiga de reuniones en equipos distribuidos entre Lima, Madrid y Bengaluru y asegurar trazabilidad de decisiones técnicas, ¿qué estrategia de comunicación recomienda la Clase 6?',
          options: [
            { id: 'a', text: 'Priorizar modo asíncrono con ADRs y pull en wikis junto a core hours.' },
            { id: 'b', text: 'Programar videollamadas diarias de tres horas con todo el personal.' },
            { id: 'c', text: 'Comunicar cambios de arquitectura solo mediante llamadas telefónicas.' },
            { id: 'd', text: 'Ocultar conflictos de prioridad hasta la reunión ejecutiva de cierre.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. "Async first", decisiones registradas en ADRs y repositorios Pull combinados con horas núcleo permiten continuidad global sin quemar al equipo.',
          feedbackIncorrect:
            'Revisa las diapositivas 55 y 58: no todo debe ser reunión; combina Interactive para conflictos con Async y Pull para trazabilidad.',
        },
      ],
    },
    {
      familyId: 'u2-c06-f10',
      topicLabel: 'Diagnóstico del caso Sistema Europeo EES',
      remediationSectionId: 'u2-c06-case',
      sourceSlides: [2],
      variants: [
        {
          variantId: 'u2-c06-f10-v1',
          prompt:
            'El Entry/Exit System europeo inició operaciones en octubre de 2025 mediante un despliegue progresivo de ciento ochenta días hasta abril de 2026. ¿Qué fundamento de Clase 6 explica por qué evitó un big bang?',
          options: [
            { id: 'a', text: 'Dependencias externas, capacidad local y ventanas fronterizas distintas.' },
            { id: 'b', text: 'Desconocimiento del método de diagrama de precedencia en sistemas.' },
            { id: 'c', text: 'Falta absoluta de personal técnico en el núcleo central europeo.' },
            { id: 'd', text: 'Prohibición normativa de establecer hitos de control intermedios.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Convergían dependencias nacionales, equipamiento biométrico, personal operativo e interfaces múltiples que hacían catastrófico un encendido único.',
          feedbackIncorrect:
            'Revisa el caso EES: un sistema continental depende de recursos locales, ventanas operativas y coordinación multi-actor que exigen despliegue progresivo.',
        },
        {
          variantId: 'u2-c06-f10-v2',
          prompt:
            'En un proyecto interinstitucional de escala continental como EES, ¿qué instrumento de recursos resulta clave entre la entidad central de plataforma y las autoridades nacionales en frontera?',
          options: [
            { id: 'a', text: 'Matriz [[term:raci]] clara de ownership y protocolo de contingencia mutuo.' },
            { id: 'b', text: 'Convertir puntos de historia de cada país a horas de calendario fijo.' },
            { id: 'c', text: 'Asignar múltiples aprobadores finales por cada aeropuerto involucrado.' },
            { id: 'd', text: 'Omitir calendarios locales asumiendo disponibilidad total continua.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Definir con claridad un único responsable aprobador por decisión operativa y canales de escalamiento evita parálisis entre niveles.',
          feedbackIncorrect:
            'Cuando cooperan entidad central y operadores locales, RACI y comunicación estructurada separan quién opera el núcleo y quién responde en terreno.',
        },
      ],
    },
  ],
};

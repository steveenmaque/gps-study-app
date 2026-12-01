import type { ClassQuiz } from '@/types/curriculum';

export const quizU3C09: ClassQuiz = {
  classId: 'u3-c09',
  passingPercent: 80,
  sessionSize: 10,
  families: [
    {
      familyId: 'u3-c09-f01',
      topicLabel: 'Executing Focus Area y Procesos Concurrentes',
      remediationSectionId: 'u3-c09-t01',
      sourceSlides: [8, 9, 10, 14, 15],
      variants: [
        {
          variantId: 'u3-c09-f01-v1',
          prompt:
            'Durante la ejecución en [[term:pmbok]] 8, un cambio solicitado por el cliente fue aprobado por el comité hace dos semanas, pero nadie actualizó el repositorio ni el entorno de pruebas. ¿Qué principio de ejecución falló?',
          options: [
            { id: 'a', text: 'Faltó traducir la aprobación en ejecución, verificación y cierre.' },
            { id: 'b', text: 'Faltó redactar nuevamente el acta constitutiva inicial del proyecto.' },
            { id: 'c', text: 'Faltó esperar al cierre anual para agrupar los cambios aprobados.' },
            { id: 'd', text: 'Faltó eliminar las reuniones técnicas entre frentes de desarrollo.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Aprobado no equivale a implementado: Manage Project Execution exige dueño, implementación en código/infra, verificación y actualización.',
          feedbackIncorrect:
            'Revisa la diapositiva 15: un cambio aprobado que no llega al equipo ni al código es solo una decisión en papel.',
        },
        {
          variantId: 'u3-c09-f01-v2',
          prompt:
            '¿Cómo operan los distintos [[term:performance_domains]] dentro del área de enfoque [[term:executing]] en [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'Se ejecutan en secuencia estricta terminando calidad antes que equipo.' },
            { id: 'b', text: 'Operan concurrentemente uniendo gobernanza, gente, riesgo e interesados.' },
            { id: 'c', text: 'Se limitan únicamente al dominio de recursos dejando fuera el riesgo.' },
            { id: 'd', text: 'Suspenden el circuito de retroalimentación hasta cerrar el producto.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. En Ejecución operan en paralelo Gobernanza, Interesados, Recursos y Riesgo como un ciclo continuo de valor y feedback.',
          feedbackIncorrect:
            'Revisa la diapositiva 9: ejecutar no es una columna aislada; múltiples dominios operan de forma concurrente.',
        },
      ],
    },
    {
      familyId: 'u3-c09-f02',
      topicLabel: 'Kickoff y Ritmo Operativo',
      remediationSectionId: 'u3-c09-t01',
      sourceSlides: [12, 13, 16, 17],
      variants: [
        {
          variantId: 'u3-c09-f02-v1',
          prompt:
            'Para iniciar la construcción de SaludConecta, el gestor convoca una reunión de [[term:kickoff]] de 90 minutos. ¿Qué enfoque la vuelve realmente útil para el equipo?',
          options: [
            { id: 'a', text: 'Leer en voz alta las ochenta diapositivas del plan aprobado.' },
            { id: 'b', text: 'Alinear propósito, roles, acuerdos de trabajo y acciones inmediatas.' },
            { id: 'c', text: 'Omitir riesgos abiertos para mantener un clima optimista inicial.' },
            { id: 'd', text: 'Prohibir preguntas técnicas hasta finalizar el primer mes de trabajo.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Muy bien. Un buen kickoff evita monólogos ceremoniales y genera claridad sobre por qué, alcance, RACI, DoD, riesgos y las próximas dos semanas.',
          feedbackIncorrect:
            'Revisa las diapositivas 12–13: el kickoff debe transformar el plan en compromiso operativo y decisiones iniciales.',
        },
        {
          variantId: 'u3-c09-f02-v2',
          prompt:
            'El equipo de Frontend queda bloqueado porque Backend aún no publica el contrato de la API de recetas. Según los patrones de coordinación de clase, ¿qué corresponde decidir?',
          options: [
            { id: 'a', text: 'Detener todo desarrollo móvil hasta finalizar el último microservicio.' },
            { id: 'b', text: 'Acordar contrato de interfaz, usar stub temporal o reordenar entrega.' },
            { id: 'c', text: 'Evitar las reuniones bisemanales de dependencias entre workstreams.' },
            { id: 'd', text: 'Ocultar el bloqueo en el tablero esperando que se resuelva solo.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Coordinar workstreams exige visibilizar la dependencia, asignar dueño entre Tech Lead y PM y desbloquear con contratos API o stubs.',
          feedbackIncorrect:
            'Revisa la diapositiva 16: las dependencias entre workstreams se resuelven explícitamente mediante decisiones técnicas y de secuencia.',
        },
      ],
    },
    {
      familyId: 'u3-c09-f03',
      topicLabel: 'Risk vs. Issue vs. Defect vs. Change',
      remediationSectionId: 'u3-c09-t02',
      sourceSlides: [18, 19, 20],
      variants: [
        {
          variantId: 'u3-c09-f03-v1',
          prompt:
            'En la revisión de mitad de sprint, QA detecta que el módulo de pagos calcula mal el impuesto respecto a la especificación acordada. ¿Cómo se clasifica exactamente ese hallazgo?',
          options: [
            { id: 'a', text: 'Se clasifica como defecto porque el entregable incumple lo especificado.' },
            { id: 'b', text: 'Se clasifica como riesgo potencial con probabilidad baja en el futuro.' },
            { id: 'c', text: 'Se clasifica como solicitud de cambio aprobada por el comité ejecutivo.' },
            { id: 'd', text: 'Se clasifica como lección aprendida lista para archivo histórico.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Un defecto es un incumplimiento verificable del producto respecto a su especificación; requiere corrección y verificación.',
          feedbackIncorrect:
            'Distingue los cuatro conceptos de la diapositiva 18: Risk es incierto futuro; Issue ya ocurre en el proyecto; Defect incumple especificación; Change modifica el alcance.',
        },
        {
          variantId: 'u3-c09-f03-v2',
          prompt:
            '¿Qué regla gobierna el cierre válido de una entrada crítica dentro del [[term:issue_log]]?',
          options: [
            { id: 'a', text: 'Basta la confirmación verbal del equipo indicando que ya funciona.' },
            { id: 'b', text: 'Requiere evidencia verificable del resultado y no una suposición.' },
            { id: 'c', text: 'Se cierra automáticamente al terminar la reunión semanal de estado.' },
            { id: 'd', text: 'Pasa a archivo sin dueño asignado apenas baja la presión del cliente.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Muy bien. La regla 3 de gestión de issues exige evidencia observable de resolución antes de marcar el cierre.',
          feedbackIncorrect:
            'Revisa la diapositiva 19: todo issue necesita owner, next action con fecha y evidencia real de cierre.',
        },
      ],
    },
    {
      familyId: 'u3-c09-f04',
      topicLabel: 'Triage por Impacto × Urgencia y Escalamiento',
      remediationSectionId: 'u3-c09-t02',
      sourceSlides: [21, 22, 23],
      variants: [
        {
          variantId: 'u3-c09-f04-v1',
          prompt:
            'A tres días de la salida a vivo surge un incidente con alto impacto en seguridad y alta urgencia operativa mientras el [[term:sponsor]] presiona para seguir. ¿Qué respuesta de [[term:triage]] procede?',
          options: [
            { id: 'a', text: 'Agruparlo en el backlog futuro para atenderlo tras la entrega.' },
            { id: 'b', text: 'Activar [[term:war_room]], mitigar, diagnosticar y escalar con opciones.' },
            { id: 'c', text: 'Delegarlo sin seguimiento porque el patrocinador pidió continuar.' },
            { id: 'd', text: 'Ocultar los datos técnicos y reportar estado verde al directorio.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Alto impacto más alta urgencia activa War Room y escalamiento según umbrales definidos, separando presión política de prioridad real.',
          feedbackIncorrect:
            'Revisa las diapositivas 21–23: Alto Impacto + Alta Urgencia exige War Room, owner claro y escalamiento basado en umbrales objetivos.',
        },
        {
          variantId: 'u3-c09-f04-v2',
          prompt:
            '¿Por qué deben definirse los umbrales de escalamiento antes de que estalle una crisis en ejecución?',
          options: [
            { id: 'a', text: 'Para escalar por reglas objetivas de impacto y no por ansiedad.' },
            { id: 'b', text: 'Para transferir toda decisión operativa diaria al comité directivo.' },
            { id: 'c', text: 'Para evitar registrar incidentes menores en el tablero del equipo.' },
            { id: 'd', text: 'Para impedir que el líder técnico tome decisiones dentro de su rol.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Umbrales previos como desviación mayor al 10 %, indisponibilidad mayor a 30 min o hallazgo P1 evitan tanto el escalamiento tardío como el pánico.',
          feedbackIncorrect:
            'Revisa la diapositiva 22: cada nivel conoce su tolerancia y qué trigger dispara escalar al PM, Sponsor o Comité de Crisis.',
        },
      ],
    },
    {
      familyId: 'u3-c09-f05',
      topicLabel: 'QA vs. QC vs. Testing y Quality Gates',
      remediationSectionId: 'u3-c09-t03',
      sourceSlides: [26, 28, 29, 30, 33],
      variants: [
        {
          variantId: 'u3-c09-f05-v1',
          prompt:
            '¿Cuál diferencia define con precisión a [[term:qa]] frente a [[term:qc]] en [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'El primero inspecciona pantallas finales y el segundo escribe código.' },
            { id: 'b', text: 'El primero asegura capacidad del proceso y el segundo revisa entregables.' },
            { id: 'c', text: 'Ambos ejecutan exactamente las mismas pruebas manuales tras desplegar.' },
            { id: 'd', text: 'El primero actúa solo al cierre final y el segundo antes de iniciar.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. PMBOK® 8 distingue explícitamente QA (asegurar que el proceso sea capaz de producir calidad) de QC (inspeccionar atributos del entregable).',
          feedbackIncorrect:
            'Revisa la diapositiva 26: QA pregunta si trabajamos de forma capaz de producir calidad; QC verifica si el entregable cumple la especificación.',
        },
        {
          variantId: 'u3-c09-f05-v2',
          prompt:
            'Un equipo configura su flujo [[term:cicd]] para bloquear automáticamente cualquier integración si la cobertura crítica cae debajo del 80 % o aparece una alerta alta de seguridad. ¿Qué implementa?',
          options: [
            { id: 'a', text: 'Implementa una [[term:quality_gate]] preventiva dentro del flujo.' },
            { id: 'b', text: 'Implementa una inspección tardía posterior al lanzamiento público.' },
            { id: 'c', text: 'Implementa una solicitud formal de cambio sobre el presupuesto.' },
            { id: 'd', text: 'Implementa una transferencia total de riesgo hacia el proveedor.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Muy bien. Convertir estándares en métricas, umbrales y bloqueos automáticos dentro del SDLC materializa la calidad incorporada.',
          feedbackIncorrect:
            'Revisa las diapositivas 29–30: las quality gates verifican umbrales objetivos antes de promover el código a la siguiente etapa.',
        },
      ],
    },
    {
      familyId: 'u3-c09-f06',
      topicLabel: 'RCA y Blameless Postmortem',
      remediationSectionId: 'u3-c09-t04',
      sourceSlides: [34, 42],
      variants: [
        {
          variantId: 'u3-c09-f06-v1',
          prompt:
            'Tras una caída en producción causada por un script mal ejecutado, el gestor lidera un [[term:blameless_postmortem]]. ¿Cuál es su pregunta central?',
          options: [
            { id: 'a', text: 'Qué persona cometió la falla para aplicar una sanción disciplinaria.' },
            { id: 'b', text: 'Qué condiciones del sistema hicieron razonable y posible esa acción.' },
            { id: 'c', text: 'Cómo redactar el acta para ocultar el incidente ante los usuarios.' },
            { id: 'd', text: 'Qué cláusula permite trasladar la culpa completa al equipo externo.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. El postmortem sin culpa no elimina la accountability: reconstruye contexto, descubre guardrails faltantes y asigna acciones sistémicas.',
          feedbackIncorrect:
            'Revisa la diapositiva 42: buscar culpables premia el silencio; analizar el sistema permite automatizar controles y evitar repeticiones.',
        },
        {
          variantId: 'u3-c09-f06-v2',
          prompt:
            '¿Qué salida concreta debe producir un [[term:rca]] bien realizado mediante técnicas como 5 Whys o Ishikawa?',
          options: [
            { id: 'a', text: 'Acciones sobre el sistema como guardrails, automatización y diseño.' },
            { id: 'b', text: 'Amonestaciones individuales archivadas sin cambiar el proceso.' },
            { id: 'c', text: 'Promesas verbales del equipo de poner mayor atención la próxima vez.' },
            { id: 'd', text: 'Eliminación de las pruebas automáticas para acelerar despliegues.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Como señala la diapositiva 34, un RCA útil modifica el sistema mediante barandas, automatización, tooling, entrenamiento o diseño.',
          feedbackIncorrect:
            'Pedir "tener más cuidado" no corrige la causa raíz; el RCA debe transformar el proceso o la tecnología.',
        },
      ],
    },
    {
      familyId: 'u3-c09-f07',
      topicLabel: 'Conocimiento Explícito vs. Tácito y Retrospectivas',
      remediationSectionId: 'u3-c09-t04',
      sourceSlides: [37, 38, 39, 40, 41, 43],
      variants: [
        {
          variantId: 'u3-c09-f07-v1',
          prompt:
            '¿Qué distingue el [[term:tacit_knowledge]] del [[term:explicit_knowledge]] al gestionar conocimiento del proyecto?',
          options: [
            { id: 'a', text: 'El primero vive en experiencia y contexto; el segundo se documenta.' },
            { id: 'b', text: 'El primero se guarda en wikis y el segundo solo en actas legales.' },
            { id: 'c', text: 'Ambos se transfieren por completo enviando manuales en formato PDF.' },
            { id: 'd', text: 'El primero aplica únicamente al cierre y el segundo solo al inicio.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Muy bien. Runbooks, wikis y ADRs capturan conocimiento explícito; pairing, mentoring y storytelling transfieren conocimiento tácito.',
          feedbackIncorrect:
            'Revisa la diapositiva 37: el saber tácito (juicio operativo e intuición contextual) difícilmente se captura solo leyendo manuales.',
        },
        {
          variantId: 'u3-c09-f07-v2',
          prompt:
            'Al usar IA generativa en 2026 para resumir reuniones y redactar borradores de runbooks de ejecución, ¿qué riesgo y guardrail destaca [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'Riesgo de alucinación y fuga de datos; exige revisión y trazabilidad.' },
            { id: 'b', text: 'Riesgo de lentitud extrema; exige usar la IA como autoridad final.' },
            { id: 'c', text: 'Riesgo de exceso de pruebas; exige omitir la validación humana.' },
            { id: 'd', text: 'Riesgo de transparencia excesiva; exige borrar todas las fuentes.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. La IA es acelerador pero exige revisión humana, fuentes trazables, clasificación de datos sensibles y no asumirla como autoridad.',
          feedbackIncorrect:
            'Revisa la diapositiva 43: Appendix X3 de PMBOK® 8 advierte sobre alucinaciones, context collapse y pérdida de tacit knowledge sin revisión humana.',
        },
      ],
    },
    {
      familyId: 'u3-c09-f08',
      topicLabel: 'Liderazgo Situacional y Gestión de Conflictos',
      remediationSectionId: 'u3-c09-t04',
      sourceSlides: [45, 47, 48, 49, 50, 52],
      variants: [
        {
          variantId: 'u3-c09-f08-v1',
          prompt:
            'Un equipo senior muy autónomo enfrenta interdependencias complejas entre microservicios y requiere alinear acuerdos sin microgestión. ¿Qué estilo situacional conviene priorizar?',
          options: [
            { id: 'a', text: 'Estilo directivo estricto dictando cada línea técnica minuto a minuto.' },
            { id: 'b', text: 'Estilo facilitador y delegativo eliminando bloqueos con guardrails.' },
            { id: 'c', text: 'Estilo evasivo dejando que los conflictos escalen sin intervención.' },
            { id: 'd', text: 'Estilo pasivo concentrado solo en llenar planillas de asistencia.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Con equipos competentes e interdependientes, Facilitate elimina bloqueos y Delegate empodera dentro de guardrails claros.',
          feedbackIncorrect:
            'Revisa la diapositiva 47: Direct sirve en alta urgencia o baja experiencia; Facilitate y Delegate liberan el desempeño de equipos maduros.',
        },
        {
          variantId: 'u3-c09-f08-v2',
          prompt:
            'Desarrollo pide lanzar ya por presión comercial y Seguridad exige frenar por un hallazgo High. ¿Cómo reencuadra el conflicto un buen liderazgo?',
          options: [
            { id: 'a', text: 'Impone la posición del sponsor sin analizar exposición ni mitigación.' },
            { id: 'b', text: 'Alinea el interés común por un release seguro negociando gates y alcance.' },
            { id: 'c', text: 'Pide votar por mayoría simple dejando los riesgos sin responsable.' },
            { id: 'd', text: 'Suspende la comunicación entre ambas áreas hasta terminar el mes.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Separar hechos de interpretaciones y reencuadrar hacia el interés compartido permite negociar mitigaciones, feature flags o rollouts controlados.',
          feedbackIncorrect:
            'Revisa las diapositivas 48 y 52: el conflicto es señal del sistema; se resuelve negociando riesgo, release strategy y evidencia.',
        },
      ],
    },
    {
      familyId: 'u3-c09-f09',
      topicLabel: 'Stakeholders, Status RAG y War Room 3C',
      remediationSectionId: 'u3-c09-t05',
      sourceSlides: [54, 56, 57, 58, 59, 60, 61],
      variants: [
        {
          variantId: 'u3-c09-f09-v1',
          prompt:
            'Un gestor reporta [[term:rag_status]] en Verde durante cinco semanas pese a que la integración crítica acumula bloqueos, esperando "ponerse al día" antes de la entrega. ¿Qué antipatrón comete?',
          options: [
            { id: 'a', text: 'Comete sandbagging ocultando riesgos hasta que es tarde para ayudar.' },
            { id: 'b', text: 'Comete entrega progresiva reduciendo el radio de impacto gradualmente.' },
            { id: 'c', text: 'Comete sobrecomunicación ejecutiva enviando datos demasiado detallados.' },
            { id: 'd', text: 'Comete verificación temprana mediante auditoría formal de procesos.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Reportar Amber a tiempo activa acciones correctivas y soporte del Sponsor; maquillar en Verde impide decisiones oportunas.',
          feedbackIncorrect:
            'Revisa la diapositiva 59: el sandbagging destruye la confianza ejecutiva y anula la utilidad del semáforo RAG.',
        },
        {
          variantId: 'u3-c09-f09-v2',
          prompt:
            'Durante un incidente crítico en producción, ¿por qué el modelo de [[term:war_room]] separa los roles de Incident Commander y Operations Lead?',
          options: [
            { id: 'a', text: 'Para evitar que quien coordina prioridades quede absorbido reparando.' },
            { id: 'b', text: 'Para duplicar las órdenes técnicas enviadas a los especialistas SME.' },
            { id: 'c', text: 'Para impedir cualquier comunicación externa hacia los usuarios finales.' },
            { id: 'd', text: 'Para reemplazar las métricas de observabilidad por encuestas manuales.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Separar mando y coordinación (IC) de mitigación técnica (OL) y comunicaciones (CL) hace efectivas las 3C de Google SRE.',
          feedbackIncorrect:
            'Revisa las diapositivas 60–61: el War Room mantiene control separando coordinación, ejecución técnica y comunicación a stakeholders.',
        },
      ],
    },
    {
      familyId: 'u3-c09-f10',
      topicLabel: 'Ejecución 2026 (DORA/IA/Canary) y Caso Google Cloud',
      remediationSectionId: 'u3-c09-case',
      sourceSlides: [2, 31, 64, 66, 67, 68],
      variants: [
        {
          variantId: 'u3-c09-f10-v1',
          prompt:
            'Según DORA 2025, ¿qué ocurre cuando un equipo adopta herramientas de IA sobre un sistema con lotes grandes, revisiones pobres y pocos [[term:guardrails]]?',
          options: [
            { id: 'a', text: 'La IA corrige por sí sola las fallas culturales y de arquitectura.' },
            { id: 'b', text: 'La IA amplifica la inestabilidad y acelera la generación de fallas.' },
            { id: 'c', text: 'La IA elimina la necesidad de contar con pruebas automatizadas.' },
            { id: 'd', text: 'La IA transforma automáticamente el proyecto en un flujo predictivo.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. La IA actúa como amplificador: potencia sistemas fuertes (small batches, QA, ownership) y agrava sistemas débiles.',
          feedbackIncorrect:
            'Revisa la diapositiva 64: usar IA no equivale a mejor ejecución si el sistema de entrega carece de pruebas y guardrails.',
        },
        {
          variantId: 'u3-c09-f10-v2',
          prompt:
            'En el incidente de Google Cloud del 1 de septiembre de 2026 (4 h 11 min de caída tras 13 min de error), ¿qué reveló el análisis desde la gestión de ejecución?',
          options: [
            { id: 'a', text: 'Una falla puramente eléctrica imposible de prevenir en el workflow.' },
            { id: 'b', text: 'Brechas socio-técnicas en secuencia, verificaciones y reglas de stop.' },
            { id: 'c', text: 'Ausencia total de monitoreo para detectar la pérdida de conectividad.' },
            { id: 'd', text: 'Demora excesiva por ejecutar despliegues canario uno por uno.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. El workflow permitió emitir toda la lista a la vez sin verificaciones humanas/software ni cumplir la regla de detención; la solución combinó automatización, stop-alerts y entrenamiento.',
          feedbackIncorrect:
            'Revisa el caso Google Cloud (diapositivas 2 y 68): la causa técnica fue física, pero la causa de gestión fue socio-técnica en procedimiento, verificación y control.',
        },
      ],
    },
  ],
};

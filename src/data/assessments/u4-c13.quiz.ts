import type { ClassQuiz } from '@/types/curriculum';

export const quizU4C13: ClassQuiz = {
  classId: 'u4-c13',
  passingPercent: 80,
  sessionSize: 10,
  families: [
    {
      familyId: 'u4-c13-f01',
      topicLabel: 'Espectro de Enfoques, Fit Adaptativo y Patrones H1–H3',
      remediationSectionId: 'u4-c13-t01',
      sourceSlides: [8, 9, 10, 11],
      variants: [
        {
          variantId: 'u4-c13-f01-v1',
          prompt:
            'Una entidad bancaria desarrolla una app móvil con interfaz evolutiva, pero bajo presupuesto anual fijo y compuertas regulatorias estrictas. ¿Qué patrón [[term:hybrid]] describe mejor este diseño?',
          options: [
            { id: 'a', text: 'Adaptativo dominante H3 con controles predictivos para restricciones.' },
            { id: 'b', text: 'Cascada pura eliminando cualquier demo o feedback antes del cierre.' },
            { id: 'c', text: 'Adaptativo puro sin presupuesto aprobado ni revisiones de cumplimiento.' },
            { id: 'd', text: 'Improvisación informal cambiando fechas regulatorias cada viernes.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. El patrón H3 usa un motor adaptativo para descubrir valor con usuarios mientras mantiene elementos predictivos puntuales para regulación y presupuesto.',
          feedbackIncorrect:
            'Revisa la diapositiva 11: PMBOK® 8 distingue H1 (predictivo dominante), H2 (equilibrado) y H3 (adaptativo dominante con restricciones predictivas).',
        },
        {
          variantId: 'u4-c13-f01-v2',
          prompt:
            'Un proyecto enfrenta interfaces externas rígidas, acceso casi nulo a usuarios finales y alto costo de integración tardía. ¿Por qué NO conviene forzar un ciclo puramente [[term:adaptive]]?',
          options: [
            { id: 'a', text: 'Porque el entorno impide feedback frecuente y entregas incrementales reales.' },
            { id: 'b', text: 'Porque PMBOK® 8 prohíbe aplicar prácticas ágiles en ingeniería de software.' },
            { id: 'c', text: 'Porque los equipos adaptativos carecen por completo de planificación de hitos.' },
            { id: 'd', text: 'Porque todo sistema complejo requiere al menos ochenta personas fijas.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Como advierte la diapositiva 10, la agilidad exige acceso a feedback y capacidad de evaluar partes; sin ello conviene un diseño híbrido o predictivo.',
          feedbackIncorrect:
            'Consulta las diapositivas 9–10: la selección de enfoque responde al fit del contexto, no a una preferencia ideológica.',
        },
      ],
    },
    {
      familyId: 'u4-c13-f02',
      topicLabel: 'Iteración vs. Release vs. Deployment y Rolling Wave',
      remediationSectionId: 'u4-c13-t01',
      sourceSlides: [13, 14, 15],
      variants: [
        {
          variantId: 'u4-c13-f02-v1',
          prompt:
            'El equipo sube hoy a producción el código del nuevo módulo de teleconsulta oculto tras una bandera desactivada para usuarios. ¿Qué ocurrió exactamente?',
          options: [
            { id: 'a', text: 'Ocurrió un deployment técnico que todavía no constituye un release.' },
            { id: 'b', text: 'Ocurrió un release completo validado que ya entrega valor al paciente.' },
            { id: 'c', text: 'Ocurrió una iteración fallida por haber ocultado la funcionalidad nueva.' },
            { id: 'd', text: 'Ocurrió el cierre administrativo definitivo de todo el programa clínico.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Bien. Deployment es mover código a un entorno; Release es poner la capacidad disponible para que el usuario obtenga valor.',
          feedbackIncorrect:
            'Revisa la diapositiva 14: un deployment oculto no es un release hasta que la funcionalidad se habilita al usuario o negocio.',
        },
        {
          variantId: 'u4-c13-f02-v2',
          prompt:
            'En la planificación multinivel rolling wave, ¿cómo evoluciona el nivel de detalle al pasar de la Visión y Roadmap hacia el Plan de Iteración?',
          options: [
            { id: 'a', text: 'Disminuye el detalle operativo conforme el trabajo se acerca a hoy.' },
            { id: 'b', text: 'Aumenta el nivel de detalle a medida que se acorta el horizonte temporal.' },
            { id: 'c', text: 'Permanece congelado con las mismas tareas exactas desde el primer día.' },
            { id: 'd', text: 'Elimina los objetivos del producto para enfocarse solo en horas sueltas.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Rolling wave planifica en detalle fino lo inmediato (iteración y flujo diario) y mantiene granularidad macro en el largo plazo.',
          feedbackIncorrect:
            'Consulta la diapositiva 15: a menor horizonte temporal, mayor detalle y menor incertidumbre.',
        },
      ],
    },
    {
      familyId: 'u4-c13-f03',
      topicLabel: 'Backlog Saludable, Historias 3C y Antipatrones',
      remediationSectionId: 'u4-c13-t02',
      sourceSlides: [18, 19, 21, 24],
      variants: [
        {
          variantId: 'u4-c13-f03-v1',
          prompt:
            '¿Qué distingue al [[term:product_backlog]] frente al Iteration Backlog en la gestión adaptativa de [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'Uno ordena todo el trabajo del producto y el otro compromete un ciclo.' },
            { id: 'b', text: 'Uno contiene solo bugs menores y el otro agrupa presupuestos anuales.' },
            { id: 'c', text: 'Uno permanece estático al inicio y el otro reemplaza la visión clínica.' },
            { id: 'd', text: 'Ambos contienen exactamente los mismos ítems sin refinamiento previo.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. El Product Backlog evoluciona para todo el producto; el Iteration Backlog selecciona el subconjunto viable para la capacidad del ciclo actual.',
          feedbackIncorrect:
            'Revisa la diapositiva 18: el Product Backlog es la lista completa y ordenada; el de iteración acota el trabajo comprometido en un timebox.',
        },
        {
          variantId: 'u4-c13-f03-v2',
          prompt:
            'En un proyecto de software, la lista de trabajo crece sin parar con 500 pedidos antiguos, historias enormes y deuda técnica invisible. ¿Qué falla representa?',
          options: [
            { id: 'a', text: 'Antipatrones de backlog que impiden refinamiento y feedback temprano.' },
            { id: 'b', text: 'Elaboración progresiva saludable guiada por valor neto verificable.' },
            { id: 'c', text: 'Aplicación rigurosa del modelo de conversación de tres componentes.' },
            { id: 'd', text: 'Control óptimo de capacidad mediante lotes pequeños de liberación.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Backlog infinito, historias gigantes y deuda técnica ignorada destruyen la capacidad de decidir y aprender temprano.',
          feedbackIncorrect:
            'Consulta la diapositiva 24: un backlog sano se poda, refina progresivamente y visibiliza deuda técnica y criterios.',
        },
      ],
    },
    {
      familyId: 'u4-c13-f04',
      topicLabel: 'Acceptance Criteria vs. Definition of Done (DoD)',
      remediationSectionId: 'u4-c13-t02',
      sourceSlides: [22, 23],
      variants: [
        {
          variantId: 'u4-c13-f04-v1',
          prompt:
            '¿Qué diferencia esencial existe entre [[term:acceptance_criteria]] y [[term:dod]] en la entrega de software?',
          options: [
            { id: 'a', text: 'Uno valida requisitos propios del ítem y el otro calidad transversal.' },
            { id: 'b', text: 'Uno aplica solo al equipo técnico y el otro únicamente al área legal.' },
            { id: 'c', text: 'Uno se redacta tras desplegar y el otro antes de definir la visión.' },
            { id: 'd', text: 'Ambos significan únicamente que el código compila sin errores locales.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Muy bien. Los Acceptance Criteria verifican qué hace una historia puntual; la DoD es el estándar común de calidad para cualquier incremento liberable.',
          feedbackIncorrect:
            'Revisa las diapositivas 22–23: sin DoD transversal (pruebas, SAST, review, telemetría, deploy), "terminado" genera retrabajo.',
        },
        {
          variantId: 'u4-c13-f04-v2',
          prompt:
            'Una historia clínica digital pasa sus pruebas funcionales específicas, pero no tiene análisis SAST, logs ni procedimiento de reversión. ¿Puede marcarse como terminada?',
          options: [
            { id: 'a', text: 'Sí, porque cumplió los criterios funcionales redactados por el usuario.' },
            { id: 'b', text: 'No, porque incumple la [[term:dod]] compartida del producto digital.' },
            { id: 'c', text: 'Sí, porque la seguridad y observabilidad corresponden solo al cierre anual.' },
            { id: 'd', text: 'No, porque las historias de usuario prohíben realizar pruebas funcionales.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Cumplir Acceptance Criteria es necesario pero insuficiente si no se satisface el contrato completo de la DoD.',
          feedbackIncorrect:
            'Consulta la diapositiva 23: una DoD realista de 2026 incluye pruebas, SAST/SCA, code review, telemetría y despliegue con rollback.',
        },
      ],
    },
    {
      familyId: 'u4-c13-f05',
      topicLabel: 'Priorización por Valor: Matriz Valor×Esfuerzo y WSJF',
      remediationSectionId: 'u4-c13-t03',
      sourceSlides: [27, 28, 29, 30],
      variants: [
        {
          variantId: 'u4-c13-f05-v1',
          prompt:
            'Al aplicar [[term:wsjf]] para ordenar ítems heterogéneos cuando el tiempo importa, ¿qué magnitudes se dividen para priorizar?',
          options: [
            { id: 'a', text: 'Cost of Delay dividido entre Job Size para maximizar valor por tamaño.' },
            { id: 'b', text: 'Líneas de código estimadas divididas entre cantidad de desarrolladores.' },
            { id: 'c', text: 'Costo real acumulado dividido entre el presupuesto total del proyecto.' },
            { id: 'd', text: 'Cantidad de reuniones semanales dividida entre historias rechazadas.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. WSJF = Cost of Delay / Job Size, priorizando entregas con alto costo de espera y menor esfuerzo relativo.',
          feedbackIncorrect:
            'Revisa la diapositiva 29: Cost of Delay integra valor, criticidad temporal y reducción de riesgo, dividido por el tamaño del trabajo.',
        },
        {
          variantId: 'u4-c13-f05-v2',
          prompt:
            'En la matriz Valor × Esfuerzo, el equipo evalúa una función estética de Bajo Valor y Alto Esfuerzo mientras otra de Alto Valor y Bajo Esfuerzo espera turno. ¿Qué decidir?',
          options: [
            { id: 'a', text: 'Ejecutar primero la de alto valor y bajo esfuerzo y descartar la otra.' },
            { id: 'b', text: 'Desarrollar ambas en paralelo para mantener ocupados a los ingenieros.' },
            { id: 'c', text: 'Empezar por la de alto esfuerzo para quitarla rápido del tablero visual.' },
            { id: 'd', text: 'Asignar puntaje idéntico a ambas usando una fórmula matemática teatral.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Los quick wins (Alto Valor / Bajo Esfuerzo) tienen prioridad natural, y lo de Bajo Valor / Alto Esfuerzo debe eliminarse o cuestionarse.',
          feedbackIncorrect:
            'Consulta las diapositivas 28–29: priorizar es decidir qué NO hacer y capturar valor rápido sin matemática teatral.',
        },
      ],
    },
    {
      familyId: 'u4-c13-f06',
      topicLabel: 'Release Planning, Capacity vs. Velocity y Pronósticos',
      remediationSectionId: 'u4-c13-t04',
      sourceSlides: [32, 34, 35, 36],
      variants: [
        {
          variantId: 'u4-c13-f06-v1',
          prompt:
            'El equipo promedia una [[term:velocity]] histórica de 32 puntos, pero en el próximo ciclo dos integrantes salen de vacaciones reduciendo horas disponibles. ¿Qué dato manda al planificar?',
          options: [
            { id: 'a', text: 'La Capacity real del ciclo actual ajustada por ausencias y soporte.' },
            { id: 'b', text: 'El promedio de velocidad del equipo vecino de infraestructura cloud.' },
            { id: 'c', text: 'Un compromiso fijo de cuarenta puntos para compensar los feriados.' },
            { id: 'd', text: 'El total acumulado de puntos realizados desde el inicio del proyecto.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Velocity es referencia histórica para pronóstico, pero la selección de cada iteración se rige por la Capacity real del ciclo.',
          feedbackIncorrect:
            'Revisa la diapositiva 35: nunca confundas histórico (Velocity) con disponibilidad real del ciclo actual (Capacity), ni compares equipos.',
        },
        {
          variantId: 'u4-c13-f06-v2',
          prompt:
            'Un gerente exige comparar la [[term:velocity]] en story points de la célula móvil frente a la célula de pagos para premiar a la más rápida. ¿Por qué es un error?',
          options: [
            { id: 'a', text: 'Porque cada equipo calibra puntos según su escala interna, no estándar.' },
            { id: 'b', text: 'Porque la velocidad solo mide errores escapados en producción final.' },
            { id: 'c', text: 'Porque los puntos de historia equivalen exactamente a horas legales fijas.' },
            { id: 'd', text: 'Porque el [[term:release_plan]] prohíbe medir trabajo aceptado por ciclo.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Como advierte la diapositiva 35 y 48, Velocity es útil solo para pronóstico interno del mismo equipo; compararla induce inflación de puntos.',
          feedbackIncorrect:
            'Consulta las diapositivas 35 y 48: los story points son relativos a cada equipo; usa Throughput o outcomes si quieres observar flujo.',
        },
      ],
    },
    {
      familyId: 'u4-c13-f07',
      topicLabel: 'Kanban, Pull System, Límites WIP, Ley de Little y CFD',
      remediationSectionId: 'u4-c13-t05',
      sourceSlides: [39, 40, 41, 42, 43],
      variants: [
        {
          variantId: 'u4-c13-f07-v1',
          prompt:
            'En un tablero [[term:kanban]], el equipo mantiene un [[term:wip]] promedio de 12 ítems y un [[term:throughput]] estable de 3 ítems por semana. Según [[term:littles_law]], ¿cuál es el [[term:cycle_time]] promedio?',
          options: [
            { id: 'a', text: 'Aproximadamente cuatro semanas promedio por ítem en el sistema.' },
            { id: 'b', text: 'Aproximadamente treinta y seis semanas por exceso de arrastre.' },
            { id: 'c', text: 'Aproximadamente cero semanas porque el límite WIP anula las colas.' },
            { id: 'd', text: 'Aproximadamente nueve meses independientemente de la capacidad.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Cycle Time ≈ WIP / Throughput = 12 / 3 = 4 semanas. Bajar el WIP sin perder throughput reduce directamente la espera.',
          feedbackIncorrect:
            'Revisa la diapositiva 41: Ley de Little establece WIP ≈ Throughput × Cycle Time.',
        },
        {
          variantId: 'u4-c13-f07-v2',
          prompt:
            'En un [[term:cfd]] observas que la banda de Review se ensancha rápido mientras Build sigue produciendo sin parar. ¿Qué decisión de flujo corrige el problema?',
          options: [
            { id: 'a', text: 'Contratar más programadores para acelerar la columna Build todavía más.' },
            { id: 'b', text: 'Limitar WIP previo y mover capacidad del equipo a destrabar Review.' },
            { id: 'c', text: 'Quitar todos los límites WIP del tablero para aceptar más tarjetas.' },
            { id: 'd', text: 'Ocultar la columna Review dentro de Done para suavizar la gráfica.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Muy bien. El cuello de botella manda el ritmo del sistema: optimizar antes de Review solo agranda la cola; un sistema Pull ayuda al cuello de botella.',
          feedbackIncorrect:
            'Consulta las diapositivas 39, 42 y 43: una banda que se ensancha en el CFD marca exactamente dónde se acumula el cuello de botella.',
        },
      ],
    },
    {
      familyId: 'u4-c13-f08',
      topicLabel: 'Métricas Ágiles (Lead/Cycle Time, Throughput, Burnup) y Peligros',
      remediationSectionId: 'u4-c13-t06',
      sourceSlides: [47, 48, 49, 50],
      variants: [
        {
          variantId: 'u4-c13-f08-v1',
          prompt:
            '¿Por qué el gráfico Burnup suele superar al Burndown simple cuando el negocio agrega historias nuevas durante la ejecución del proyecto?',
          options: [
            { id: 'a', text: 'Porque muestra por separado avance completado y cambios del alcance total.' },
            { id: 'b', text: 'Porque oculta las historias agregadas para mantener estable la línea base.' },
            { id: 'c', text: 'Porque sustituye todas las pruebas de calidad mediante puntos estimados.' },
            { id: 'd', text: 'Porque mide exclusivamente las líneas de código escritas cada viernes.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. En un Burnup ves claramente si la línea del alcance total subió al mismo tiempo que el trabajo realizado.',
          feedbackIncorrect:
            'Revisa la diapositiva 49: en un Burndown puro, el trabajo nuevo puede hacer parecer que el equipo retrocedió o no avanzó.',
        },
        {
          variantId: 'u4-c13-f08-v2',
          prompt:
            '¿Qué distingue al [[term:lead_time]] frente al [[term:cycle_time]] al evaluar la agilidad de entrega de un requerimiento?',
          options: [
            { id: 'a', text: 'Lead Time cubre desde la solicitud hasta uso; Cycle Time desde el inicio.' },
            { id: 'b', text: 'Lead Time mide solo tiempo de despliegue y Cycle Time mide vacaciones.' },
            { id: 'c', text: 'Ambos empiezan únicamente después de cerrar el contrato con el cliente.' },
            { id: 'd', text: 'Lead Time cuenta defectos totales y Cycle Time cuenta horas facturadas.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Lead Time refleja la experiencia total de espera desde que el cliente pide algo; Cycle Time mide desde que el equipo empieza a trabajarlo hasta terminarlo.',
          feedbackIncorrect:
            'Consulta la diapositiva 47: Solicitud → Inicio → Terminado → Uso marca la diferencia entre Lead Time y Cycle Time.',
        },
      ],
    },
    {
      familyId: 'u4-c13-f09',
      topicLabel: 'CI/CD, DevSecOps, Gobernanza Híbrida y Tailoring Log',
      remediationSectionId: 'u4-c13-t07',
      sourceSlides: [54, 56, 57, 59, 62],
      variants: [
        {
          variantId: 'u4-c13-f09-v1',
          prompt:
            '¿Cómo logra un sistema de entrega maduro aplicar [[term:devsecops]] y gobernanza híbrida sin convertir la seguridad en un cuello de botella final?',
          options: [
            { id: 'a', text: 'Integra seguridad automatizada en [[term:cicd]] dentro de controles fijos.' },
            { id: 'b', text: 'Pospone todas las revisiones de vulnerabilidades para el mes posterior.' },
            { id: 'c', text: 'Deja que cada sprint elimine controles legales y topes presupuestarios.' },
            { id: 'd', text: 'Reemplaza la integración continua por despliegues manuales semestrales.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Seguridad y calidad viven dentro del pipeline continuo como capacidad de entrega, mientras los límites regulatorios permanecen fijos.',
          feedbackIncorrect:
            'Revisa las diapositivas 54, 56 y 57: DevSecOps automatiza controles en el flujo y la gobernanza híbrida fija lo no negociable.',
        },
        {
          variantId: 'u4-c13-f09-v2',
          prompt:
            'Al detectar que los defectos escapados aumentan, un equipo registra en su Tailoring Decision Log añadir SAST a la DoD y medir escapes tras un release. ¿Qué demuestra?',
          options: [
            { id: 'a', text: 'Mejora continua de [[term:tailoring]] con hipótesis y métrica verificable.' },
            { id: 'b', text: 'Falta de planificación inicial que obliga a abandonar la metodología.' },
            { id: 'c', text: 'Uso de métricas de vigilancia individual para sancionar programadores.' },
            { id: 'd', text: 'Reemplazo del aprendizaje en curso por un documento guardado al cierre.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Un cambio en la forma de trabajar respaldado por señal, hipótesis, métrica y fecha de revisión evidencia tailoring continuo real.',
          feedbackIncorrect:
            'Consulta las diapositivas 59–62: el paso 4 del tailoring es inspeccionar y adaptar el proceso con experimentos medibles.',
        },
      ],
    },
    {
      familyId: 'u4-c13-f10',
      topicLabel: 'Agile Theatre, DORA 2025 y Caso "Hay que salir en 8 semanas"',
      remediationSectionId: 'u4-c13-case',
      sourceSlides: [2, 75, 81],
      variants: [
        {
          variantId: 'u4-c13-f10-v1',
          prompt:
            'Un equipo ejecuta dailies de 45 minutos, conserva un tablero [[term:kanban]] sin límites [[term:wip]] y trabaja sprints con alcance anual fijo donde el PO no prioriza. ¿Qué ocurre?',
          options: [
            { id: 'a', text: 'Sufre [[term:agile_theatre]] porque imita rituales sin adaptar ni decidir.' },
            { id: 'b', text: 'Opera un sistema híbrido de alto desempeño validado por métricas DORA.' },
            { id: 'c', text: 'Maximiza el flujo continuo mediante arrastre estricto y lotes pequeños.' },
            { id: 'd', text: 'Demuestra madurez en priorización económica mediante WSJF continuo.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Cumplir ceremonias vacías sin autoridad de priorización, sin límites de flujo ni aprendizaje real es puro Agile Theatre.',
          feedbackIncorrect:
            'Revisa la diapositiva 75: ser ágil exige capacidad real de adaptación por evidencia y valor, no rituales decorativos.',
        },
        {
          variantId: 'u4-c13-f10-v2',
          prompt:
            'En el caso "Hay que salir en 8 semanas" con 62 ítems, P85 de 11 días, 2 integraciones y DoD manual, si además introduces IA sin cambiar controles, ¿qué advierte DORA 2025?',
          options: [
            { id: 'a', text: 'La IA amplifica debilidades del sistema y exige recortar, limitar WIP y DoD.' },
            { id: 'b', text: 'La IA resolverá las dos integraciones externas sin pruebas automatizadas.' },
            { id: 'c', text: 'Conviene mantener los 62 ítems completos aumentando el WIP al máximo.' },
            { id: 'd', text: 'Las pruebas manuales bastan cuando aumenta la velocidad de código generado.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. DORA 2025 demuestra que la IA amplifica el sistema actual: sin recortar el Release 1, bajar WIP y automatizar DoD, solo acelera el caos.',
          feedbackIncorrect:
            'Consulta las diapositivas 2, 51 y 81: ante presión extrema y DoD débil, hay que priorizar un release mínimo, limitar WIP y reforzar calidad.',
        },
      ],
    },
  ],
};

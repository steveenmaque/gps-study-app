import type { ClassQuiz } from '@/types/curriculum';

export const quizU3C11: ClassQuiz = {
  classId: 'u3-c11',
  passingPercent: 80,
  sessionSize: 10,
  families: [
    {
      familyId: 'u3-c11-f01',
      topicLabel: 'Monitoreo vs. Control y Escalera Dato-Decisión',
      remediationSectionId: 'u3-c11-t01',
      sourceSlides: [7, 9, 10],
      variants: [
        {
          variantId: 'u3-c11-f01-v1',
          prompt:
            'Un equipo envía cada viernes un correo con el avance porcentual de tareas, pero nadie ajusta prioridades ni frena bloqueos cuando el ritmo cae. ¿Qué falta según [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'Falta ejercer el control para decidir acciones y regular el sistema.' },
            { id: 'b', text: 'Falta aumentar la cantidad de gráficos decorativos en el informe semanal.' },
            { id: 'c', text: 'Falta reemplazar la línea base original por metas informales semanales.' },
            { id: 'd', text: 'Falta trasladar al equipo de desarrollo la aprobación presupuestal anual.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Monitorear es recolectar y reportar datos; controlar exige decidir acciones correctivas o preventivas para corregir el rumbo.',
          feedbackIncorrect:
            'Revisa la diapositiva 7: reportar estatus sin intervenir no constituye control en PMBOK® 8.',
        },
        {
          variantId: 'u3-c11-f01-v2',
          prompt:
            'Al analizar el corte semanal detectas un [[term:cpi]] de 0.88 y 3 hitos en riesgo por cuello de botella en integración. ¿Qué paso sigue en la escalera de control?',
          options: [
            { id: 'a', text: 'Guardar los datos históricos sin modificar las asignaciones actuales.' },
            { id: 'b', text: 'Tomar una decisión concreta como reducir [[term:wip]] y reasignar apoyo.' },
            { id: 'c', text: 'Esperar hasta el cierre del proyecto para documentar la desviación.' },
            { id: 'd', text: 'Cambiar el color del semáforo ejecutivo a verde por tranquilidad.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. La secuencia Dato → Información → Insight debe desembocar en Decisión, Acción y Outcome.',
          feedbackIncorrect:
            'Recuerda la diapositiva 10: el insight sobre el cuello de botella debe activar una decisión y acción inmediata.',
        },
      ],
    },
    {
      familyId: 'u3-c11-f02',
      topicLabel: 'Leading vs. Lagging Indicators y Tolerancias RAG',
      remediationSectionId: 'u3-c11-t01',
      sourceSlides: [11, 12, 13],
      variants: [
        {
          variantId: 'u3-c11-f02-v1',
          prompt:
            '¿Cuál de estas métricas actúa como [[term:leading_indicator]] para anticipar problemas antes de incumplir un hito de entrega?',
          options: [
            { id: 'a', text: 'La cantidad de entregables rechazados en producción el mes pasado.' },
            { id: 'b', text: 'El costo real acumulado registrado al cerrar el trimestre anterior.' },
            { id: 'c', text: 'Las historias bloqueadas más de cuarenta y ocho horas y caída de cobertura.' },
            { id: 'd', text: 'La multa contractual pagada tras incumplir la fecha de salida a vivo.' },
          ],
          correctOptionId: 'c',
          feedbackCorrect:
            'Muy bien. Bloqueos prolongados, utilización excesiva y caída de cobertura de pruebas anticipan fallas futuras.',
          feedbackIncorrect:
            'Distingue señales tempranas de hechos consumados: multas, costos pasados o rechazos ya ocurridos son lagging indicators.',
        },
        {
          variantId: 'u3-c11-f02-v2',
          prompt:
            'Tu plan fija que un [[term:spi]] inferior a 0.90 durante dos cortes seguidos activa alerta roja. ¿Qué corresponde al cumplirse esa condición?',
          options: [
            { id: 'a', text: 'Dejar que cada desarrollador ajuste silenciosamente sus fechas de entrega.' },
            { id: 'b', text: 'Activar un plan de recuperación y escalar la decisión al [[term:sponsor]].' },
            { id: 'c', text: 'Eliminar el indicador de cronograma para evitar fricción con la gerencia.' },
            { id: 'd', text: 'Esperar otros cuatro cortes para confirmar si la tendencia se revierte sola.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Cuando se excede el umbral rojo definido, el protocolo exige escalamiento y plan de recuperación con responsable.',
          feedbackIncorrect:
            'Revisa la diapositiva 13: los umbrales RAG existen para disparar planes de recuperación y escalamiento oportuno.',
        },
      ],
    },
    {
      familyId: 'u3-c11-f03',
      topicLabel: 'Dashboards, Flujo WPD-WPI-WPR y Antipatrones',
      remediationSectionId: 'u3-c11-t02',
      sourceSlides: [20, 21, 22, 23, 24],
      variants: [
        {
          variantId: 'u3-c11-f03-v1',
          prompt:
            'Un [[term:dashboard]] dirigido al [[term:steering_committee]] muestra treinta gráficos diarios de commits, líneas de código y semáforos sin explicación. ¿Qué antipatrón domina?',
          options: [
            { id: 'a', text: 'Combina exceso de datos sin audiencia clara, vanity metrics y RAG subjetivo.' },
            { id: 'b', text: 'Aplica correctamente el principio de una pregunta por visual y contexto.' },
            { id: 'c', text: 'Sustituye la contabilidad financiera mediante análisis probabilístico P80.' },
            { id: 'd', text: 'Optimiza el tiempo ejecutivo permitiendo leer decisiones en treinta segundos.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Un tablero ejecutivo debe limitarse a pocas métricas accionables con narrativa ejecutiva, nunca un cementerio de gráficos.',
          feedbackIncorrect:
            'Revisa las diapositivas 22–24: commits y líneas de código no miden valor, y 30 gráficos sin narrativa violan la regla de audiencia.',
        },
        {
          variantId: 'u3-c11-f03-v2',
          prompt:
            '¿Cómo transforma el control integrado el dato crudo "AC = S/ 280k" hasta convertirlo en un Work Performance Report útil?',
          options: [
            { id: 'a', text: 'Copia la factura contable sin cruzarla con avance físico ni presupuesto.' },
            { id: 'b', text: 'Contextualiza a [[term:cpi]] = 0.86, proyecta [[term:eac]] y propone recuperación.' },
            { id: 'c', text: 'Oculta el costo real para evitar discusiones incómodas en el comité mensual.' },
            { id: 'd', text: 'Convierte los soles gastados en puntos de historia promedio por sprint.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. WPD pasa a WPI mediante análisis de índices y culmina en WPR al sintetizar pronóstico y decisión requerida.',
          feedbackIncorrect:
            'Consulta la diapositiva 20: un reporte de desempeño sintetiza información analizada para activar decisiones, no copia datos sueltos.',
        },
      ],
    },
    {
      familyId: 'u3-c11-f04',
      topicLabel: 'Control de Alcance: Scope Creep, Gold Plating y Cambio Legítimo',
      remediationSectionId: 'u3-c11-t03',
      sourceSlides: [32, 34, 35, 36],
      variants: [
        {
          variantId: 'u3-c11-f04-v1',
          prompt:
            'Durante el sprint, un programador añade un exportador avanzado que nadie pidió ni figura en el [[term:product_backlog]] ni aporta valor validado. ¿Cómo se clasifica?',
          options: [
            { id: 'a', text: 'Corresponde a [[term:gold_plating]] por agregar funciones sin requerimiento.' },
            { id: 'b', text: 'Corresponde a un cambio legítimo respaldado por caso de negocio sólido.' },
            { id: 'c', text: 'Corresponde a una mejora obligatoria de la ruta crítica del cronograma.' },
            { id: 'd', text: 'Corresponde a una reserva financiera autorizada para contingencias técnicas.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Bien. Gold plating consiste en agregar características "porque podemos", consumiendo capacidad en esfuerzo no trazable.',
          feedbackIncorrect:
            'Revisa la diapositiva 34: agregar funcionalidad no solicitada sin valor validado es Gold Plating.',
        },
        {
          variantId: 'u3-c11-f04-v2',
          prompt:
            'En un lanzamiento de 18 funcionalidades, llegan 4 nuevas solicitudes sin ampliar fecha ni presupuesto mientras 2 ya aceptadas requieren retrabajo. ¿Qué decisión es correcta?',
          options: [
            { id: 'a', text: 'Aceptar las 4 nuevas funciones dentro del ciclo actual para complacer al cliente.' },
            { id: 'b', text: 'Valorar las nuevas funciones, repriorizar el lanzamiento y escalar si excede.' },
            { id: 'c', text: 'Ignorar las 2 funciones con retrabajo porque figuraban como aceptadas antes.' },
            { id: 'd', text: 'Suspender los gráficos burnup para evitar mostrar el crecimiento del alcance.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Controlar el alcance implica no meter todo a ciegas: se evalúa valor, se reprioriza según capacidad y se escala si supera tolerancias.',
          feedbackIncorrect:
            'Consulta la diapositiva 36: sumar 22 % de alcance sin ajustar capacidad ni repriorizar genera scope creep y colapsa la calidad.',
        },
      ],
    },
    {
      familyId: 'u3-c11-f05',
      topicLabel: 'Control de Cronograma, Data Date, P50/P80 y DORA',
      remediationSectionId: 'u3-c11-t04',
      sourceSlides: [39, 40, 41, 43, 44],
      variants: [
        {
          variantId: 'u3-c11-f05-v1',
          prompt:
            '¿Por qué la diapositiva 41 recomienda comunicar un [[term:forecast]] de lanzamiento como P50 = 18 de octubre y P80 = 31 de octubre en vez de un solo día?',
          options: [
            { id: 'a', text: 'Porque permite ocultar los retrasos reales de la ruta crítica ante auditoría.' },
            { id: 'b', text: 'Porque comunica incertidumbre y nivel de confianza sin confundir precisión con certeza.' },
            { id: 'c', text: 'Porque elimina la necesidad de fijar una fecha de corte única en el plan.' },
            { id: 'd', text: 'Porque sustituye completamente el control de dependencias y bloqueos diarios.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. P50 ofrece el escenario central y P80 brinda un compromiso conservador con 80 % de probabilidad de cumplimiento.',
          feedbackIncorrect:
            'Revisa las diapositivas 41 y 73: una fecha única crea falsa certeza cuando hay alta incertidumbre técnica.',
        },
        {
          variantId: 'u3-c11-f05-v2',
          prompt:
            'Un tablero muestra un [[term:cycle_time]] promedio de 4 días, pero al inspeccionar las edades abiertas aparece un ítem bloqueado hace 21 días. ¿Qué revela?',
          options: [
            { id: 'a', text: 'Que el promedio oculta una cola crítica que exige revisar su bloqueo hoy.' },
            { id: 'b', text: 'Que la velocidad del equipo es óptima y no requiere intervención de flujo.' },
            { id: 'c', text: 'Que el indicador de despliegue fallido en producción superó el cien por ciento.' },
            { id: 'd', text: 'Que la fecha de corte debe moverse al mes siguiente para suavizar el dato.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Mirar únicamente el promedio oculta colas envejecidas por dependencias externas o bloqueos sin resolver.',
          feedbackIncorrect:
            'Consulta la diapositiva 44: el control de flujo analiza la distribución y pregunta qué ítems envejecen y por qué.',
        },
      ],
    },
    {
      familyId: 'u3-c11-f06',
      topicLabel: 'EVM Base: PV, EV, AC, CV, SV, CPI y SPI',
      remediationSectionId: 'u3-c11-t05',
      sourceSlides: [47, 48, 49, 52],
      variants: [
        {
          variantId: 'u3-c11-f06-v1',
          prompt:
            'En un proyecto de plataforma clínica tienes [[term:pv]] = S/ 300k, [[term:ev]] = S/ 240k y [[term:ac]] = S/ 280k. ¿Qué diagnóstico exacto arrojan [[term:cpi]] y [[term:spi]]?',
          options: [
            { id: 'a', text: 'CPI = 0.86 y SPI = 0.80, mostrando sobrecosto y atraso simultáneos.' },
            { id: 'b', text: 'CPI = 1.16 y SPI = 1.25, mostrando ahorro y adelanto significativo.' },
            { id: 'c', text: 'CPI = 0.80 y SPI = 0.86, indicando que solo falla el cronograma.' },
            { id: 'd', text: 'CPI = 0.93 y SPI = 1.07, indicando que el ritmo compensa el gasto.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. CPI = 240/280 ≈ 0.86 (S/ 0.86 ganado por cada sol gastado) y SPI = 240/300 = 0.80 (80 % del ritmo planificado).',
          feedbackIncorrect:
            'Recuerda: CPI = EV/AC (240/280) y SPI = EV/PV (240/300). Ambos menores a 1.0 indican sobrecosto y atraso.',
        },
        {
          variantId: 'u3-c11-f06-v2',
          prompt:
            'Con [[term:pv]] = S/ 450k, [[term:ev]] = S/ 360k y [[term:ac]] = S/ 420k, ¿cuáles son las variaciones monetarias [[term:cv]] y [[term:sv]]?',
          options: [
            { id: 'a', text: 'CV = +60k favorable y SV = +90k adelantado respecto al plan.' },
            { id: 'b', text: 'CV = −90k por sobrecosto y SV = −60k por retraso en el avance.' },
            { id: 'c', text: 'CV = −60k por sobrecosto y SV = −90k por retraso en el avance.' },
            { id: 'd', text: 'CV = −30k por ajuste menor y SV = −40k por holgura consumida.' },
          ],
          correctOptionId: 'c',
          feedbackCorrect:
            'Correcto. CV = EV − AC = 360 − 420 = −60k y SV = EV − PV = 360 − 450 = −90k.',
          feedbackIncorrect:
            'Verifica las fórmulas de variación: CV = EV − AC y SV = EV − PV; en ambas se resta desde EV.',
        },
      ],
    },
    {
      familyId: 'u3-c11-f07',
      topicLabel: 'EVM Pronósticos: EAC, ETC, VAC, TCPI y límites de SPI',
      remediationSectionId: 'u3-c11-t05',
      sourceSlides: [50, 51, 53, 54, 55],
      variants: [
        {
          variantId: 'u3-c11-f07-v1',
          prompt:
            'Un proyecto tiene [[term:bac]] = S/ 600k, EV = S/ 240k y AC = S/ 280k. Si la eficiencia de costo actual continúa, ¿cuánto será el [[term:eac]] y el [[term:tcpi]] para salvar el BAC?',
          options: [
            { id: 'a', text: 'EAC ≈ S/ 700k y TCPI = 1.125 exigiendo subir eficiencia restante.' },
            { id: 'b', text: 'EAC ≈ S/ 640k y TCPI = 0.86 manteniendo exactamente el mismo ritmo.' },
            { id: 'c', text: 'EAC ≈ S/ 520k y TCPI = 0.75 generando un superávit garantizado.' },
            { id: 'd', text: 'EAC ≈ S/ 880k y TCPI = 1.45 porque se suma todo el AC al BAC.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Muy bien. CPI = 240/280 = 6/7; EAC = 600 / (6/7) = 700k; TCPI = (600 − 240)/(600 − 280) = 360/320 = 1.125.',
          feedbackIncorrect:
            'Revisa las fórmulas de las diapositivas 50–51: EAC₁ = BAC / CPI y TCPI(BAC) = (BAC − EV) / (BAC − AC).',
        },
        {
          variantId: 'u3-c11-f07-v2',
          prompt:
            'El director del módulo clínico afirma que como [[term:spi]] = 0.80, el proyecto terminará exactamente con 20 % más de días calendario. ¿Por qué es erróneo?',
          options: [
            { id: 'a', text: 'Porque SPI solo puede calcularse cuando el proyecto ya fue cerrado.' },
            { id: 'b', text: 'Porque SPI mide valor monetario avanzado y no la ruta crítica real.' },
            { id: 'c', text: 'Porque SPI equivale al costo adicional por hora de desarrollador senior.' },
            { id: 'd', text: 'Porque un SPI menor a uno significa que el equipo ahorró presupuesto.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Como advierte la diapositiva 53, SPI expresa eficiencia de avance en unidades monetarias, no días calendario ni dependencias críticas.',
          feedbackIncorrect:
            'Recuerda la advertencia de la diapositiva 53: para pronosticar fechas se requiere cronograma actualizado, ruta crítica e hitos.',
        },
      ],
    },
    {
      familyId: 'u3-c11-f08',
      topicLabel: 'Control de Recursos, Bus Factor e Interesados',
      remediationSectionId: 'u3-c11-t06',
      sourceSlides: [58, 59, 60, 63, 64],
      variants: [
        {
          variantId: 'u3-c11-f08-v1',
          prompt:
            'El reporte de capacidad muestra al equipo de Datos al 121 % de demanda y con un [[term:bus_factor]] igual a 1 en migración. ¿Qué riesgo real enfrenta el proyecto?',
          options: [
            { id: 'a', text: 'Aumento de productividad sostenible gracias a la presión de entregas diarias.' },
            { id: 'b', text: 'Colas, pérdida de calidad y parálisis si falta esa única persona clave.' },
            { id: 'c', text: 'Capacidad ociosa que obliga a reducir el número de pruebas automatizadas.' },
            { id: 'd', text: 'Eliminación automática de dependencias con los proveedores externos de API.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Demanda >100 % provoca multitarea y colas, mientras Bus Factor = 1 concentra conocimiento crítico en un solo punto de falla.',
          feedbackIncorrect:
            'Revisa las diapositivas 58–59: superar 100 % de capacidad no produce más valor, sino colas, aging y vulnerabilidad ante ausencias.',
        },
        {
          variantId: 'u3-c11-f08-v2',
          prompt:
            'Para evaluar la salud del equipo y la comunicación con interesados sin crear incentivos perversos, ¿qué par de métricas conviene monitorear?',
          options: [
            { id: 'a', text: 'Líneas de código escritas por día y total de correos enviados al cliente.' },
            { id: 'b', text: 'Ranking individual de velocidad y horas conectado frente a la pantalla.' },
            { id: 'c', text: 'Tiempo de trabajo bloqueado y latencia de decisión de temas escalados.' },
            { id: 'd', text: 'Cantidad de commits diarios y número de reuniones realizadas por semana.' },
          ],
          correctOptionId: 'c',
          feedbackCorrect:
            'Exacto. Medir el sistema (blocked time, handoff delay, decision latency) detecta fricciones reales sin fomentar metric gaming.',
          feedbackIncorrect:
            'Consulta las diapositivas 60 y 63: líneas de código, commits o número de reuniones son métricas tóxicas o vanity metrics.',
        },
      ],
    },
    {
      familyId: 'u3-c11-f09',
      topicLabel: 'Control de Riesgos, Riesgo vs. Issue e IA Copiloto',
      remediationSectionId: 'u3-c11-t07',
      sourceSlides: [67, 69, 73, 74, 75],
      variants: [
        {
          variantId: 'u3-c11-f09-v1',
          prompt:
            'Esta mañana el certificado del proveedor de pagos expiró y bloqueó todas las pruebas de cobro en integración. ¿Cómo debe registrarse y controlarse?',
          options: [
            { id: 'a', text: 'Como riesgo potencial dentro de la reserva de gestión a largo plazo.' },
            { id: 'b', text: 'Como incidente en el [[term:issue_log]] con severidad, dueño y plazo.' },
            { id: 'c', text: 'Como lección aprendida opcional que se documentará al finalizar el año.' },
            { id: 'd', text: 'Como ventaja competitiva dentro del registro de oportunidades futuras.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Un evento que ya ocurrió y afecta hoy al proyecto es un Issue, no un riesgo incierto futuro.',
          feedbackIncorrect:
            'Revisa la diapositiva 69: riesgo es evento incierto futuro con trigger; issue es condición actual que exige dueño y fecha límite.',
        },
        {
          variantId: 'u3-c11-f09-v2',
          prompt:
            'Según el informe DORA 2025 y el apéndice de IA de [[term:pmbok]] 8, ¿qué efecto ocurre cuando un equipo adopta IA sin controles de calidad y validación humana?',
          options: [
            { id: 'a', text: 'Sube la producción aparente pero crece el retrabajo y cae la estabilidad.' },
            { id: 'b', text: 'Desaparece por completo la necesidad de mantener líneas base o auditoría.' },
            { id: 'c', text: 'Se eliminan las alucinaciones y los sesgos históricos de forma automática.' },
            { id: 'd', text: 'Se garantiza cumplimiento regulatorio inmediato sin revisión de seguridad.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. DORA 2025 halló que la IA amplifica el sistema existente: acelera el throughput pero empeora la estabilidad si faltan controles.',
          feedbackIncorrect:
            'Consulta las diapositivas 74–75: la IA actúa como copiloto con trazabilidad humana; sin controles amplifica fallas e inestabilidad.',
        },
      ],
    },
    {
      familyId: 'u3-c11-f10',
      topicLabel: 'Diagnóstico de Casos: VA SAM & UK Pensions Dashboards',
      remediationSectionId: 'u3-c11-case',
      sourceSlides: [77, 78],
      variants: [
        {
          variantId: 'u3-c11-f10-v1',
          prompt:
            'En la auditoría GAO-26-108641 al programa VA Software Asset Management en 2026, existían planes de dashboards y reportes previstos, pero no estaban operando. ¿Qué enseña?',
          options: [
            { id: 'a', text: 'Que redactar políticas en borrador basta para aprobar auditorías públicas.' },
            { id: 'b', text: 'Que un marco sin línea base, cadencia, dueño ni datos no controla nada.' },
            { id: 'c', text: 'Que los programas estatales deben evitar cronogramas integrados formales.' },
            { id: 'd', text: 'Que el monitoreo trimestral reemplaza la estimación completa de costos.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Tener dashboards en papel sin ejecutar revisiones ni contar con cronograma y costos integrados equivale a volar a ciegas.',
          feedbackIncorrect:
            'Revisa el caso VA SAM (diapositiva 77): el control exige baseline aprobado, cadencia ejecutada, dueño, datos y acción.',
        },
        {
          variantId: 'u3-c11-f10-v2',
          prompt:
            'El programa británico Pensions Dashboards acumuló +23 % en costo y +2 años de extensión según el NAO. ¿Qué combinación de factores explicó la falla de control?',
          options: [
            { id: 'a', text: 'Exceso de pruebas automatizadas y reducción voluntaria de funcionalidades.' },
            { id: 'b', text: 'Falta de habilidades digitales, gobernanza ineficaz y costos de proveedores.' },
            { id: 'c', text: 'Uso exclusivo de tableros de una página con ocho indicadores clave.' },
            { id: 'd', text: 'Comunicación anticipada de fechas probabilísticas P50 y P80 al directorio.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. El NAO señaló carencia de capacidades digitales, gobernanza débil y alza de proveedores: el monitoreo debe ser integral.',
          feedbackIncorrect:
            'Consulta la diapositiva 78: controlar solo el gasto interno sin vigilar skills, proveedores ni gobernanza produce desviaciones masivas.',
        },
      ],
    },
  ],
};

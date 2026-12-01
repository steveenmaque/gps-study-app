import type { ClassQuiz } from '@/types/curriculum';

export const quizU2C07: ClassQuiz = {
  classId: 'u2-c07',
  passingPercent: 80,
  sessionSize: 10,
  families: [
    {
      familyId: 'u2-c07-f01',
      topicLabel: 'Costo, Precio, Presupuesto y Cash Flow',
      remediationSectionId: 'u2-c07-t01',
      sourceSlides: [11, 23],
      variants: [
        {
          variantId: 'u2-c07-f01-v1',
          prompt:
            'Un proyecto de software tiene presupuesto total suficiente, pero el proveedor exige pagar 60 % en el segundo trimestre cuando los fondos corporativos llegan recién en el tercero. ¿Qué falla aquí?',
          options: [
            { id: 'a', text: 'Falla la estimación paramétrica por omitir licencias de base.' },
            { id: 'b', text: 'Falla la sincronización del flujo de caja con los desembolsos.' },
            { id: 'c', text: 'Falla la conversión entre precio comercial y costo horario interno.' },
            { id: 'd', text: 'Falla la distribución de horas críticas dentro del calendario mensual.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Un proyecto viable en presupuesto total puede volverse inviable por timing de flujo de caja y requisitos de financiamiento.',
          feedbackIncorrect:
            'Revisa la distinción entre presupuesto y cash flow en el Tema 1: importa cuándo entra y sale el dinero, no solo cuánto suma al final.',
        },
        {
          variantId: 'u2-c07-f01-v2',
          prompt:
            'Al comparar la factura cobrada por una consultora externa frente a las horas reales invertidas por su equipo técnico, ¿qué par de conceptos estás diferenciando?',
          options: [
            { id: 'a', text: 'Distingues precio pactado frente a costo de recursos.' },
            { id: 'b', text: 'Distingues gasto de capital frente a flujo de caja operativo.' },
            { id: 'c', text: 'Distingues reserva de gestión frente a línea base anual.' },
            { id: 'd', text: 'Distingues valor ganado frente a estimación ascendente total.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Costo mide los recursos consumidos para producir el trabajo; precio incluye además margen comercial, impuestos y prima de riesgo.',
          feedbackIncorrect:
            'Recuerda la diapositiva 11: Costo equivale a recursos consumidos y Precio al monto cobrado o pagado incluyendo margen y riesgo.',
        },
      ],
    },
    {
      familyId: 'u2-c07-f02',
      topicLabel: 'CapEx, OpEx, TCO y FinOps',
      remediationSectionId: 'u2-c07-t01',
      sourceSlides: [12, 13, 25],
      variants: [
        {
          variantId: 'u2-c07-f02-v1',
          prompt:
            'Una clínica elige una plataforma SaaS barata de instalar, pero al tercer año descubre tarifas altas de suscripción y migración imposible. ¿Qué análisis omitió al decidir?',
          options: [
            { id: 'a', text: 'Omitió el cálculo de holgura total en el diagrama de red inicial.' },
            { id: 'b', text: 'Omitió el análisis del [[term:tco]] completo hasta la salida.' },
            { id: 'c', text: 'Omitió el desglose horario por paquete mediante técnica análoga.' },
            { id: 'd', text: 'Omitió asignar una reserva de gestión igual al diez por ciento fijo.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Muy bien. El TCO abarca adquirir, implementar, operar, cambiar/escalar y salir, evitando trampas de bajo precio inicial.',
          feedbackIncorrect:
            'Revisa el Tema 1: mirar solo la implementación oculta OpEx creciente y costos de migración o lock-in al salir.',
        },
        {
          variantId: 'u2-c07-f02-v2',
          prompt:
            '¿Cómo clasifica una organización el consumo mensual de tokens de IA, suscripciones SaaS y soporte continuo frente a la inversión inicial capitalizable en servidores?',
          options: [
            { id: 'a', text: 'Tokens, SaaS y soporte son [[term:opex]]; los servidores son [[term:capex]].' },
            { id: 'b', text: 'Los servidores son [[term:opex]]; las suscripciones mensuales son [[term:capex]].' },
            { id: 'c', text: 'Ambos rubros pertenecen exclusivamente a la reserva de contingencia.' },
            { id: 'd', text: 'Ambos conceptos se registran fuera del sistema financiero del proyecto.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. OpEx agrupa gastos operativos recurrentes ligados al uso y FinOps; CapEx agrupa activos capitalizables según política contable.',
          feedbackIncorrect:
            'Distingue CapEx (inversión capitalizable en activos de largo plazo) de OpEx (gasto operativo recurrente que escala con el uso).',
        },
      ],
    },
    {
      familyId: 'u2-c07-f03',
      topicLabel: 'Técnicas de estimación y PERT de costos',
      remediationSectionId: 'u2-c07-t01',
      sourceSlides: [14, 15, 17, 18],
      variants: [
        {
          variantId: 'u2-c07-f03-v1',
          prompt:
            'Para estimar un módulo de IA en SaludConecta obtienes escenario optimista O = 25k, más probable M = 30k y pesimista P = 42k. Aplicando [[term:pert]], ¿cuál es el costo esperado aproximado?',
          options: [
            { id: 'a', text: 'Resulta treinta y dos mil trescientos dólares usando promedio simple.' },
            { id: 'b', text: 'Resulta treinta y un mil ciento setenta dólares ponderando el probable.' },
            { id: 'c', text: 'Resulta veintiocho mil quinientos dólares ajustado por desviación.' },
            { id: 'd', text: 'Resulta treinta y cinco mil dólares sumando reserva fija adicional.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. E = (25 + 4×30 + 42) / 6 = 187 / 6 = US$ 31.17k, ponderando cuatro veces el escenario más probable.',
          feedbackIncorrect:
            'Aplica la fórmula PERT: E = (O + 4M + P) / 6. Con O=25, M=30 y P=42 se obtiene 187 / 6 ≈ 31.17k.',
        },
        {
          variantId: 'u2-c07-f03-v2',
          prompt:
            'Con requisitos aún preliminares, un analista entrega un presupuesto cerrado de "S/ 483,217.35" sin detallar supuestos ni fuentes. ¿Qué principio de estimación vulnera?',
          options: [
            { id: 'a', text: 'Vulnera el principio de evitar falsa precisión declarando rangos.' },
            { id: 'b', text: 'Vulnera la obligación de multiplicar toda partida por tres puntos.' },
            { id: 'c', text: 'Vulnera la regla contable de separar ingresos de egresos diarios.' },
            { id: 'd', text: 'Vulnera la prohibición de usar referencias de proyectos previos.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Mostrar céntimos cuando el alcance es inmaduro crea falsa precisión; es más profesional usar rangos y supuestos explícitos.',
          feedbackIncorrect:
            'Revisa la diapositiva 14: el nivel de detalle debe ser coherente con la madurez del alcance, evitando falsa precisión.',
        },
      ],
    },
    {
      familyId: 'u2-c07-f04',
      topicLabel: 'Cost Baseline, Contingencia y Reserva de Gestión',
      remediationSectionId: 'u2-c07-t02',
      sourceSlides: [19, 20, 21, 22],
      variants: [
        {
          variantId: 'u2-c07-f04-v1',
          prompt:
            'En un proyecto de software, la suma de paquetes de trabajo es US$ 28,920, la [[term:contingency_reserve]] es US$ 4,300 y la [[term:management_reserve]] es US$ 3,322. ¿Cuánto vale la [[term:cost_baseline]]?',
          options: [
            { id: 'a', text: 'Vale treinta y seis mil quinientos cuarenta y dos dólares en total.' },
            { id: 'b', text: 'Vale treinta y tres mil doscientos veinte dólares aprobados.' },
            { id: 'c', text: 'Vale veintiocho mil novecientos veinte dólares sin reserva alguna.' },
            { id: 'd', text: 'Vale treinta y dos mil doscientos cuarenta y dos dólares agregados.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Muy bien. La Cost Baseline suma paquetes de trabajo más Contingency Reserve (28,920 + 4,300 = 33,220) y excluye la Management Reserve.',
          feedbackIncorrect:
            'Recuerda la arquitectura de capas: Cost Baseline incluye estimaciones base + reserva de contingencia; al sumar Management Reserve obtienes el Project Budget.',
        },
        {
          variantId: 'u2-c07-f04-v2',
          prompt:
            '¿Qué diferencia clave separa a la [[term:contingency_reserve]] de la [[term:management_reserve]] según [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'La primera cubre riesgos conocidos y la segunda imprevistos desconocidos.' },
            { id: 'b', text: 'La primera la aprueba el directorio y la segunda queda bajo uso libre.' },
            { id: 'c', text: 'La primera financia salarios fijos y la segunda paga licencias SaaS.' },
            { id: 'd', text: 'Ambas forman parte idéntica de la línea base sin autoridad distinta.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Contingencia cubre riesgos identificados con trazabilidad al Risk Register; Gestión queda fuera de la línea base para unknown-unknowns bajo autorización superior.',
          feedbackIncorrect:
            'Revisa la tabla comparativa de la diapositiva 21: incertidumbre conocida vs. unknown-unknowns y autoridad de aprobación distinta.',
        },
      ],
    },
    {
      familyId: 'u2-c07-f05',
      topicLabel: 'Riesgo vs. Issue vs. Incertidumbre',
      remediationSectionId: 'u2-c07-t03',
      sourceSlides: [31, 32, 36],
      variants: [
        {
          variantId: 'u2-c07-f05-v1',
          prompt:
            'Durante la reunión semanal reportan que el proveedor de nube lleva tres semanas sin entregar el entorno acordado y bloquea las pruebas. ¿Cómo debe tratarse este hecho?',
          options: [
            { id: 'a', text: 'Como una amenaza potencial con probabilidad media en el registro.' },
            { id: 'b', text: 'Como un incidente actual que exige acción y dueño inmediato.' },
            { id: 'c', text: 'Como una oportunidad financiera que reduce el gasto del trimestre.' },
            { id: 'd', text: 'Como incertidumbre abstracta sin impacto medible sobre los objetivos.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Un evento que ya ocurrió dejó de ser riesgo futuro: es un issue actual que requiere resolución activa.',
          feedbackIncorrect:
            'Recuerda la regla de la diapositiva 31: "el proveedor está 3 semanas tarde" ya no es un riesgo futuro, es un issue.',
        },
        {
          variantId: 'u2-c07-f05-v2',
          prompt:
            '¿Cuál enunciado sigue la estructura profesional Causa → Evento → Efecto recomendada para redactar entradas en el [[term:risk_register]]?',
          options: [
            { id: 'a', text: 'Posible problema grave con el servidor central durante el semestre.' },
            { id: 'b', text: 'Por API sin SLA probado, podría degradarse y frenar matrículas.' },
            { id: 'c', text: 'El área de sistemas teme que el proyecto sufra varios tropiezos.' },
            { id: 'd', text: 'Retraso acumulado en el proveedor de identidad desde el mes pasado.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Identifica causa actual, evento incierto futuro y efecto concreto sobre objetivos, evitando ambigüedades.',
          feedbackIncorrect:
            'Una redacción útil sigue "Debido a [causa], podría ocurrir [evento], provocando [efecto]", evitando frases vagas o hechos ya ocurridos.',
        },
      ],
    },
    {
      familyId: 'u2-c07-f06',
      topicLabel: 'Análisis Cualitativo Contextual vs. Cuantitativo',
      remediationSectionId: 'u2-c07-t03',
      sourceSlides: [39, 40, 41, 42, 45],
      variants: [
        {
          variantId: 'u2-c07-f06-v1',
          prompt:
            'Dos amenazas tienen exactamente el mismo puntaje de Probabilidad por Impacto igual a doce, pero una puede disparar fallas en cascada esta misma semana. ¿Qué dimensión contextual exige priorizarla?',
          options: [
            { id: 'a', text: 'Exige priorizarla por su alta urgencia y conectividad sistémica.' },
            { id: 'b', text: 'Exige priorizarla modificando la escala de impacto a mitad del mes.' },
            { id: 'c', text: 'Exige descartarla del registro cualitativo hasta calcular su media.' },
            { id: 'd', text: 'Exige moverla automáticamente fuera del alcance mediante adenda.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. PMBOK® 8 complementa P×I con urgencia, proximidad, dormancy, detectabilidad, manejabilidad y conectividad.',
          feedbackIncorrect:
            'Revisa la diapositiva 41: no basta multiplicar P×I; urgencia y conectividad cambian la prioridad real sin alterar las escalas.',
        },
        {
          variantId: 'u2-c07-f06-v2',
          prompt:
            'Un comité financiero pregunta qué presupuesto asegura un 80 % de probabilidad de no excederse considerando simultáneamente rangos de costo y riesgos correlacionados. ¿Qué técnica responde mejor?',
          options: [
            { id: 'a', text: 'Una matriz cualitativa simple con semáforo de cinco niveles.' },
            { id: 'b', text: 'Una simulación [[term:monte_carlo]] sobre el modelo de costos.' },
            { id: 'c', text: 'Un listado FODA redactado en taller inicial con los usuarios.' },
            { id: 'd', text: 'Una estimación análoga basada en un único proyecto anterior.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Muy bien. Monte Carlo ejecuta miles de iteraciones combinando distribuciones y eventos para obtener percentiles P50 o P80 defendibles.',
          feedbackIncorrect:
            'Para responder probabilidades de cumplimiento como P80 frente a riesgos agregados se utiliza simulación cuantitativa de Monte Carlo.',
        },
      ],
    },
    {
      familyId: 'u2-c07-f07',
      topicLabel: 'EMV y Árboles de Decisión',
      remediationSectionId: 'u2-c07-t03',
      sourceSlides: [26, 27, 43, 44],
      variants: [
        {
          variantId: 'u2-c07-f07-v1',
          prompt:
            'Tienes dos amenazas (R1: 30 % × −US$ 12,000; R2: 20 % × −US$ 8,000) y una oportunidad (O1: 25 % × +US$ 6,000). ¿Cuál es el [[term:emv]] neto ilustrativo?',
          options: [
            { id: 'a', text: 'Resulta una exposición neta de menos cinco mil doscientos dólares.' },
            { id: 'b', text: 'Resulta una exposición neta de menos tres mil setecientos dólares.' },
            { id: 'c', text: 'Resulta una exposición neta de menos seis mil setecientos dólares.' },
            { id: 'd', text: 'Resulta una ganancia neta esperada de cuatro mil cien dólares.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. R1 (−3,600) + R2 (−1,600) + O1 (+1,500) = −US$ 3,700 de exposición neta esperada.',
          feedbackIncorrect:
            'Multiplica probabilidad por impacto con signo: −3,600 − 1,600 + 1,500 = −US$ 3,700.',
        },
        {
          variantId: 'u2-c07-f07-v2',
          prompt:
            'En un árbol de decisión, desarrollar internamente tiene 70 % de ganar 120k y 30 % de perder 50k; comprar tiene 90 % de ganar 90k y 10 % de perder 20k. ¿Qué alternativa ofrece mayor [[term:emv]]?',
          options: [
            { id: 'a', text: 'Desarrollar internamente con un valor esperado de sesenta y nueve mil.' },
            { id: 'b', text: 'Comprar con proveedor con valor esperado de setenta y nueve mil.' },
            { id: 'c', text: 'Ambas opciones empatan exactamente en setenta y cinco mil dólares.' },
            { id: 'd', text: 'Ninguna opción resulta calculable sin correr mil simulaciones.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Make: 0.7×120k − 0.3×50k = 84k − 15k = 69k. Buy: 0.9×90k − 0.1×20k = 81k − 2k = 79k.',
          feedbackIncorrect:
            'Calcula el EMV de cada rama: Make da 69k y Buy da 79k, por lo que Buy presenta mayor valor monetario esperado.',
        },
      ],
    },
    {
      familyId: 'u2-c07-f08',
      topicLabel: 'Estrategias de Respuesta, Riesgo Residual y Backlog',
      remediationSectionId: 'u2-c07-t04',
      sourceSlides: [46, 47, 48, 49, 51],
      variants: [
        {
          variantId: 'u2-c07-f08-v1',
          prompt:
            'Tras activar una caché local para mitigar caídas de una API externa, surge el peligro nuevo de mostrar datos desactualizados por diez minutos. ¿Cómo se clasifica este peligro nuevo?',
          options: [
            { id: 'a', text: 'Es un riesgo secundario originado directamente por la respuesta.' },
            { id: 'b', text: 'Es un incidente histórico cerrado fuera de control del equipo.' },
            { id: 'c', text: 'Es un plan alternativo activado cuando la respuesta principal falla.' },
            { id: 'd', text: 'Es una oportunidad positiva para reducir el uso de memoria nube.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Muy bien. Un riesgo secundario nace como efecto directo de implementar una respuesta al riesgo original.',
          feedbackIncorrect:
            'Distingue riesgo residual (lo que queda del riesgo original) de riesgo secundario (nuevo riesgo creado por la respuesta aplicada).',
        },
        {
          variantId: 'u2-c07-f08-v2',
          prompt:
            'En un equipo ágil, ¿cómo se evita que acciones técnicas de reducción de riesgo como hardening o pruebas de migración queden desplazadas por nuevas pantallas?',
          options: [
            { id: 'a', text: 'Dejándolas fuera del backlog para ejecutarlas tras el cierre anual.' },
            { id: 'b', text: 'Gestionando un backlog ajustado al riesgo dentro de cada sprint.' },
            { id: 'c', text: 'Asignando al equipo completo como dueño genérico sin fecha fija.' },
            { id: 'd', text: 'Trasladando toda mitigación técnica a la reserva de gestión.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. El Risk-Adjusted Backlog hace competir las acciones de reducción de riesgo por capacidad real junto a las historias de valor.',
          feedbackIncorrect:
            'Revisa la diapositiva 51: incluir spikes y hardening en el Risk-Adjusted Backlog evita postergar la resiliencia indefinidamente.',
        },
      ],
    },
    {
      familyId: 'u2-c07-f09',
      topicLabel: 'Sourcing Strategy, Make-or-Buy y Contratos Iniciales',
      remediationSectionId: 'u2-c07-t05',
      sourceSlides: [54, 55, 58, 59, 60, 61],
      variants: [
        {
          variantId: 'u2-c07-f09-v1',
          prompt:
            'Una empresa firma un contrato [[term:ffp]] sobre un módulo de IA cuyos requisitos cambian cada semana creyendo que así eliminó todo riesgo. ¿Qué ocurrirá probablemente?',
          options: [
            { id: 'a', text: 'El proveedor absorberá gratis todos los cambios sin afectar el producto.' },
            { id: 'b', text: 'Aparecerán reclamos, cambios caros, baja calidad o prima oculta.' },
            { id: 'c', text: 'El contrato pasará automáticamente a tiempo y materiales sin adenda.' },
            { id: 'd', text: 'Desaparecerá por completo el riesgo de dependencia de tecnología.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Un contrato redistribuye riesgo pero no lo elimina; usar FFP con alcance incierto dispara claims, recortes de calidad o primas elevadas.',
          feedbackIncorrect:
            'Revisa la diapositiva 59: FFP exige alcance claro; si la incertidumbre es alta, el conflicto reaparece en cambios y reclamaciones.',
        },
        {
          variantId: 'u2-c07-f09-v2',
          prompt:
            '¿Por qué normativas como [[term:dora_eu]] consideran que tercerizar servicios cloud e IA forma parte de la gobernanza crítica del proyecto?',
          options: [
            { id: 'a', text: 'Porque prohíben contratar cualquier proveedor fuera de la empresa.' },
            { id: 'b', text: 'Porque alteran exposición, continuidad, cumplimiento y salida.' },
            { id: 'c', text: 'Porque exigen elegir obligatoriamente la oferta de menor precio.' },
            { id: 'd', text: 'Porque trasladan toda responsabilidad legal del cliente al vendedor.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. El sourcing modifica riesgo, finanzas, continuidad operativa, arquitectura y cumplimiento; tercerizar no elimina la responsabilidad.',
          feedbackIncorrect:
            'Revisa las diapositivas 60–61: terceros implican riesgos de lock-in, subprocesadores, model drift y exitability bajo supervisión de gobernanza.',
        },
      ],
    },
    {
      familyId: 'u2-c07-f10',
      topicLabel: 'Integración de Planes PE2 y Caso Western Australia',
      remediationSectionId: 'u2-c07-case',
      sourceSlides: [2, 65, 67, 69, 73],
      variants: [
        {
          variantId: 'u2-c07-f10-v1',
          prompt:
            'Al auditar un plan PE2 descubres un cronograma ambicioso sin incluir los tiempos de licitación del proveedor ni financiamiento para las pruebas de carga. ¿Qué principio de integración falló?',
          options: [
            { id: 'a', text: 'Falló la consistencia cruzada entre planes y líneas base del proyecto.' },
            { id: 'b', text: 'Falló el uso obligatorio de cuarenta plantillas administrativas iguales.' },
            { id: 'c', text: 'Falló la regla de congelar requisitos sin control de cambios formal.' },
            { id: 'd', text: 'Falló la separación entre estimación análoga y juicio de experto.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Un plan integrado exige coherencia verificable entre Scope, Schedule, Resources, Finance, Risk, Quality y Sourcing.',
          feedbackIncorrect:
            'Revisa las preguntas de consistencia en la diapositiva 67 y los antipatrones de la 69: cada cambio o dependencia debe reflejarse en todos los planes.',
        },
        {
          variantId: 'u2-c07-f10-v2',
          prompt:
            'En la auditoría de 2025 a diez grandes proyectos TI en Western Australia que crecieron 62 % en costo, ¿qué combinación de fallas expuso el informe oficial?',
          options: [
            { id: 'a', text: 'Errores menores de sintaxis en el código fuente sin impacto financiero.' },
            { id: 'b', text: 'Cambios de alcance, demoras de compras, funding escalonado y escasez.' },
            { id: 'c', text: 'Exceso de reservas de contingencia que sobraron al cierre temprano.' },
            { id: 'd', text: 'Uso exclusivo de equipos ágiles pequeños con ciclos quincenales.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. El informe mostró cómo cambios de alcance, retrasos de procurement, negociación contractual, funding escalonado y falta de recursos dispararon costos y plazos.',
          feedbackIncorrect:
            'Revisa el caso real de cierre: el sobrecosto de +AUD 1.6B provino de desconexión en alcance, procurement, contratos, funding y recursos.',
        },
      ],
    },
  ],
};

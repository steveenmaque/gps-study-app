import type { ClassQuiz } from '@/types/curriculum';

export const quizU3C10: ClassQuiz = {
  classId: 'u3-c10',
  passingPercent: 80,
  sessionSize: 10,
  families: [
    {
      familyId: 'u3-c10-f01',
      topicLabel: 'Procurement en PMBOK® 8 y Gobernanza',
      remediationSectionId: 'u3-c10-t01',
      sourceSlides: [8, 9, 12, 13, 17],
      variants: [
        {
          variantId: 'u3-c10-f01-v1',
          prompt:
            'Dentro de la arquitectura de [[term:pmbok]] 8, ¿en qué dominio de desempeño se ubica el proceso Plan Sourcing Strategy y por qué?',
          options: [
            { id: 'a', text: 'En Gobernanza porque define autoridad, riesgo y control.' },
            { id: 'b', text: 'En Cronograma porque únicamente calcula fechas de despacho físico.' },
            { id: 'c', text: 'En Cierre porque las compras se revisan tras finalizar entregas.' },
            { id: 'd', text: 'En Recursos porque sustituye la evaluación del talento interno.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. En PMBOK® 8 (§2.1.6.3), Plan Sourcing Strategy vive en el Governance Performance Domain y se detalla en Appendix X4.',
          feedbackIncorrect:
            'Revisa la diapositiva 9: Procurement es una decisión de gobernanza sobre cómo obtiene capacidad externa el proyecto.',
        },
        {
          variantId: 'u3-c10-f01-v2',
          prompt:
            '¿Cómo se aplica [[term:tailoring]] al proceso de [[term:procurement]] cuando pasamos de comprar licencias estándar a contratar una plataforma crítica regulada?',
          options: [
            { id: 'a', text: 'Se omite todo control formal para acelerar la firma del contrato.' },
            { id: 'b', text: 'Se ajusta el rigor desde RFQ ligero hacia RFP y debida diligencia.' },
            { id: 'c', text: 'Se usa el mismo pliego extenso de cien páginas en ambos casos.' },
            { id: 'd', text: 'Se delega la selección completa al vendedor con menor cotización.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Muy bien. Tailoring no es menos rigor, sino aplicar el nivel de rigor proporcional al riesgo, valor, mercado y lock-in.',
          feedbackIncorrect:
            'Revisa la diapositiva 17: baja complejidad admite RFQ y orden de compra; alta complejidad exige RFI/RFP, due diligence y plan de salida.',
        },
      ],
    },
    {
      familyId: 'u3-c10-f02',
      topicLabel: 'Make-or-Buy, TCO y Vendor Lock-In',
      remediationSectionId: 'u3-c10-t02',
      sourceSlides: [19, 20, 22, 23, 24],
      variants: [
        {
          variantId: 'u3-c10-f02-v1',
          prompt:
            'En una matriz [[term:make_or_buy]], comprar un servicio SaaS obtiene mejor puntaje ponderado que construirlo, pero saca baja calificación en portabilidad. ¿Qué acción procede antes de firmar?',
          options: [
            { id: 'a', text: 'Firmar tal cual porque el promedio general superó a la opción interna.' },
            { id: 'b', text: 'Negociar exportación de datos, estándares abiertos y plan de salida.' },
            { id: 'c', text: 'Eliminar el criterio de salida de la matriz para mejorar el puntaje.' },
            { id: 'd', text: 'Contratar dos proveedores idénticos sin definir integración ni datos.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Como en el ejemplo de plataforma IAM (diapositiva 24), el score bajo en exitabilidad obliga a negociar portabilidad y transition assistance antes de firmar.',
          feedbackIncorrect:
            'Revisa las diapositivas 23–24: los riesgos de vendor lock-in deben mitigarse contractualmente antes de adjudicar.',
        },
        {
          variantId: 'u3-c10-f02-v2',
          prompt:
            '¿Qué elementos ocultos incorpora el [[term:tco]] frente al precio inicial de licencia al evaluar una adquisición tecnológica?',
          options: [
            { id: 'a', text: 'Integración, soporte, riesgo, cambios y costo de salida.' },
            { id: 'b', text: 'Únicamente el impuesto a la renta anual del equipo de desarrollo.' },
            { id: 'c', text: 'Solamente el descuento comercial aplicado durante el primer mes.' },
            { id: 'd', text: 'Exclusivamente los viáticos de la conferencia inicial de postores.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Decidir por TCO suma entrada + implementación + operación + evolución/cambios + riesgo + migración de salida.',
          feedbackIncorrect:
            'Revisa la diapositiva 22: precio de licencia es solo una fracción del Costo Total de Propiedad.',
        },
      ],
    },
    {
      familyId: 'u3-c10-f03',
      topicLabel: 'SOW y Documentos RFI / RFP / RFQ / ITT',
      remediationSectionId: 'u3-c10-t03',
      sourceSlides: [28, 29, 34],
      variants: [
        {
          variantId: 'u3-c10-f03-v1',
          prompt:
            'Una clínica necesita contratar una plataforma de analítica predictiva: conoce bien el problema asistencial, pero aún no la arquitectura óptima y valora la metodología del socio. ¿Qué documento debe emitir?',
          options: [
            { id: 'a', text: 'Una solicitud de cotización cerrada enfocada solo en precio menor.' },
            { id: 'b', text: 'Una solicitud de propuesta técnica y económica mediante [[term:rfp]].' },
            { id: 'c', text: 'Una orden de compra directa sin criterios técnicos de evaluación.' },
            { id: 'd', text: 'Una encuesta informal verbal sin registro en el repositorio oficial.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Muy bien. Cuando el problema es complejo y el enfoque técnico importa, se utiliza RFP para que los postores propongan solución, equipo y precio.',
          feedbackIncorrect:
            'Revisa la diapositiva 29: RFQ aplica a commodities estándar donde manda el precio; RFP aplica cuando la arquitectura y enfoque son clave.',
        },
        {
          variantId: 'u3-c10-f03-v2',
          prompt:
            '¿Qué ocurre en la práctica cuando un equipo redacta un [[term:sow]] deliberadamente ambiguo creyendo que así gana flexibilidad frente al proveedor?',
          options: [
            { id: 'a', text: 'El proveedor asume gratis todo requerimiento nuevo que aparezca luego.' },
            { id: 'b', text: 'La ambigüedad se traslada a disputas, órdenes de cambio y [[term:claims]].' },
            { id: 'c', text: 'Se elimina la necesidad de verificar criterios de aceptación técnica.' },
            { id: 'd', text: 'Mejora automáticamente la colaboración sin usar control de cambios.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Como advierte la diapositiva 28, un SOW ambiguo no da flexibilidad real: traslada la discusión directamente al contrato y al claim.',
          feedbackIncorrect:
            'Un SOW sólido fija resultado, inclusiones/exclusiones, entregables, aceptación, restricciones, interfaces, SLA y salida.',
        },
      ],
    },
    {
      familyId: 'u3-c10-f04',
      topicLabel: 'Bidder Conference, Equidad y Due Diligence',
      remediationSectionId: 'u3-c10-t03',
      sourceSlides: [14, 30, 31, 32, 33],
      variants: [
        {
          variantId: 'u3-c10-f04-v1',
          prompt:
            'Durante la licitación, un postor llama por teléfono privado al PM para aclarar una duda clave sobre residencia de datos. ¿Qué exige la gobernanza de [[term:bidder_conference]]?',
          options: [
            { id: 'a', text: 'Responderle por teléfono solo a ese postor para ahorrar tiempo formal.' },
            { id: 'b', text: 'Canalizar la pregunta y publicar la misma respuesta a todos por igual.' },
            { id: 'c', text: 'Cambiar verbalmente el pliego sin emitir adenda ni registro escrito.' },
            { id: 'd', text: 'Descalificar de inmediato al proveedor por haber consultado un detalle.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Todas las preguntas van por canal formal, quedan registradas en el question log y sus respuestas o adendas se comparten por igual.',
          feedbackIncorrect:
            'Revisa las diapositivas 31–32: responder en privado genera asimetría de información y expone el concurso a impugnaciones.',
        },
        {
          variantId: 'u3-c10-f04-v2',
          prompt:
            'Antes de firmar un contrato crítico de software, ¿qué verifica la [[term:due_diligence]] sobre el proveedor finalista?',
          options: [
            { id: 'a', text: 'Solvencia financiera, seguridad, referencias, legal y subcontratistas.' },
            { id: 'b', text: 'Únicamente si el logotipo corporativo encaja con la marca del cliente.' },
            { id: 'c', text: 'Exclusivamente la promesa comercial escuchada durante la demo inicial.' },
            { id: 'd', text: 'Solamente el descuento adicional ofrecido por pago anticipado total.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Due Diligence audita seis frentes: capacidad/referencias, finanzas, ciberseguridad, legal/IP, continuidad operativa BCP/DR y cadena de subcontratistas.',
          feedbackIncorrect:
            'Revisa la diapositiva 33: no confundas una buena demo con solvencia financiera, seguridad SDLC y continuidad verificada.',
        },
      ],
    },
    {
      familyId: 'u3-c10-f05',
      topicLabel: 'Métodos de Selección, Best Value y Sensibilidad',
      remediationSectionId: 'u3-c10-t04',
      sourceSlides: [36, 38, 39, 40, 44, 45],
      variants: [
        {
          variantId: 'u3-c10-f05-v1',
          prompt:
            'Al abrir las ofertas técnicas y económicas, un gerente propone subir el peso del precio del 20 % al 50 % para que gane su proveedor conocido. ¿Por qué es inaceptable según [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'Porque los pesos se fijan ex ante; cambiarlos destruye trazabilidad.' },
            { id: 'b', text: 'Porque el precio no debe superar jamás el diez por ciento del puntaje.' },
            { id: 'c', text: 'Porque la ley impide realizar análisis de sensibilidad tras adjudicar.' },
            { id: 'd', text: 'Porque la evaluación económica se realiza antes de leer requisitos.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Como enfatizan las diapositivas 14 y 44, los criterios y pesos se congelan antes de ver ofertas para garantizar equidad y auditabilidad.',
          feedbackIncorrect:
            'Cambiar ponderaciones después de conocer las propuestas rompe la transparencia ética y expone el proceso a impugnación.',
        },
        {
          variantId: 'u3-c10-f05-v2',
          prompt:
            '¿Por qué [[term:pmbok]] 8 advierte contra el método Least Cost en adquisiciones complejas de tecnología frente al enfoque [[term:best_value]]?',
          options: [
            { id: 'a', text: 'Porque el menor precio inicial suele bajar calidad y subir TCO.' },
            { id: 'b', text: 'Porque el método por menor costo está prohibido para comprar licencias.' },
            { id: 'c', text: 'Porque seleccionar por menor costo exige doble fase técnica larga.' },
            { id: 'd', text: 'Porque ningún proveedor serio participa en concursos de menor precio.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Muy bien. Least Cost sirve para bienes rutinarios estándar; en compras complejas suele ocultar fallas de seguridad, soporte limitado o lock-in caro.',
          feedbackIncorrect:
            'Revisa las diapositivas 36 y 40: la oferta más barata hoy puede convertirse en la más costosa por migración, incidentes y dependencia.',
        },
      ],
    },
    {
      familyId: 'u3-c10-f06',
      topicLabel: 'Espectro de Contratos y Reparto de Riesgos',
      remediationSectionId: 'u3-c10-t05',
      sourceSlides: [47, 48, 49, 50, 51, 52, 63],
      variants: [
        {
          variantId: 'u3-c10-f06-v1',
          prompt:
            'Un hospital necesita una célula externa DevSecOps por seis meses para trabajar sobre un backlog que evoluciona cada sprint. ¿Qué modelo contractual equilibra flexibilidad y control de gasto?',
          options: [
            { id: 'a', text: 'Contrato [[term:ffp]] cerrado sin margen para ajustar prioridades.' },
            { id: 'b', text: 'Contrato [[term:tm_contract]] con tarifas pactadas y tope máximo.' },
            { id: 'c', text: 'Contrato [[term:cost_reimbursable]] abierto sin seguimiento ni topes.' },
            { id: 'd', text: 'Orden de compra única sin definición de entregas ni burn rate.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. T&M con rate card y tope NTE (cap) permite evolucionar el backlog ágilmente manteniendo visibilidad de burn rate y límite presupuestario.',
          feedbackIncorrect:
            'Revisa las diapositivas 50, 52 y 63: para backlog cambiante en consultoría DevSecOps corresponde T&M con tope NTE.',
        },
        {
          variantId: 'u3-c10-f06-v2',
          prompt:
            'En un proyecto complejo de migración donde comprador y vendedor quieren alinear incentivos compartiendo ahorros o sobrecostos según fórmula previa, ¿qué contrato aplica?',
          options: [
            { id: 'a', text: 'Aplica un contrato [[term:target_cost]] con reglas abiertas claras.' },
            { id: 'b', text: 'Aplica un contrato [[term:ffp]] rígido con penalidad unilateral.' },
            { id: 'c', text: 'Aplica una solicitud de información exploratoria sin vínculo legal.' },
            { id: 'd', text: 'Aplica una orden simple por menor precio sin auditoría de costos.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Target-Cost fija un costo objetivo con contabilidad abierta (open-book) y comparte desviaciones positivas o negativas.',
          feedbackIncorrect:
            'Revisa la diapositiva 51: Target-Cost incentiva eficiencia manteniendo flexibilidad colaborativa bajo reglas claras de reparto.',
        },
      ],
    },
    {
      familyId: 'u3-c10-f07',
      topicLabel: 'Contratos Emergentes, SLA, KPI y Cláusulas TI',
      remediationSectionId: 'u3-c10-t05',
      sourceSlides: [54, 55, 56, 58, 59],
      variants: [
        {
          variantId: 'u3-c10-f07-v1',
          prompt:
            '¿Cómo se diferencian Acceptance Criteria, [[term:sla]] y [[term:kpi]] dentro de un acuerdo tecnológico de software?',
          options: [
            { id: 'a', text: 'Criterios validan entregable, SLA fija operación y KPI mide desempeño.' },
            { id: 'b', text: 'Los tres nombres designan exactamente la misma multa económica mensual.' },
            { id: 'c', text: 'El primero aplica solo a hardware y los otros dos solo a diseño visual.' },
            { id: 'd', text: 'El SLA aprueba código fuente y los criterios miden rotación de personal.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Muy bien. Acceptance Criteria responde si acepto el entregable; SLA define cómo debe operar el servicio; KPI mide desempeño continuo.',
          feedbackIncorrect:
            'Revisa la diapositiva 58: tres capas distintas que se complementan con Service Credits cuando se incumple el SLA.',
        },
        {
          variantId: 'u3-c10-f07-v2',
          prompt:
            'Al diseñar un Outcome-Based Contract o un Smart Contract en TI, ¿qué precaución destaca [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'Evitar gaming de métricas y no automatizar cláusulas mal diseñadas.' },
            { id: 'b', text: 'Eliminar toda línea base previa para dar libertad total al algoritmo.' },
            { id: 'c', text: 'Sustituir la revisión legal por código sin criterios de atribución.' },
            { id: 'd', text: 'Omitir los límites de responsabilidad y cláusulas de terminación.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Outcome-based exige lógica clara de atribución para evitar incentivos perversos; Smart Contracts requieren buena gobernanza antes de automatizar.',
          feedbackIncorrect:
            'Revisa las diapositivas 55–56: automatizar una mala cláusula solo automatiza el problema.',
        },
      ],
    },
    {
      familyId: 'u3-c10-f08',
      topicLabel: 'DORA, NIS2 y ENISA 2026: Seguridad por Diseño',
      remediationSectionId: 'u3-c10-t05',
      sourceSlides: [60, 61, 62],
      variants: [
        {
          variantId: 'u3-c10-f08-v1',
          prompt:
            'Según las guías ENISA 2026 para hospitales y las exigencias de [[term:dora_eu]] y [[term:nis2]], ¿en qué momento deben incorporarse los requisitos de ciberseguridad?',
          options: [
            { id: 'a', text: 'Como adenda opcional seis meses después de firmar el acuerdo marco.' },
            { id: 'b', text: 'Antes de la selección y dentro del RFP como criterio de evaluación.' },
            { id: 'c', text: 'Solo cuando ocurra el primer incidente grave con fuga de registros.' },
            { id: 'd', text: 'Exclusivamente en el manual de usuario final al cerrar el proyecto.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Ciberseguridad "by design" significa evaluar capacidades seguras, auditoría, subprocesadores y exit plan antes de adjudicar.',
          feedbackIncorrect:
            'Revisa las diapositivas 60–62: la organización sigue siendo accountable aunque tercerice servicios ICT críticos.',
        },
        {
          variantId: 'u3-c10-f08-v2',
          prompt:
            '¿Por qué DORA exige revisar explícitamente la cadena de subcontratistas y la concentración de proveedores antes de contratar servicios cloud críticos?',
          options: [
            { id: 'a', text: 'Porque tercerizar no exime la responsabilidad institucional.' },
            { id: 'b', text: 'Porque las normas europeas prohíben usar proveedores en la nube pública.' },
            { id: 'c', text: 'Porque el proveedor asume todas las sanciones legales del cliente.' },
            { id: 'd', text: 'Porque basta revisar el precio anual para garantizar resiliencia.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. La organización compradora sigue siendo accountable ante reguladores y usuarios; necesita transparencia, audit rights y salida.',
          feedbackIncorrect:
            'Revisa la diapositiva 60: el contrato redistribuye tareas y costos, pero no elimina la responsabilidad última de continuidad.',
        },
      ],
    },
    {
      familyId: 'u3-c10-f09',
      topicLabel: 'Gobierno del Proveedor, Cambios, Claims y ADR',
      remediationSectionId: 'u3-c10-t06',
      sourceSlides: [66, 67, 68, 69, 70, 71, 73],
      variants: [
        {
          variantId: 'u3-c10-f09-v1',
          prompt:
            'Un proveedor cumple puntualmente el 99.95 % de disponibilidad pactado en su [[term:sla]], pero oculta riesgos técnicos y rechaza colaborar en mejoras. ¿Qué muestra este escenario?',
          options: [
            { id: 'a', text: 'Muestra cumplimiento formal pero bajo desempeño de valor.' },
            { id: 'b', text: 'Muestra que el Scorecard no necesita medir calidad ni relación.' },
            { id: 'c', text: 'Muestra que basta revisar facturas mensuales para gobernar socios.' },
            { id: 'd', text: 'Muestra que el proveedor superó todas las metas de colaboración.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. La diapositiva 67 distingue Contract Compliance (cumplir obligaciones literales) de Supplier Performance (aportar valor, anticipar riesgos y transferir saber).',
          feedbackIncorrect:
            'Revisa la diapositiva 67: cumplir el SLA literal es el piso mínimo, no garantía de desempeño colaborativo.',
        },
        {
          variantId: 'u3-c10-f09-v2',
          prompt:
            'Un proveedor presenta un reclamo formal por trabajos extra solicitados verbalmente en obra. Si la negociación directa se estanca, ¿qué secuencia prioriza [[term:pmbok]] 8 mediante [[term:adr]]?',
          options: [
            { id: 'a', text: 'Iniciar de inmediato demanda judicial estatal sin dialogar primero.' },
            { id: 'b', text: 'Escalar por negociación, mediación o arbitraje antes del juicio.' },
            { id: 'c', text: 'Pagar cualquier factura reclamada sin verificar evidencia ni contrato.' },
            { id: 'd', text: 'Congelar el proyecto entero hasta que caduque el acuerdo vigente.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Muy bien. PMBOK® 8 prioriza preservar control de las partes y valor mediante negociación, mediación, experto técnico o arbitraje dejando el litigio como último recurso.',
          feedbackIncorrect:
            'Revisa las diapositivas 70–71: la mejor gestión previene claims con SOW y change control; cuando surgen, se escalan gradualmente vía ADR.',
        },
      ],
    },
    {
      familyId: 'u3-c10-f10',
      topicLabel: 'Caso Europa 2026 & EdIS Programme (Irlanda del Norte)',
      remediationSectionId: 'u3-c10-case',
      sourceSlides: [2, 41, 72],
      variants: [
        {
          variantId: 'u3-c10-f10-v1',
          prompt:
            '¿Qué enseñanza central deja la propuesta Public Procurement Act de la Comisión Europea de septiembre de 2026 para los gestores de proyectos TI?',
          options: [
            { id: 'a', text: 'Priorizar mejor relación de precio, calidad y resiliencia.' },
            { id: 'b', text: 'Adjudicar automáticamente al postor con tarifa inicial más reducida.' },
            { id: 'c', text: 'Eliminar criterios ambientales y de continuidad por ser subjetivos.' },
            { id: 'd', text: 'Prohibir concursos competitivos usando contratación directa única.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Europa consolida el giro de "lowest price" hacia "Best Value", integrando calidad, TCO, resiliencia y sostenibilidad.',
          feedbackIncorrect:
            'Revisa las diapositivas 2 y 41: comprar más barato no equivale a comprar mejor en proyectos tecnológicos.',
        },
        {
          variantId: 'u3-c10-f10-v2',
          prompt:
            'En el caso real del EdIS Programme en Irlanda del Norte, el contrato terminó por mutuo acuerdo tras emitir un Notifiable Default. ¿Qué falló tras la adjudicación?',
          options: [
            { id: 'a', text: 'Faltó pactar un plan de implementación e hitos realistas.' },
            { id: 'b', text: 'El proveedor entregó todo antes de tiempo sin cobrar honorarios.' },
            { id: 'c', text: 'Faltaron postores interesados durante la conferencia inicial.' },
            { id: 'd', text: 'La auditoría externa impidió usar indicadores de nivel de servicio.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. EdIS demuestra que procurement no acaba en el award: exige realismo de recursos, plan ejecutable validado, gobierno contractual y early warning.',
          feedbackIncorrect:
            'Revisa la diapositiva 72: tras adjudicar al Strategic Partner, la incapacidad de aterrizar el plan de implementación e hitos llevó al default y terminación.',
        },
      ],
    },
  ],
};

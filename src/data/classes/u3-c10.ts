import type { ClassContent } from '@/types/curriculum';

export const classU3C10: ClassContent = {
  id: 'u3-c10',
  week: 10,
  unitId: 'U3',
  title: 'Clase 10 · Adquisiciones, Selección, Contratos y Claims',
  subtitle:
    'Procurement en PMBOK® 8 (Gobernanza y Appendix X4), Make-or-Buy y TCO, RFI/RFP/RFQ/ITT, selección por Best Value, modelos contractuales, cláusulas DORA/NIS2/ENISA, scorecard de proveedores y administración de claims.',
  sourcePdf: 'clase10.pdf',
  totalSlides: 82,
  learningOutcomes: [
    'Ubicar Project Procurement Management dentro del Dominio de Gobernanza y Appendix X4 de PMBOK® 8 aplicando tailoring según riesgo y complejidad.',
    'Justificar decisiones Make-or-Buy combinando ventaja estratégica, TCO completo y mitigación de vendor lock-in.',
    'Diseñar un SOW claro y elegir el documento de licitación correcto (RFI, RFP, RFQ o ITT) con transparencia en Bidder Conferences y Due Diligence.',
    'Aplicar métodos de selección de PMBOK® 8 (Best Value vs. Lowest Price) con criterios ponderados ex ante y análisis de sensibilidad.',
    'Elegir el modelo contractual adecuado al nivel de incertidumbre (Fixed Price, Cost-Reimbursable, T&M, Target Cost, Outcome-Based) integrando SLA, KPI y cláusulas de seguridad y salida.',
    'Gobernar proveedores en ejecución mediante Scorecards, control formal de cambios, negociación basada en intereses (BATNA) y resolución de claims (ADR).',
  ],
  bridgeIn:
    'En la Clase 9 vimos que ejecutar software bajo presión suele fracturarse cuando un proveedor retrasa entregas o cambia una API sin aviso. En la Clase 10 atacamos la raíz de esa dependencia: cómo diseñar la estrategia de adquisiciones, elegir al socio correcto por valor y no solo por precio, repartir el riesgo en el contrato y prevenir reclamaciones antes de firmar.',
  sections: [
    {
      id: 'u3-c10-t00',
      order: 0,
      title: 'Inicio: Panel "¿Qué significa comprar bien?" y Conexión con el Sílabo',
      badge: 'Diapositivas 4–6',
      estimatedMinutes: 4,
      sourceSlides: [4, 5, 6],
      summaryLead:
        'Adquirir software o servicios externos no es un trámite administrativo de última hora: es una decisión de diseño arquitectónico, financiero y de riesgo.',
      explanation: [
        'La sesión inicia con un panel de seis perspectivas clave: el Project Manager recuerda que no basta "firmar a tiempo" si no se protegen valor y objetivos; Compras exige competencia trazable y defendible; Legal advierte que un contrato sin remedios ni evidencia no puede ejecutarse; Ciberseguridad alerta que cada proveedor amplía la superficie de ataque; Finanzas enfatiza que precio inicial no equivale a [[term:tco]]; y el propio Proveedor recuerda que un [[term:sow]] ambiguo inevitablemente genera conflictos.',
        'En el sílabo de Semana 10, esta clase conecta directamente con el proyecto integrador produciendo tres artefactos trazables hacia alcance, cronograma, finanzas, calidad y valor: matriz [[term:make_or_buy]], criterios ponderados de selección y estrategia integral de contratación.',
      ],
      keyBullets: [
        {
          label: 'Consenso del panel',
          detail: 'La adquisición es una decisión de diseño del proyecto, no un trámite burocrático.',
        },
        {
          label: 'Cadena de trazabilidad',
          detail: 'Necesidad → Make/Buy → Sourcing → Selección → Contrato → Gobierno y Salida.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Seis voces antes de contratar la nube clínica de SaludConecta',
        body: 'Antes de licitar la plataforma de mensajería clínica de SaludConecta, el PM sienta en la misma mesa a Legal, Ciberseguridad y Finanzas. Así evitan que Compras elija al proveedor más barato sin cláusula de residencia de datos médicos ni plan de salida.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c10-t01',
      order: 1,
      title: 'Tema 1: Procurement en PMBOK® 8 — Gobernanza, Ciclo y Tailoring',
      badge: 'Diapositivas 8–17',
      estimatedMinutes: 9,
      sourceSlides: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
      summaryLead:
        'En PMBOK® 8, Plan Sourcing Strategy vive dentro del Dominio de Gobernanza porque contratar externos redistribuye autoridad, riesgo y transparencia.',
      explanation: [
        'Project Procurement Management comprende las actividades para desarrollar y administrar acuerdos (contratos, órdenes de compra, MOA o [[term:sla]]) necesarios para obtener bienes o servicios externos sin transferir responsabilidades de liderazgo que siguen perteneciendo al proyecto. En [[term:pmbok]] 8, el proceso Plan Sourcing Strategy vive en el Dominio de Gobernanza (§2.1.6.3) y se profundiza en el Appendix X4, interactuando con Alcance, Cronograma, Finanzas, Recursos, Interesados y Riesgo.',
        'Toda adquisición atraviesa un ciclo de siete etapas agrupadas en tres macrofases: Planificación (identificar necesidad, analizar mercado, redactar SOW y fijar criterios), Conducción (solicitar ofertas, aclarar dudas, evaluar, negociar y adjudicar) y Administración (medir desempeño, gestionar cambios y reclamaciones, aceptar entregables, cerrar y capturar lecciones). Además, el PM debe dominar la tensión natural entre Buyer (busca predictibilidad, IP, continuidad y salida) y Seller (busca claridad de alcance, margen y límites de responsabilidad): un contrato "ganar–perder" suele reaparecer como reclamo o sobrecosto.',
        'La gobernanza exige roles claros (Sponsor, PM, Procurement, Legal entrando temprano y no tras firmar, Cyber/Privacy evaluando antes del award, Finanzas viendo TCO y no solo CapEx, y SMEs definiendo criterios objetivos), además de ética y trazabilidad antes, durante y después del concurso mediante criterios publicados ex ante y declaración de conflictos de interés.',
        'Finalmente, la [[term:sourcing_strategy]] aplica [[term:tailoring]]: compras rutinarias de bajo riesgo con muchos proveedores admiten un [[term:rfq]] ligero y orden de compra; adquisiciones estratégicas, complejas o reguladas con alto riesgo de dependencia exigen [[term:rfi]] + [[term:rfp]] + [[term:due_diligence]] + comité de gobierno y plan de salida.',
      ],
      keyBullets: [
        {
          label: 'Ubicación en PMBOK® 8',
          detail: 'Plan Sourcing Strategy pertenece a Gobernanza (§2.1.6.3) complementado por Appendix X4.',
        },
        {
          label: '8 piezas de la Sourcing Strategy',
          detail: 'Scope externo · Mercado · Paquetes/lotes · Selección · Contrato · Gobierno · Riesgo · Exit.',
        },
        {
          label: 'Tailoring ≠ menos rigor',
          detail: 'Ajusta el rigor del proceso al nivel de complejidad, criticidad y riesgo de lock-in.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Tailoring de compras en SaludConecta: periféricos vs. historia clínica',
        body: 'Para comprar 20 lectores de código de barras estándar en admisión, SaludConecta usa un RFQ rápido de tres cotizaciones. En cambio, para contratar el servicio cloud de firma médica y almacenamiento de imágenes DICOM, aplica un proceso completo: RFI exploratorio, RFP técnico-económico, revisión temprana de Cyber/Legal y comité mensual de SLA.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Trae a Legal y Ciberseguridad antes de adjudicar',
        standardView:
          'La estrategia de abastecimiento define roles, transparencia, reparto de riesgos y gobernanza desde la planificación.',
        practicalView:
          'El error más caro en TI es negociar primero el precio con el proveedor y llamar a Legal y Seguridad solo para "revisar el borrador final". Si ya prometiste fechas al Sponsor, pierdes toda capacidad de exigir cláusulas de auditoría, IP o salida.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c10-t02',
      order: 2,
      title: 'Tema 2: Análisis Make-or-Buy, TCO y Control de Vendor Lock-In',
      badge: 'Diapositivas 19–25',
      estimatedMinutes: 7,
      sourceSlides: [19, 20, 21, 22, 23, 24, 25],
      summaryLead:
        'Decidir entre construir internamente, contratar fuera o combinar ambos requiere evaluar el costo total de propiedad a varios años y blindarse contra la dependencia tecnológica.',
      explanation: [
        'El análisis [[term:make_or_buy]] (Appendix X4.3) no pregunta "¿quién cobra menos en la factura inicial?", sino "¿qué opción protege mejor el [[term:value]] y dónde debe vivir la capacidad?" Existen tres caminos: Make/Insourcing (aprovecha talento interno, protege ventaja estratégica y propiedad intelectual, da mayor control), Buy/Outsourcing (accede a especialistas externos, acelera time-to-value en servicios comunes, libera capital y transfiere parte del riesgo operativo) o Hybrid (retener el núcleo diferenciador y externalizar capacidades complementarias).',
        'Una decisión defendible evalúa ocho criterios ponderados: ajuste estratégico, time-to-value, capacidad real, [[term:tco]], seguridad y residencia de datos, propiedad intelectual (IP), capacidad disponible y exitabilidad (facilidad de sustituir al proveedor). El TCO suma seis capas ocultas más allá de la licencia inicial: adquisición, integración (APIs y migración), operación (soporte, nube, monitoreo), riesgo (caídas y dependencia), cambios/actualizaciones y salida.',
        'Un peligro crítico en software es el [[term:vendor_lock_in]], reconocible por seis señales: formatos propietarios, APIs cerradas, servicios fuertemente acoplados, datos difíciles de extraer, habilidades exclusivas y subcontratación opaca. Para neutralizarlo, regulaciones como [[term:dora_eu]] y [[term:nis2]] promueven seis controles desde el contrato: portabilidad, exportación abierta de datos, asistencia de transición, estándares abiertos, plan de salida y depósito de código (escrow) cuando corresponda.',
      ],
      keyBullets: [
        {
          label: '3 opciones Make-or-Buy',
          detail: 'Make (núcleo estratégico) · Buy (estándar/velocidad) · Hybrid (core interno + complemento externo).',
        },
        {
          label: 'Fórmula real del TCO',
          detail: 'Costo de entrada + Operación + Cambios + Riesgo + Costo de salida.',
        },
        {
          label: '6 antídotos contra Lock-In',
          detail: 'Portabilidad, data export, transition assistance, open standards, exit plan y escrow.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Matriz Make-or-Buy para la plataforma IAM de SaludConecta',
        body: 'Al evaluar si construir o comprar el sistema de identidad médica (IAM) con pesos explícitos (Time-to-value 20 %, Seguridad 20 %, Integración 15 %, TCO 3 años 15 %, IP 10 %, Escalabilidad 10 %, Exitabilidad 10 %), Buy SaaS obtiene 3.75 frente a 3.35 de Make. Sin embargo, como Buy sacó apenas 2/5 en exitabilidad, SaludConecta condiciona la firma a soportar estándar OIDC/SAML abierto y exportación masiva de credenciales.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c10-t03',
      order: 3,
      title: 'Tema 3: Investigación de Mercado, SOW, Licitación (RFI/RFP/RFQ/ITT) y Bidder Conference',
      badge: 'Diapositivas 27–34',
      estimatedMinutes: 8,
      sourceSlides: [27, 28, 29, 30, 31, 32, 33, 34],
      summaryLead:
        'Un buen proceso competitivo empieza con un SOW sin ambigüedades, elige el documento de mercado exacto y protege la igualdad de información entre postores.',
      explanation: [
        'Antes de salir a contratar, Market Research indaga madurez tecnológica, competencia real y modelos de precios mediante demostraciones, pruebas de concepto (PoC), benchmarks o [[term:rfi]], evitando dos errores graves: redactar requisitos a medida de un vendedor favorito o confundir una demo comercial pulida con capacidad operativa real.',
        'La pieza central técnica del pliego es el [[term:sow]] (Statement of Work), que especifica ocho elementos: resultado esperado, alcance incluido y excluido, entregables y plazos, criterios de aceptación, restricciones regulatorias y de seguridad, interfaces/dependencias, niveles de servicio ([[term:sla]]) y transición de salida. Un SOW ambiguo no da flexibilidad: traslada el conflicto directamente al contrato y al futuro reclamo.',
        'Según la madurez de la necesidad se elige uno de cuatro documentos de licitación: [[term:rfi]] (Solicitud de Información: explorar capacidades y precios del mercado cuando aún no sabemos qué solución existe, nunca para adjudicar directo); [[term:rfp]] (Solicitud de Propuesta: problema complejo donde importa la arquitectura, metodología y enfoque técnico, no solo precio); [[term:rfq]] (Solicitud de Cotización: especificación estándar cerrada donde domina precio y plazo); e [[term:itt]] o IFB (Invitación formal a licitar bajo reglas estrictas, común en sector público).',
        'Durante el flujo competitivo, la [[term:bidder_conference]] resuelve dudas bajo igualdad de condiciones: canal formal único, respuestas escritas visibles para todos, cambios solo vía adenda formal y cero promesas verbales, respaldado por un Data Room con control de versiones y registro de preguntas. Antes de adjudicar, la [[term:due_diligence]] audita seis frentes del finalista: capacidad y referencias, solvencia financiera, ciberseguridad (SDLC seguro), situación legal/IP, continuidad operativa (BCP/DR) y cadena de subcontratistas.',
      ],
      keyBullets: [
        {
          label: 'RFI vs. RFP vs. RFQ vs. ITT',
          detail: 'RFI explora; RFP evalúa propuesta compleja; RFQ cotiza commodity estándar; ITT licita formalmente.',
        },
        {
          label: 'Regla de oro del SOW',
          detail: 'Lo que queda ambiguo en el SOW se paga después como cambio caro o claim.',
        },
        {
          label: 'Equidad en Bidder Conference',
          detail: 'Toda aclaración se comparte por igual con todos los postores y cambios van por adenda.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Documentos diferenciados y Due Diligence en SaludConecta',
        body: 'SaludConecta emite un RFQ para renovar licencias antivirus estándar (alcance cerrado), pero lanza un RFP para seleccionar la plataforma de analítica predictiva de reingresos hospitalarios. En la Bidder Conference un postor pregunta si los backups pueden alojarse fuera del país; el PM publica la respuesta negativa para los cinco concursantes y exige evidencias de certificación ISO 27001 y solvencia financiera en la Due Diligence.',
      },
      diagrams: [],
      miniExercise: {
        title: 'Práctica de Licitación: Elige el documento correcto (Diapositiva 34)',
        instructions: 'Selecciona qué documento de mercado corresponde a cada escenario de compra tecnológica.',
        choices: ['RFI', 'RFP', 'RFQ', 'ITT / IFB'],
        items: [
          {
            id: 'c10-doc-1',
            statement: 'A) Comprar 150 licencias estándar de seguridad endpoint con especificaciones técnicas completamente cerradas.',
            answer: 'RFQ',
            rationale: 'Cuando la solución es estándar y el criterio principal es comparar precio y plazo, se usa Request for Quotation.',
          },
          {
            id: 'c10-doc-2',
            statement: 'B) Necesitas una nueva plataforma de analítica clínica: conoces el problema pero no la arquitectura óptima.',
            answer: 'RFP',
            rationale: 'Cuando el problema es complejo y los proveedores deben proponer arquitectura, enfoque y precio, corresponde RFP.',
          },
          {
            id: 'c10-doc-3',
            statement: 'C) Quieres explorar qué soluciones de IA médica privada existen en el mercado antes de redactar bases.',
            answer: 'RFI',
            rationale: 'Request for Information sirve para investigar capacidades y modelos de precios sin compromiso de selección.',
          },
        ],
      },
    },
    {
      id: 'u3-c10-t04',
      order: 4,
      title: 'Tema 4: Evaluación y Selección de Proveedores — Best Value y Sensibilidad',
      badge: 'Diapositivas 36–40, 42–45',
      estimatedMinutes: 8,
      sourceSlides: [36, 37, 38, 39, 40, 42, 43, 44, 45],
      summaryLead:
        'Seleccionar por menor precio inicial suele resultar la opción más costosa en el ciclo de vida; evaluar en dos fases con criterios fijados ex ante protege el valor.',
      explanation: [
        'En el Appendix X4.6 de [[term:pmbok]] 8 se reconocen seis métodos de selección: Least Cost (menor costo solo para compras rutinarias bien definidas), Qualifications Only (por competencia en encargos pequeños), Quality Based (primero la mejor solución técnica), Quality & Cost (balance ponderado explícito), Single Source (única fuente justificada) y Fixed Budget (mejor propuesta técnica dentro de un tope fijo). PMBOK® 8 advierte expresamente que usar Least Cost en proyectos complejos degrada la calidad.',
        'Los criterios de selección (Appendix X4.7) abarcan nueve dimensiones: capacidad/escala, costo de ciclo de vida, fechas de entrega, cumplimiento regulatorio, enfoque técnico, competencias del equipo clave, estabilidad financiera, transferencia de conocimiento y credenciales de sostenibilidad y resiliencia (ESG, continuidad BCP/DR y soberanía de datos).',
        'Para evitar que un precio tentador contamine el juicio técnico, la evaluación se divide en Fase 1 Técnica (cumplimiento mínimo o criterios eliminatorios knockout, arquitectura, seguridad y PoC) y Fase 2 Económica (precio, TCO a varios años, indexación y costo de salida). Así se aplica el principio de [[term:best_value]]: la oferta A de US$ 70k con baja portabilidad puede costar mucho más que la oferta B de US$ 82k con seguridad sólida e integración limpia.',
        'Finalmente, el análisis de sensibilidad verifica si pequeños cambios en los pesos alterarían al ganador. Regla ética y de auditoría innegociable: los pesos y criterios knockout se fijan y publican antes de abrir las ofertas; cambiarlos después de ver los nombres destruye la trazabilidad del concurso.',
      ],
      keyBullets: [
        {
          label: '6 métodos PMBOK® 8',
          detail: 'Least Cost · Qualifications Only · Quality Based · Quality & Cost · Single Source · Fixed Budget.',
        },
        {
          label: 'Evaluación en 2 fases',
          detail: 'Primero calificar solvencia técnica y criterios knockout; luego evaluar TCO económico.',
        },
        {
          label: 'Regla de integridad',
          detail: 'Los pesos de la matriz se congelan antes de recibir propuestas, nunca después.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Best Value y análisis de sensibilidad en servicio SOC 24x7 para SaludConecta',
        body: 'Al licitar monitoreo de ciberseguridad SOC 24x7, el Postor A ofrece el precio más bajo (5/5 en TCO) pero solo 2/5 en portabilidad de salida y 3/5 en residencia de datos. El Postor B obtiene 4.30 frente a 4.00 gracias a mayor cobertura técnica, residencia de datos local y mejor plan de salida. Al correr análisis de sensibilidad bajando el peso de TCO, el Postor B sigue liderando con solidez.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: Un puntaje alto no compensa un riesgo knockout',
        standardView:
          'Las matrices ponderadas combinan criterios técnicos, económicos, de riesgo y sostenibilidad.',
        practicalView:
          'Si un proveedor obtiene 5/5 en precio y 5/5 en interfaz visual, pero almacena datos clínicos en una jurisdicción ilegal o carece de cifrado básico, ningún promedio ponderado debe salvarlo. Define criterios mínimos obligatorios (knockout) antes de calcular puntajes.',
      },
      diagrams: [],
    },
    {
      id: 'u3-c10-t05',
      order: 5,
      title: 'Tema 5: Tipos de Contratos, Espectro de Riesgos y Cláusulas Críticas (DORA / NIS2)',
      badge: 'Diapositivas 47–63',
      estimatedMinutes: 11,
      sourceSlides: [47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63],
      summaryLead:
        'El contrato es una arquitectura de riesgos e incentivos: el mejor modelo asigna cada incertidumbre a la parte mejor preparada para gestionarla.',
      explanation: [
        'Como muestra el espectro contractual de [[term:pmbok]] 8 (Appendix X4.8), a mayor certeza de alcance es más viable transferir riesgo de costo al vendedor; a mayor incertidumbre, el comprador retiene mayor exposición. En el extremo de menor riesgo de costo para el comprador está el Precio Fijo ([[term:ffp]], FPIF con incentivo por desempeño o FPEPA con ajuste económico), ideal cuando el alcance es claro y estable; si se fuerza un FFP sobre requisitos volátiles, el vendedor infla el precio con prima de riesgo o recorta calidad y genera reclamos.',
        'En el extremo opuesto, [[term:cost_reimbursable]] (CPFF, CPIF, CPAF) reembolsa costos permitidos más un honorario en proyectos de I+D o alta incertidumbre, pero exige auditoría fuerte al comprador. En zona intermedia conviven [[term:tm_contract]] (tarifa por hora + materiales, útil para consultoría y backlog evolutivo si se controla con rate card, tope NTE y burn rate) y [[term:target_cost]] (se fija un costo objetivo y ahorros o sobrecostos se comparten mediante fórmula acordada).',
        'PMBOK® 8 (Appendix X4.8.2) destaca cuatro tendencias modernas: Contratación Ágil (contratar capacidad e incrementos con topes y demos frecuentes sin usar "ágil" como excusa para omitir límites), Contratos Basados en Resultados (Outcome-Based, cuidando atribución y gaming de métricas), Smart Contracts (automatizan pagos por hitos verificados, recordando que automatizar una mala cláusula solo automatiza el problema) y contratación sostenible/colaborativa.',
        'Todo contrato TI debe separar tres capas —Acceptance Criteria (¿acepto el entregable?), [[term:sla]] (¿cómo opera el servicio, ej. 99.95 %?) y [[term:kpi]] (¿cómo mido desempeño como MTTR?) más Service Credits— e incluir ocho cláusulas críticas: IP/licencia, propiedad y retorno de datos, seguridad/auditoría, subprocesadores, soporte, cambios, límites de responsabilidad y salida. Regulaciones como [[term:dora_eu]] (Arts. 28–30), [[term:nis2]] (Regulación 2024/2690) y las guías ENISA 2026 para hospitales obligan a incorporar ciberseguridad "by design" y planes de salida antes de contratar.',
      ],
      keyBullets: [
        {
          label: 'Espectro de riesgo',
          detail: 'Cost-Reimbursable (riesgo en Comprador) ↔ T&M ↔ Target-Cost ↔ Fixed Price (riesgo en Vendedor).',
        },
        {
          label: '3 capas de medición',
          detail: 'Acceptance Criteria (entregable) · SLA (nivel operativo y créditos) · KPI (desempeño continuo).',
        },
        {
          label: 'Seguridad by design (ENISA 2026)',
          detail: 'DORA y NIS2 exigen cláusulas de auditoría, notificación de incidentes, subcontratistas y exit plan.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Contratos diferenciados para el ecosistema SaludConecta',
        body: 'SaludConecta aplica tres modelos según incertidumbre: (1) FFP para integrar una API estándar de verificación de DNI con alcance cerrado; (2) T&M con tope presupuestario NTE y rate card para la célula ágil DevSecOps durante 6 meses de backlog cambiante; y (3) Cost-Reimbursable acotado para un PoC de I+D en transcripción clínica por voz, incorporando desde el pliego cláusulas de cifrado, notificación de brechas en 24 h y exportación de historias al cierre.',
      },
      professorMindset: {
        title: 'Criterio del Profesor: El contrato más duro suele ser el más frágil',
        standardView:
          'PMBOK® 8 recomienda alinear la estructura contractual con el grado de definición del alcance y el reparto óptimo de riesgo.',
        practicalView:
          'Forzar un contrato de precio fijo cerrado cuando tu propio cliente aún no define las reglas de negocio no te protege: simplemente garantiza que el proveedor te cobrará cada ajuste como adicional carísimo o te entregará el mínimo literal para cumplir.',
      },
      diagrams: ['contract-risk-spectrum'],
      miniExercise: {
        title: 'Práctica de Contratos: Asigna el modelo contractual (Diapositiva 63)',
        instructions: 'Elige el tipo de contrato más coherente con el nivel de incertidumbre de cada escenario.',
        choices: ['Fixed Price (FFP)', 'T&M con Tope (NTE)', 'Cost-Reimbursable', 'Target Cost / Colaborativo'],
        items: [
          {
            id: 'c10-con-1',
            statement: 'A) Integración puntual de una API bancaria con especificación técnica cerrada y pruebas definidas.',
            answer: 'Fixed Price (FFP)',
            rationale: 'Con alcance claro y baja volatilidad, el precio fijo cerrado da certidumbre presupuestaria.',
          },
          {
            id: 'c10-con-2',
            statement: 'B) Célula externa DevSecOps por 6 meses trabajando sobre un backlog de producto evolutivo.',
            answer: 'T&M con Tope (NTE)',
            rationale: 'Permite flexibilidad iterativa protegiendo el presupuesto mediante tarifas pactadas y techo máximo.',
          },
          {
            id: 'c10-con-3',
            statement: 'C) Prueba de concepto de I+D con alta incertidumbre tecnológica y alcance exploratorio.',
            answer: 'Cost-Reimbursable',
            rationale: 'En exploración de I+D ningún proveedor asumirá precio fijo razonable sin prima prohibitiva.',
          },
        ],
      },
    },
    {
      id: 'u3-c10-t06',
      order: 6,
      title: 'Tema 6: Gestión de Proveedores, Cambios, Claims, ADR e Integración',
      badge: 'Diapositivas 65–71, 73–75, 77–82',
      estimatedMinutes: 10,
      sourceSlides: [65, 66, 67, 68, 69, 70, 71, 73, 74, 75, 77, 78, 79, 80, 81, 82],
      summaryLead:
        'Firmar el contrato marca el inicio de la relación, no el final: gobernar proveedores requiere Scorecards, control estricto de cambios y resolución constructiva de claims.',
      explanation: [
        'Un modelo de gobernanza de proveedores articula seis ritmos: operativo diario/semanal (bloqueos), mensual (SLA, KPIs, forecast y riesgos), trimestral (roadmap e innovación), comité directivo (escalamientos), auditorías (seguridad, costos y cumplimiento según derechos pactados en contrato) y revisión de renovación o salida. Para evaluar más allá de la sensación subjetiva se usa un Supplier Scorecard con semáforo en siete dimensiones: Delivery, Quality, Service (SLA), Security, Commercial, Relationship y Value. Es clave distinguir Contract Compliance (cumplir obligaciones literales) de Supplier Performance (aportar valor real, anticipar riesgos y transferir conocimiento).',
        'Los cambios contractuales deben seguir seis pasos antes de comprometer trabajo: Solicitud → Análisis de impacto (alcance, precio, plazo, riesgo, responsabilidad) → Autoridad → Negociación → Aprobación → Nueva línea base y adenda formal. La frase "empieza ahora y luego regularizamos" es la fábrica número uno de [[term:claims]] (reclamaciones). Los claims nacen principalmente por seis causas: ambigüedad del SOW, cambios informales, demoras en dependencias o accesos, defectos de calidad, pagos disputados o conflictos de IP/datos.',
        'La administración de reclamaciones sigue seis etapas (Detectar → Notificar → Documentar evidencia → Analizar causa, derecho contractual y cuantía → Negociar → Resolver). Cuando la negociación directa se traba, [[term:pmbok]] 8 prioriza mecanismos de [[term:adr]] (Resolución Alternativa de Disputas) en orden creciente de formalidad y menor control de las partes: Negociación directa → Mediación → Determinación por experto técnico → Dispute Review Board → Arbitraje vinculante → Litigio estatal (último recurso lento y costoso). En negociación colaborativa se separan intereses de posiciones, se define el BATNA (mejor alternativa al acuerdo negociado) y se negocia en paquete (precio + SLA + límite de responsabilidad + salida).',
        'Finalmente, toda adquisición debe integrarse al proyecto alimentando el [[term:risk_register]] con riesgos específicos de terceros (soporte que no escala, lock-in, subcontratistas opacos, alzas cloud, retraso de licitación y claims) y diferenciando proveedores transaccionales (commodities) de estratégicos (capacidad crítica multianual).',
      ],
      keyBullets: [
        {
          label: 'Compliance ≠ Performance',
          detail: 'Un proveedor puede cumplir el SLA mínimo literal y aun así destruir valor si no colabora ni transfiere saber.',
        },
        {
          label: 'Origen de los Claims',
          detail: 'SOW ambiguo, cambios verbales no formalizados, demoras de acceso/dependencias y aceptación difusa.',
        },
        {
          label: 'Escalera ADR',
          detail: 'Negociación → Mediación → Experto técnico → Review Board → Arbitraje → Litigio (evitar al máximo).',
        },
        {
          label: 'Integración PE2/PE3',
          detail: 'Los riesgos de proveedor, SLA y mecanismos de cambio pasan directo al Risk Register y tablero PE3.',
        },
      ],
      example: {
        project: 'SaludConecta',
        title: 'Prevención de Claim y mediación ADR en SaludConecta',
        body: 'El proveedor de mensajería clínica reclama US$ 14,000 extra alegando que integrar notificaciones de WhatsApp no estaba en el SOW. En lugar de ir a litigio ni pagar sin análisis, el PM revisa el SOW, la bitácora de preguntas de la Bidder Conference y el registro de cambios: demuestra que el canal SMS sí estaba incluido pero WhatsApp fue pedido verbalmente por un jefe de área sin Change Request. Acuerdan vía negociación directa basada en intereses un paquete que reconoce solo las horas reales de integración a tarifa pactada a cambio de extender la garantía de soporte.',
      },
      diagrams: ['contract-risk-spectrum'],
    },
  ],
  closingCase: {
    id: 'u3-c10-case',
    title: 'Caso Real de Cierre: Reforma Europea 2026 & EdIS Programme (Irlanda del Norte)',
    subtitle: 'Por qué Europa abandona el "menor precio" (Public Procurement Act 2026) y qué ocurre cuando un contrato adjudicado no aterriza en un plan ejecutable',
    sourceSlides: [2, 41, 72],
    context:
      'Dos hitos reales 2025–2026 iluminan los extremos de la gestión de adquisiciones. Primero, el 9 de septiembre de 2026 la Comisión Europea propuso el Public Procurement Act para reformar la compra pública priorizando "Best Value" (mejor relación precio–calidad) junto con criterios estratégicos de resiliencia, sostenibilidad e innovación. Segundo, el informe de la Northern Ireland Audit Office (2025–2026) documentó el tropiezo del EdIS Programme: tras adjudicar un Socio Estratégico, las partes no lograron acordar un plan detallado de implementación ni hitos realistas; se emitió un Notifiable Default y, tras procedimientos de rectificación y conversaciones "without prejudice", el contrato terminó por mutuo acuerdo.',
    whatWentWrong:
      'Ambos casos muestran las dos caras de la misma moneda: adjudicar únicamente por el menor precio destruye valor en proyectos complejos por costos ocultos de seguridad, [[term:vendor_lock_in]] y baja resiliencia; pero incluso al elegir un socio estratégico, creer que el [[term:procurement]] termina al firmar el contrato (award) fracasa si no existen un [[term:sow]] ejecutable, realismo de recursos, gobernanza contractual post-firma y alertas tempranas antes de que escale un conflicto.',
    sixLenses: [
      {
        code: 'B',
        name: 'Selección por Best Value',
        question: '¿Se evaluó valor de ciclo de vida, calidad y resiliencia o solo precio inicial?',
        diagnosis:
          'La propuesta europea 2026 confirma que "lowest price" es insuficiente en compras tecnológicas complejas; se debe ponderar TCO, calidad, ciberseguridad y sostenibilidad.',
        linkedSectionId: 'u3-c10-t04',
      },
      {
        code: 'S',
        name: 'Claridad de SOW e Implementación',
        question: '¿Estaban aterrizados los hitos y entregables antes de adjudicar?',
        diagnosis:
          'En el EdIS Programme, la incapacidad de pactar un plan detallado de implementación e hitos tras el award demostró brechas graves en definición previa y realismo de entrega.',
        linkedSectionId: 'u3-c10-t03',
      },
      {
        code: 'C',
        name: 'Arquitectura Contractual y Salida',
        question: '¿El contrato contemplaba mecanismos de rectificación y terminación ordenada?',
        diagnosis:
          'La emisión de Notifiable Default y posterior terminación por mutuo acuerdo subraya la importancia de prever cláusulas claras de incumplimiento, salida y transición.',
        linkedSectionId: 'u3-c10-t05',
      },
      {
        code: 'G',
        name: 'Gobierno Post-Award y Disputas',
        question: '¿Existían alertas tempranas y resolución estructurada sin litigio destructivo?',
        diagnosis:
          'El caso EdIS reafirma que firmar es el inicio del gobierno del proveedor: se requieren Scorecards, early warnings y mecanismos escalonados tipo ADR.',
        linkedSectionId: 'u3-c10-t06',
      },
    ],
    takeaways: [
      'Procurement en PMBOK® 8 es gobernanza: modifica alcance, cronograma, finanzas, seguridad y riesgo.',
      'Precio inicial ≠ TCO; incluye integración, operación, riesgo de fallas y costo de salida.',
      'Make-or-Buy es estratégica y debe proteger la ventaja competitiva y evitar el vendor lock-in.',
      'Fija y congela los criterios de selección antes de abrir ofertas; aplica Best Value y Due Diligence.',
      'Elige el modelo contractual según certeza de alcance (FFP, T&M, Cost-Reimbursable, Target-Cost) con cláusulas DORA/NIS2.',
      'Los claims se previenen con SOW preciso, control formal de cambios y evidencia; si surgen, prioriza ADR sobre litigio.',
    ],
    linkedSectionIds: ['u3-c10-t03', 'u3-c10-t04', 'u3-c10-t05', 'u3-c10-t06'],
  },
  bridgeOut:
    'Con la Clase 10 cerramos el Tramo 3 (Planificación financiera/riesgo de C7 → Ejecución y QA de C9 → Adquisiciones y contratos de C10). En la Clase 11 entraremos a Monitoreo, Control y Valor Ganado (EVM) para medir desempeño objetivo sobre todas estas líneas base y contratos.',
  mediaCards: [
    {
      id: 'media-c10-1',
      title: 'Selector rápido de licitación y contrato: RFI · RFP · RFQ · ITT y FFP · T&M · CR',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Mapa mental para emparejar el grado de incertidumbre del alcance con el documento de mercado y contrato exacto.',
      keyPoints: [
        'Baja incertidumbre y commodity → RFQ + Fixed Price (FFP), riesgo de costo en el vendedor.',
        'Alcance complejo o evolutivo → RFP (Best Value) + T&M con tope NTE o Target-Cost.',
        'Alta incertidumbre I+D → RFI previo + Cost-Reimbursable con auditoría estricta y métricas.',
      ],
    },
    {
      id: 'media-c10-2',
      title: 'Checklist Anti-Claims y Anti-Lock-In para contratos de software',
      durationLabel: 'Lectura 2 min · Offline',
      summary:
        'Ocho verificaciones obligatorias antes de firmar cualquier acuerdo tecnológico o servicio cloud/IA.',
      keyPoints: [
        'SOW con criterios de aceptación objetivos, exclusiones explícitas y proceso formal de cambios (sin "luego regularizamos").',
        'Cláusulas de seguridad by design (DORA/NIS2): residencia de datos, derecho de auditoría y aprobación de subprocesadores.',
        'Cláusula de salida desde el día cero: exportación abierta de datos y asistencia de transición.',
      ],
    },
  ],
  excludedSlides: [
    {
      slide: 1,
      reason: 'cover',
      note: 'Portada de la Clase 10: Adquisiciones y Proveedores en Proyectos.',
    },
    {
      slide: 3,
      reason: 'agenda',
      note: 'Agenda de la sesión: 8 bloques temáticos.',
    },
    {
      slide: 7,
      reason: 'divider',
      note: 'Separador visual del bloque 1: Procurement en PMBOK® 8.',
    },
    {
      slide: 18,
      reason: 'divider',
      note: 'Separador visual del bloque 2: Make-or-Buy.',
    },
    {
      slide: 26,
      reason: 'divider',
      note: 'Separador visual del bloque 3: Sourcing Strategy & Mercado.',
    },
    {
      slide: 35,
      reason: 'divider',
      note: 'Separador visual del bloque 4: Source Selection.',
    },
    {
      slide: 46,
      reason: 'divider',
      note: 'Separador visual del bloque 5: Contract Types.',
    },
    {
      slide: 64,
      reason: 'divider',
      note: 'Separador visual del bloque 6: Supplier Management & Claims.',
    },
    {
      slide: 76,
      reason: 'divider',
      note: 'Separador visual del bloque 7: Integración con el Proyecto de Curso.',
    },
  ],
};

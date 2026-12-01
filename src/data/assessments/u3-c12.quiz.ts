import type { ClassQuiz } from '@/types/curriculum';

export const quizU3C12: ClassQuiz = {
  classId: 'u3-c12',
  passingPercent: 80,
  sessionSize: 10,
  families: [
    {
      familyId: 'u3-c12-f01',
      topicLabel: 'Assess and Implement Changes y Clasificación de Eventos',
      remediationSectionId: 'u3-c12-t01',
      sourceSlides: [8, 9, 10],
      variants: [
        {
          variantId: 'u3-c12-f01-v1',
          prompt:
            'Según [[term:pmbok]] 8, ¿dónde se ubica el Control Integrado de Cambios frente a la estructura de la edición anterior?',
          options: [
            { id: 'a', text: 'Actúa como técnica dentro de Assess and Implement Changes en Gobernanza.' },
            { id: 'b', text: 'Permanece como un proceso aislado dentro del cierre administrativo final.' },
            { id: 'c', text: 'Reemplaza por completo la gestión del backlog en equipos adaptativos.' },
            { id: 'd', text: 'Se limita únicamente a cambios de precio en contratos con terceros.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. En PMBOK® 8 el proceso pertenece al Dominio de Gobernanza (§2.1.6.8) y el Integrated Change Control es una técnica junto con MCDA y Backlog Management.',
          feedbackIncorrect:
            'Revisa la diapositiva 9: no debe tratarse como proceso independiente de PMBOK® 6 sino como herramienta dentro de Assess and Implement Changes.',
        },
        {
          variantId: 'u3-c12-f01-v2',
          prompt:
            'Un botón del formulario de recetas incumple la validación ya aprobada en requisitos. ¿Cuál es el tratamiento inicial correcto antes de abrir un cambio formal?',
          options: [
            { id: 'a', text: 'Gestionarlo como defecto con reparación y evidencia de control de calidad.' },
            { id: 'b', text: 'Elevarlo directo al comité estratégico como nuevo proyecto del portafolio.' },
            { id: 'c', text: 'Archivarlo como riesgo incierto futuro hasta la auditoría del cierre.' },
            { id: 'd', text: 'Exigir firma de adenda contractual antes de corregir el código fuente.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Una no conformidad frente a un requisito aprobado es un defecto; se corrige y verifica sin inflar burocráticamente el flujo de cambios.',
          feedbackIncorrect:
            'Consulta las diapositivas 8 y 42: confundir un defecto con una solicitud de cambio genera burocracia innecesaria salvo si afecta una línea base.',
        },
      ],
    },
    {
      familyId: 'u3-c12-f02',
      topicLabel: 'Gobernanza de Cambios y Autoridad por Enfoque',
      remediationSectionId: 'u3-c12-t01',
      sourceSlides: [11, 12, 20],
      variants: [
        {
          variantId: 'u3-c12-f02-v1',
          prompt:
            'Un cambio técnico suma cinco por ciento de costo, introduce una nueva dependencia externa y exige actualizar dos líneas base. ¿Quién debe decidirlo?',
          options: [
            { id: 'a', text: 'El desarrollador de turno durante la reunión diaria de sincronización.' },
            { id: 'b', text: 'El [[term:ccb]] autorizado para impactos multidominio sobre líneas base.' },
            { id: 'c', text: 'El equipo de mesa de ayuda al recibir los tickets de usuarios finales.' },
            { id: 'd', text: 'El proveedor de nube por tratarse de un ajuste técnico de arquitectura.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Bien. Cuando un cambio afecta líneas base y múltiples dominios excede la tolerancia delegada del PM y corresponde al CCB.',
          feedbackIncorrect:
            'Revisa las diapositivas 11 y 20: la autoridad se define por nivel de impacto; cambios multidominio sobre baselines suben al CCB.',
        },
        {
          variantId: 'u3-c12-f02-v2',
          prompt:
            'En un proyecto [[term:hybrid]], ¿cómo deben gobernarse las solicitudes de cambio para evitar tanto el caos como la parálisis?',
          options: [
            { id: 'a', text: 'Pasar hasta el cambio de color de un botón por votación formal del directorio.' },
            { id: 'b', text: 'Eliminar líneas base presupuestales y dejar que el equipo cambie fechas.' },
            { id: 'c', text: 'Fijar fronteras entre backlog flexible e hitos o contratos bajo control formal.' },
            { id: 'd', text: 'Prohibir toda modificación de historias desde el inicio hasta la entrega final.' },
          ],
          correctOptionId: 'c',
          feedbackCorrect:
            'Exacto. El gobierno híbrido traza fronteras explícitas: flexibilidad en el backlog interno y control formal en hitos regulatorios, presupuesto y contratos.',
          feedbackIncorrect:
            'Consulta la diapositiva 12: la clave del híbrido es definir qué puede repriorizarse ágilmente y qué protege control formal.',
        },
      ],
    },
    {
      familyId: 'u3-c12-f03',
      topicLabel: 'Flujo del Cambio, Emergency Change e Impacto Multidominio',
      remediationSectionId: 'u3-c12-t02',
      sourceSlides: [13, 15, 16, 19, 21],
      variants: [
        {
          variantId: 'u3-c12-f03-v1',
          prompt:
            'Aparece una vulnerabilidad 0-day en producción que exige un cambio de emergencia en menos de dos horas. ¿Qué elementos NO pueden eliminarse del flujo?',
          options: [
            { id: 'a', text: 'Registro, autoridad de emergencia, plan de [[term:rollback]] y post-review.' },
            { id: 'b', text: 'Debate mensual presencial con acta notarial previa a tocar servidores.' },
            { id: 'c', text: 'Congelamiento completo de métricas de observabilidad durante una semana.' },
            { id: 'd', text: 'Aprobación unánime de todos los proveedores comerciales del portafolio.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Un Emergency Change comprime tiempos de aprobación, pero conserva registro, autoridad, evaluación mínima, rollback y revisión posterior.',
          feedbackIncorrect:
            'Revisa la diapositiva 19: emergencia significa flujo comprimido, no ausencia de gobernanza ni de plan de reversión.',
        },
        {
          variantId: 'u3-c12-f03-v2',
          prompt:
            'El equipo aprueba una [[term:change_request]] revisando solo horas de programación y sin evaluar contratos, calidad, riesgos ni usuarios. ¿Qué falla ocurrió?',
          options: [
            { id: 'a', text: 'Se omitió el análisis de impacto multidominio antes de tomar la decisión.' },
            { id: 'b', text: 'Se aplicó exceso de trazabilidad entre requisitos y línea base de costos.' },
            { id: 'c', text: 'Se ejecutó un análisis multicriterio demasiado riguroso para el comité.' },
            { id: 'd', text: 'Se respetaron todas las reglas recomendadas para gobernar cambios.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Evaluar un cambio exige revisar ocho dominios: alcance, cronograma, finanzas, recursos, riesgo, calidad, interesados y adquisiciones.',
          feedbackIncorrect:
            'Consulta la diapositiva 16: analizar únicamente esfuerzo técnico oculta impactos contractuales, de pruebas o de adopción.',
        },
      ],
    },
    {
      familyId: 'u3-c12-f04',
      topicLabel: 'MCDA, Costo-Beneficio y Escalamiento',
      remediationSectionId: 'u3-c12-t02',
      sourceSlides: [22, 23, 24, 26],
      variants: [
        {
          variantId: 'u3-c12-f04-v1',
          prompt:
            'Al utilizar una matriz [[term:mcda]] en el [[term:ccb]] con pesos para valor, riesgo, costo, tiempo y reversibilidad, ¿qué papel cumple el puntaje final?',
          options: [
            { id: 'a', text: 'Reemplaza automáticamente al patrocinador y dicta una orden indiscutible.' },
            { id: 'b', text: 'Transparenta trade-offs entre criterios para evitar decisiones intuitivas.' },
            { id: 'c', text: 'Garantiza que ninguna opción seleccionada presente riesgo residual alguno.' },
            { id: 'd', text: 'Sirve únicamente para justificar decisiones políticas tomadas de antemano.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Muy bien. Como destaca la diapositiva 23, la matriz no decide sola: hace explícitos los trade-offs y la trazabilidad del debate.',
          feedbackIncorrect:
            'Revisa la diapositiva 23: el análisis multicriterio ordena la discusión objetiva, no sustituye el juicio de gobernanza.',
        },
        {
          variantId: 'u3-c12-f04-v2',
          prompt:
            'Una propuesta de cambio crea fuerte vendor lock-in con alto costo de reversión y entra en conflicto con normas de cumplimiento. ¿Qué corresponde hacer al PM?',
          options: [
            { id: 'a', text: 'Aprobarla internamente para no demorar la velocidad del sprint actual.' },
            { id: 'b', text: 'Escalar la decisión por irreversibilidad y conflicto de objetivos clave.' },
            { id: 'c', text: 'Convertirla en tarea técnica menor oculta dentro del código del backend.' },
            { id: 'd', text: 'Postergar su registro hasta validar si alguien nota la dependencia luego.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Correcto. Irreversibilidad, conflicto valor-compliance e impacto estratégico son gatillos claros de escalamiento a nivel superior.',
          feedbackIncorrect:
            'Consulta la diapositiva 26: cuando un cambio supera mandato o introduce lock-in irreversible debe escalarse.',
        },
      ],
    },
    {
      familyId: 'u3-c12-f05',
      topicLabel: 'Respuestas a Riesgos: Contingencia, Fallback y Workaround',
      remediationSectionId: 'u3-c12-t03',
      sourceSlides: [28, 29, 30, 33],
      variants: [
        {
          variantId: 'u3-c12-f05-v1',
          prompt:
            'Se dispara un trigger de riesgo y el plan de contingencia primario no logra contener la demora del proveedor. ¿Qué plan predefinido entra en acción ahora?',
          options: [
            { id: 'a', text: 'El [[term:fallback_plan]] diseñado por si la respuesta inicial falla.' },
            { id: 'b', text: 'Una nueva línea base contable para ocultar el atraso acumulado.' },
            { id: 'c', text: 'La eliminación de los criterios de aceptación de pruebas de usuario.' },
            { id: 'd', text: 'El acta de cierre definitivo del proyecto sin transferir operaciones.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. El Fallback Plan es el plan alternativo previsto cuando la respuesta primaria o contingencia no funciona o resulta insuficiente.',
          feedbackIncorrect:
            'Revisa la diapositiva 33: contingencia se activa por trigger; fallback entra si la respuesta primaria no basta.',
        },
        {
          variantId: 'u3-c12-f05-v2',
          prompt:
            'Tras aplicar una respuesta de mitigación ante una falla de seguridad, ¿por qué Monitor Risks revisa tanto [[term:residual_risk]] como riesgo secundario?',
          options: [
            { id: 'a', text: 'Porque cada medida deja exposición remanente y puede crear nuevos riesgos.' },
            { id: 'b', text: 'Porque toda mitigación elimina el cien por ciento de la incertidumbre previa.' },
            { id: 'c', text: 'Porque los riesgos secundarios se ignoran hasta finalizar el contrato anual.' },
            { id: 'd', text: 'Porque las respuestas a riesgos operan aisladas del cronograma.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Mitigar reduce exposición pero deja riesgo residual, y la propia acción aplicada puede generar riesgos secundarios nuevos.',
          feedbackIncorrect:
            'Consulta las diapositivas 29–30: monitorear riesgos verifica si la respuesta funcionó, qué exposición queda y qué riesgos nuevos generó.',
        },
      ],
    },
    {
      familyId: 'u3-c12-f06',
      topicLabel: 'Verified vs. Accepted Deliverables y Criterios de Aceptación',
      remediationSectionId: 'u3-c12-t04',
      sourceSlides: [36, 37, 38, 39],
      variants: [
        {
          variantId: 'u3-c12-f06-v1',
          prompt:
            'El equipo de pruebas verifica que el módulo cumple especificaciones técnicas internas, pero el [[term:sponsor]] aún no valida el entregable en [[term:uat]]. ¿Qué estado tiene?',
          options: [
            { id: 'a', text: 'Es un Verified Deliverable pendiente de aceptación en Validate Scope.' },
            { id: 'b', text: 'Es un Accepted Deliverable listo para facturación y cierre total.' },
            { id: 'c', text: 'Es un entregable rechazado por carecer de código fuente compilado.' },
            { id: 'd', text: 'Es un cambio de emergencia exento de criterios de calidad formal.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. El control interno produce Verified Deliverables; la firma del interesado autorizado en Validate Scope los convierte en Accepted Deliverables.',
          feedbackIncorrect:
            'Revisa la diapositiva 36: verificación técnica (QC) y aceptación formal del interesado (Validate Scope) son pasos distintos.',
        },
        {
          variantId: 'u3-c12-f06-v2',
          prompt:
            'Un documento de requisitos afirma que "el portal de citas médicas debe ser rápido y confiable". ¿Por qué falla como criterio de aceptación?',
          options: [
            { id: 'a', text: 'Porque carece de métrica, umbral, escenario, método de prueba y autoridad.' },
            { id: 'b', text: 'Porque menciona la palabra rápido en lugar de incluir gráficos en color.' },
            { id: 'c', text: 'Porque los criterios de aceptación solo aplican a infraestructura física.' },
            { id: 'd', text: 'Porque todo criterio válido debe exigir tiempo de respuesta de cero segundos.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Un criterio verificable especifica métrica, umbral cuantitativo, escenario de carga, método de prueba y quien firma aceptación.',
          feedbackIncorrect:
            'Consulta la diapositiva 39: sin métrica, umbral y prueba objetiva no es posible verificar ni aceptar imparcialmente.',
        },
      ],
    },
    {
      familyId: 'u3-c12-f07',
      topicLabel: 'QA vs. QC, Defecto vs. Cambio y UAT',
      remediationSectionId: 'u3-c12-t04',
      sourceSlides: [40, 42, 44, 45],
      variants: [
        {
          variantId: 'u3-c12-f07-v1',
          prompt:
            'Diez días antes del lanzamiento y tras haber aprobado [[term:uat]], el proveedor externo cambia campos y límites de su API. ¿Qué exige la gobernanza de calidad?',
          options: [
            { id: 'a', text: 'Actualizar el código rápido y pasar a producción sin repetir validaciones.' },
            { id: 'b', text: 'Registrar CR, evaluar impacto, correr regresión, revalidar y actualizar plan.' },
            { id: 'c', text: 'Aceptar el sistema con la firma antigua porque la interfaz visual no cambió.' },
            { id: 'd', text: 'Desactivar las pruebas automatizadas para ahorrar tiempo antes del hito.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Un cambio de contrato técnico tras UAT invalida la evidencia previa y exige cambio formal, pruebas de regresión y nueva aceptación.',
          feedbackIncorrect:
            'Revisa la diapositiva 45: que el producto "parezca funcionar" no basta cuando cambian campos y límites de tasa externos.',
        },
        {
          variantId: 'u3-c12-f07-v2',
          prompt:
            '¿Qué distingue concretamente a [[term:qa]] de [[term:qc]] en un proyecto de software según [[term:pmbok]] 8?',
          options: [
            { id: 'a', text: 'QA previene fallas auditando procesos; QC inspecciona el entregable concreto.' },
            { id: 'b', text: 'QA escribe pruebas unitarias finales; QC redacta el acta constitutiva inicial.' },
            { id: 'c', text: 'QA ocurre solo tras el lanzamiento; QC ocurre únicamente antes de programar.' },
            { id: 'd', text: 'QA pertenece al cliente final y QC corresponde exclusivamente al proveedor.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Bien. QA asegura que el proceso y la Definition of Done prevengan defectos; QC mide y prueba el entregable específico contra criterios.',
          feedbackIncorrect:
            'Consulta la diapositiva 40: QA se enfoca en la calidad del proceso; QC se enfoca en inspeccionar y probar el producto.',
        },
      ],
    },
    {
      familyId: 'u3-c12-f08',
      topicLabel: 'Replanificación: Rebaseline vs. Forecast Update',
      remediationSectionId: 'u3-c12-t05',
      sourceSlides: [47, 48, 54, 55],
      variants: [
        {
          variantId: 'u3-c12-f08-v1',
          prompt:
            'El proyecto lleva un [[term:cpi]] de 0.78 y el jefe de área propone ejecutar un [[term:rebaseline]] financiero únicamente para que el tablero vuelva a mostrar verde. ¿Es correcto?',
          options: [
            { id: 'a', text: 'Sí, porque permite empezar de cero eliminando la mala variación histórica.' },
            { id: 'b', text: 'No, porque Rebaseline no debe borrar desvíos; corresponde Forecast Update.' },
            { id: 'c', text: 'Sí, porque toda variación desfavorable anula la línea base original sola.' },
            { id: 'd', text: 'No, porque ninguna línea base puede modificarse bajo ninguna circunstancia.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Rebaseline solo se autoriza cuando cambia legítimamente el alcance o presupuesto aprobado; ocultar una mala gestión con rebaseline destruye el control.',
          feedbackIncorrect:
            'Revisa la diapositiva 48: actualizar el EAC es Forecast Update; rebaselinar para "maquillar" el pasado es mala práctica grave.',
        },
        {
          variantId: 'u3-c12-f08-v2',
          prompt:
            'En un proyecto híbrido ingresa un nuevo requisito de 18 puntos de historia mientras fecha regulatoria y tope presupuestal son fijos. ¿Cómo se replanifica?',
          options: [
            { id: 'a', text: 'Se reprioriza el backlog difiriendo otros ítems sin violar guardrails fijos.' },
            { id: 'b', text: 'Se suman los 18 puntos ignorando capacidad y reduciendo pruebas de seguridad.' },
            { id: 'c', text: 'Se extiende automáticamente la fecha regulatoria sin consultar gobernanza.' },
            { id: 'd', text: 'Se paralizan todos los sprints hasta redactar un nuevo contrato anual.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. La replanificación híbrida protege los guardrails fijos (regulación, presupuesto, seguridad) ajustando el orden y alcance del backlog.',
          feedbackIncorrect:
            'Consulta las diapositivas 55 y 80: el espacio flexible permite repriorizar historias siempre que se respeten las restricciones fijas.',
        },
      ],
    },
    {
      familyId: 'u3-c12-f09',
      topicLabel: 'Aprendizaje Continuo: Blameless Postmortem, RCA y 5 Porqués',
      remediationSectionId: 'u3-c12-t06',
      sourceSlides: [58, 59, 60, 61, 62],
      variants: [
        {
          variantId: 'u3-c12-f09-v1',
          prompt:
            'Un gerente rechaza hacer un [[term:blameless_postmortem]] alegando que "sin culpa significa que nadie rinde cuentas por los errores". ¿Cuál es el error conceptual?',
          options: [
            { id: 'a', text: 'Blameless mantiene accountability pero busca fallas sistémicas, no chivos.' },
            { id: 'b', text: 'Blameless exige ocultar los hechos técnicos del incidente en el reporte final.' },
            { id: 'c', text: 'Blameless prohíbe implementar nuevos controles o pruebas automatizadas luego.' },
            { id: 'd', text: 'Blameless reemplaza las retrospectivas por sanciones económicas automáticas.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Muy bien. Un postmortem sin culpa nombra los hechos y mantiene responsabilidad, pero investiga las condiciones del sistema en lugar de castigar personas.',
          feedbackIncorrect:
            'Revisa la diapositiva 62: blameless no oculta errores ni elimina accountability; convierte hallazgos en controles sistémicos.',
        },
        {
          variantId: 'u3-c12-f09-v2',
          prompt:
            'Al aplicar los 5 Porqués tras una caída en producción, ¿cuándo sabemos que el análisis de causa raíz llegó a un nivel accionable?',
          options: [
            { id: 'a', text: 'Cuando identifica al programador que hizo el último commit del viernes.' },
            { id: 'b', text: 'Cuando descubre el vacío en criterios de riesgo o gobernanza del cambio.' },
            { id: 'c', text: 'Cuando concluye que el incidente ocurrió por mala suerte imprevisible.' },
            { id: 'd', text: 'Cuando archiva el evento para revisarlo recién al cierre del proyecto.' },
          ],
          correctOptionId: 'b',
          feedbackCorrect:
            'Exacto. Como muestra la diapositiva 61, los 5 Porqués escalan desde la falla técnica inmediata hasta la brecha de gobernanza o control.',
          feedbackIncorrect:
            'Consulta las diapositivas 59–61: detenerse en "error humano" deja intacto el sistema que permitió que un error local escalara.',
        },
      ],
    },
    {
      familyId: 'u3-c12-f10',
      topicLabel: 'Entrega Progresiva y Caso Cloudflare Fail Small',
      remediationSectionId: 'u3-c12-case',
      sourceSlides: [65, 66, 67, 69, 73],
      variants: [
        {
          variantId: 'u3-c12-f10-v1',
          prompt:
            'Tras su incidente global de 2025, Cloudflare impulsó el programa "Fail Small" en 2026. ¿Qué principio de control de cambios sintetiza esa transformación?',
          options: [
            { id: 'a', text: 'La mejor lección aprendida modifica el sistema acotando el [[term:blast_radius]].' },
            { id: 'b', text: 'La mejor forma de evitar caídas es desplegar al cien por ciento sin fases.' },
            { id: 'c', text: 'Los cambios de configuración deben eximirse de health checks automáticos.' },
            { id: 'd', text: 'Una falla global demuestra que DevOps impide mantener trazabilidad formal.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Exacto. Fail Small transformó el sistema con staged deployments, last-known-good configs, health checks y stop conditions automáticas.',
          feedbackIncorrect:
            'Revisa la diapositiva 73: las lecciones aprendidas solo sirven si modifican las compuertas y el diseño del sistema de cambios.',
        },
        {
          variantId: 'u3-c12-f10-v2',
          prompt:
            'Un equipo usa [[term:feature_flag]] y [[term:canary_release]] al uno por ciento antes de activar una función médica. ¿Qué ventaja directa obtiene sobre un despliegue total?',
          options: [
            { id: 'a', text: 'Separa despliegue técnico de liberación y revierte rápido si caen los SLO.' },
            { id: 'b', text: 'Elimina la necesidad de escribir pruebas automatizadas ni revisar código.' },
            { id: 'c', text: 'Permite dejar cientos de banderas obsoletas sin generar deuda técnica.' },
            { id: 'd', text: 'Sustituye la aprobación de requisitos legales por pruebas manuales únicas.' },
          ],
          correctOptionId: 'a',
          feedbackCorrect:
            'Correcto. Deploy ≠ Release: las feature flags desacoplan la subida del código y el canario verifica SLO reales con blast radius mínimo.',
          feedbackIncorrect:
            'Consulta las diapositivas 65–67: la entrega progresiva convierte la observabilidad en evidencia operativa para avanzar, pausar o revertir.',
        },
      ],
    },
  ],
};

/**
 * Structured Slide Deck Presentations for each Course Lesson
 * Extracted directly from the official PDF syllabus:
 * "IA PARA LA GESTIÓN ADMINISTRATIVA" • Marketing Alterno Perú
 */

export const lessonSlidesData = {
  // 1.1 IA Generativa para la administración
  1: {
    lesson_id: 1,
    module_number: 1,
    title: "1.1 IA Generativa para la Administración: Alcance y Límites",
    slides: [
      {
        slide_number: 1,
        title: "Enfoque y Adaptación al Área Administrativa",
        badge: "Fundamentos",
        subtitle: "Transformando tareas repetitivas en flujos ágiles y seguros",
        content_type: "intro_cards",
        cards: [
          {
            title: "🎯 Perfil Objetivo",
            desc: "Secretarios, asistentes administrativos, recepcionistas, analistas de operaciones y coordinadores de gestión.",
            color: "red"
          },
          {
            title: "⚡ Meta Principal",
            desc: "Dotar de competencias prácticas para automatizar redacción, minutas, reportes, archivos y fórmulas en Excel.",
            color: "slate"
          },
          {
            title: "🛡️ Seguridad Corporativa",
            desc: "Mantener estándares estrictos de protección de información corporativa y cero fuga de datos.",
            color: "slate"
          }
        ],
        footer: "Marketing Alterno Perú • Programa de Adopción de IA 2026"
      },
      {
        slide_number: 2,
        title: "Mapa de Oportunidades Administrativas",
        badge: "Clasificación Operativa",
        subtitle: "¿En qué tareas de oficina aporta el mayor valor la IA?",
        content_type: "comparison_grid",
        columns: [
          {
            title: "1. Tareas Repetitivas (70% IA)",
            items: [
              "Redacción de correos rutinarios y confirmaciones",
              "Extracción de datos de notas desordenadas",
              "Estandarización de formatos y plantillas",
              "Generación de checklists y resúmenes"
            ],
            highlight: "Alto Ahorro de Tiempo"
          },
          {
            title: "2. Tareas Analíticas (50% IA + 50% Humano)",
            items: [
              "Fórmulas de Excel (BUSCARX, SUMAR.SI)",
              "Detección de anomalías en gastos y cajas chicas",
              "Cruce de bases de datos de proveedores",
              "Síntesis de informes de gestión largos"
            ],
            highlight: "Auditoría Obligatoria"
          },
          {
            title: "3. Tareas Estratégicas (100% Humano)",
            items: [
              "Toma de decisiones presupuestales",
              "Aprobación final de pagos y contratos",
              "Relaciones interpersonales y diplomacia",
              "Validación de confidencialidad y ética"
            ],
            highlight: "Criterio No Delegable"
          }
        ],
        footer: "Fase 1: Reconocer qué tareas automatizar y cuáles auditar."
      },
      {
        slide_number: 3,
        title: "¿Qué es la IA y cuáles son sus Límites Reales?",
        badge: "Límites Operacionales",
        subtitle: "La IA como copiloto administrativo vs. mitos comunes",
        content_type: "key_points",
        points: [
          {
            label: "Asistente de Primer Borrador",
            desc: "La IA genera en 10 segundos una propuesta estructurada que tú luego ajustas con criterio institucional."
          },
          {
            label: "Riesgo de Alucinaciones",
            desc: "Si no se le entregan antecedentes claros o restricciones, la IA puede inventar fechas, personas o normativas inexistentes."
          },
          {
            label: "Control Humano Obligatorio",
            desc: "Ningún documento generado por IA debe enviarse a gerencia, clientes o proveedores sin revisión humana previa."
          }
        ],
        footer: "Regla de Oro: La responsabilidad final siempre es del profesional humano."
      }
    ]
  },

  // 1.2 Protocolo de Privacidad y Semáforo Operativo
  2: {
    lesson_id: 2,
    module_number: 1,
    title: "1.2 Protocolo de Privacidad: Semáforo de Privacidad Operativa",
    slides: [
      {
        slide_number: 1,
        title: "Protocolo de Privacidad y Seguridad de Información",
        badge: "Seguridad Corporativa",
        subtitle: "El personal administrativo gestiona datos sensibles de la organización",
        content_type: "intro_cards",
        cards: [
          {
            title: "🟢 Nivel Verde",
            desc: "Información Pública: Comunicados generales, plantillas públicas, cartas modelo. USO LIBRE en IA.",
            color: "green"
          },
          {
            title: "🟡 Nivel Amarillo",
            desc: "Información Interna: Minutas de trabajo, borradores operativos. PERMITIDO PREVIA ANONIMIZACIÓN.",
            color: "yellow"
          },
          {
            title: "🔴 Nivel Rojo",
            desc: "Confidencial / Restringido: Planillas, claves, cuentas bancarias, contratos, DNIs. ESTRICTAMENTE PROHIBIDO.",
            color: "red"
          }
        ],
        footer: "Regla institucional de cumplimiento obligatorio desde el Día 1."
      },
      {
        slide_number: 2,
        title: "Guía Práctica de Anonimización de Documentos",
        badge: "Nivel Amarillo 🟡",
        subtitle: "Cómo sustituir datos sensibles por variables genéricas entre corchetes",
        content_type: "table",
        table_data: {
          headers: ["Dato Real en la Empresa", "Sustitución Obligatoria en el Prompt", "Nivel Permitido"],
          rows: [
            ["Juan Carlos Pérez (Gerente de Ventas)", "[DIRECTOR_COMERCIAL]", "🟡 Permitido anonimizado"],
            ["Factura F001-4920 por S/ 45,800.00", "Factura [NUM_FACTURA] por [$MONTO_X]", "🟡 Permitido anonimizado"],
            ["Banco BCP Cta Cte 191-2384920-0-12", "[CUENTA_BANCARIA_EMPRESA]", "🟡 Permitido anonimizado"],
            ["Planilla de sueldos o claves de acceso", "NUNCA ingresar a herramientas de IA", "🔴 PROHIBIDO ABSOLUTO"]
          ]
        },
        footer: "Aplica siempre variables [ENTRE_CORCHETES] para garantizar cero fugas."
      },
      {
        slide_number: 3,
        title: "Checklist de Verificación de Privacidad",
        badge: "Control de Validación",
        subtitle: "3 preguntas antes de presionar 'Enviar' en cualquier IA",
        content_type: "checklist",
        items: [
          "¿Este texto contiene DNIs, contraseñas o números de tarjetas bancarias? → Si es sí: ELIMINAR DE INMEDIATO.",
          "¿Reemplacé los nombres reales de clientes y montos exactos por variables [VARIABLES]? → Si es sí: SEGURO PARA PROCESAR.",
          "¿El resultado generado requerirá que complete las variables con los datos reales en mi correo final? → Sí, en mi aplicación de correo."
        ],
        footer: "Criterio evaluado en la Rúbrica Oficial (Criterio 1: 100% Excelente)."
      }
    ]
  },

  // 1.3 Metodología de las 4R
  3: {
    lesson_id: 3,
    module_number: 1,
    title: "1.3 Metodología Operativa: La Regla de las 4R",
    slides: [
      {
        slide_number: 1,
        title: "Metodología Operativa: Las 4R de la IA",
        badge: "Marco de Trabajo",
        subtitle: "El estándar de 4 pasos para garantizar productividad y rigor",
        content_type: "steps_grid",
        steps: [
          {
            number: "1",
            name: "RECONOCER",
            action: "Identificar la tarea administrativa repetitiva o compleja.",
            result: "Definición del insumo de entrada y nivel de seguridad (🟢/🟡/🔴)."
          },
          {
            number: "2",
            name: "REDACTAR",
            action: "Construir el prompt estructurado usando el marco profesional.",
            result: "Instrucción clara, concisa y sin ambigüedades enviada a la IA."
          },
          {
            number: "3",
            name: "REVISAR",
            action: "Validar activamente fechas, nombres, ortografía y cálculos.",
            result: "Aprobación humana del borrador antes de su emisión."
          },
          {
            number: "4",
            name: "REPETIR",
            action: "Guardar el prompt exitoso en la Biblioteca de Prompts.",
            result: "Estandarización del proceso para uso futuro por el equipo."
          }
        ],
        footer: "Ciclo continuo de mejora y eficiencia operativa."
      }
    ]
  },

  // 2.1 Fórmula del Prompt Administrativo
  4: {
    lesson_id: 4,
    module_number: 2,
    title: "2.1 Fórmula del Prompt Administrativo Profesional",
    slides: [
      {
        slide_number: 1,
        title: "La Fórmula Infalible de 6 Elementos",
        badge: "Estructura de Prompt",
        subtitle: "Cómo lograr respuestas impecables a la primera sin perder tiempo",
        content_type: "formula_breakdown",
        formula: "[ROL] + [ANTECEDENTES / CONTEXTO] + [TAREA] + [FORMATO] + [TONO] + [RESTRICCIONES]",
        elements: [
          { name: "1. Rol", desc: "Qué identidad y experiencia asume la IA (ej. Asistente Administrativo Senior)." },
          { name: "2. Contexto", desc: "Antecedentes y situación específica que motivan la comunicación." },
          { name: "3. Tarea", desc: "Verbo de acción concreto (Redacta, Resume en tabla, Genera fórmula)." },
          { name: "4. Formato", desc: "Estructura requerida (Asunto + Saludo + 2 Párrafos + Despedida)." },
          { name: "5. Tono", desc: "Diplomático, firme, cordial, formal o asertivo." },
          { name: "6. Restricciones", desc: "Límites estrictos: Máximo 150 palabras, no inventar fechas, usar variables." }
        ],
        footer: "Aplica esta fórmula en el Laboratorio de Prompts del sistema."
      },
      {
        slide_number: 2,
        title: "Ejemplo Real: Prompt Maestro 1",
        badge: "Caso Práctico",
        subtitle: "Redacción de Correo Institucional / Respuesta Compleja",
        content_type: "code_example",
        code: `ROL: Asistente Administrativo Senior.
CONTEXTO: Debo responder a un proveedor sobre un retraso en facturas que afecta la programación de pagos.
TAREA: Redacta un correo profesional, diplomático pero firme.
RESTRICCIONES: Máximo 150 palabras. No inventes fechas exactas; usa variables como [FECHA_PAGO].
FORMATO: Asunto claro + Saludo formal + Cuerpo en 2 párrafos + Petición de acción puntual + Despedida.`,
        footer: "Disponible en la biblioteca interactiva con un solo clic."
      }
    ]
  },

  // 2.2 Redacción Institucional
  5: {
    lesson_id: 5,
    module_number: 2,
    title: "2.2 Redacción de Comunicaciones Oficiales y Manejo de Tonos",
    slides: [
      {
        slide_number: 1,
        title: "Adaptación de Tonos en la Comunicación Oficial",
        badge: "Redacción Ejecutiva",
        subtitle: "Cómo transformar notas rápidas en documentos impecables",
        content_type: "comparison_grid",
        columns: [
          {
            title: "Tono Diplomático y Empático",
            items: [
              "Para atención a clientes o reclamos",
              "Reconoce la situación cordialmente",
              "Mantiene la puerta abierta al diálogo",
              "Cuida la relación comercial a largo plazo"
            ],
            highlight: "Clientes y Proveedores clave"
          },
          {
            title: "Tono Firme y Concluyente",
            items: [
              "Para avisos de cobranza o plazos límite",
              "Establece fechas de corte claras",
              "Explica el impacto de los retrasos",
              "Sin perder la cortesía corporativa"
            ],
            highlight: "Regularizaciones y Pagos"
          },
          {
            title: "Tono Conciso e Informativo",
            items: [
              "Para circulares internas y memorandos",
              "Va directo a las decisiones y fechas",
              "Estructurado con viñetas de acción",
              "Lectura rápida en menos de 1 minuto"
            ],
            highlight: "Comunicaciones Internas"
          }
        ],
        footer: "Especifica siempre el tono en el componente 5 de tu fórmula."
      }
    ]
  },

  // 3.1 Minutas y Matriz de Compromisos
  6: {
    lesson_id: 6,
    module_number: 3,
    title: "3.1 Gestión de Reuniones: Minutas y Matriz de Compromisos",
    slides: [
      {
        slide_number: 1,
        title: "De Apuntes Desordenados a Minutas Ejecutivas",
        badge: "Gestión de Reuniones",
        subtitle: "Estructura formal de acuerdos con matriz de seguimiento",
        content_type: "key_points",
        points: [
          {
            label: "1. Resumen Ejecutivo (3 líneas)",
            desc: "Síntesis clara de los temas centrales tratados en la sesión."
          },
          {
            label: "2. Matriz de Compromisos en Tabla",
            desc: "Columnas obligatorias: [Tarea | Responsable | Fecha Límite | Estado]."
          },
          {
            label: "3. Regla del 'Por Confirmar'",
            desc: "Si en las notas no se mencionó un responsable o fecha exacta, la IA debe colocar estrictamente 'Por Confirmar' para auditar en la siguiente reunión."
          }
        ],
        footer: "Prompt Maestro 2 del curso."
      }
    ]
  },

  // 4.1 Excel y Fórmulas en Lenguaje Natural
  7: {
    lesson_id: 7,
    module_number: 4,
    title: "4.1 Excel, Tablas y Control de Datos Administrativos",
    slides: [
      {
        slide_number: 1,
        title: "Fórmulas de Excel en Lenguaje Natural",
        badge: "Hojas de Cálculo",
        subtitle: "Pérdida del miedo a las fórmulas complejas con asistencia de IA",
        content_type: "table",
        table_data: {
          headers: ["Necesidad Administrativa", "Fórmula Generada", "Validación Humana"],
          rows: [
            ["Cruzar RUC y obtener Razón Social", "=BUSCARX(F2, A:A, B:B, 'No Encontrado')", "Verificar separador coma o punto y coma"],
            ["Sumar gastos por centro de costo y mes", "=SUMAR.SI.CONJUNTO(C:C, A:A, 'Adm', B:B, 'Ago')", "Auditar totales con calculadora rápida"],
            ["Limpiar espacios dobles en nombres", "=ESPACIOS(NOMPROPIO(A2))", "Comprobar tildes y nombres compuestos"]
          ]
        },
        footer: "Fase 3: Control manual obligatorio de toda fórmula generada."
      }
    ]
  },

  // 5.1 Procedimientos Estándar (SOP)
  8: {
    lesson_id: 8,
    module_number: 5,
    title: "5.1 Procedimientos Estándar (SOP) y Checklists",
    slides: [
      {
        slide_number: 1,
        title: "Formalización de Procesos Informales de Oficina",
        badge: "Procesos y Calidad",
        subtitle: "Cómo transformar rutinas orales en SOPs claros con checklists",
        content_type: "key_points",
        points: [
          {
            label: "1. Código y Objetivo del Proceso",
            desc: "Define claramente qué se busca lograr y a qué áreas aplica (ej. Solicitud de Caja Chica)."
          },
          {
            label: "2. Flujo Secuencial de 5 Pasos",
            desc: "Paso a paso accionable sin ambigüedades para que cualquier colaborador nuevo lo ejecute."
          },
          {
            label: "3. Checklist de Cierre y Control",
            desc: "Casillas de verificación [ ] para comprobar comprobantes válidos, autorizaciones y plazos máximos."
          }
        ],
        footer: "Práctica P05 del cuaderno de trabajo."
      }
    ]
  },

  // 6.1 Automatización y Reto Final
  9: {
    lesson_id: 9,
    module_number: 6,
    title: "6.1 Automatización de Rutinas y Reto Aplicado en el Puesto",
    slides: [
      {
        slide_number: 1,
        title: "Ficha de Evaluación del Reto Final en el Puesto",
        badge: "Proyecto Final",
        subtitle: "Medición objetiva de minutos ahorrados semanalmente",
        content_type: "steps_grid",
        steps: [
          {
            number: "1",
            name: "Puesto y Tarea Real",
            action: "Seleccionar una tarea recurrente de tu oficina.",
            result: "Ej. Elaboración de minutas o conciliación de facturas."
          },
          {
            number: "2",
            name: "Tiempo ANTES (Manual)",
            action: "Medir los minutos invertidos por semana sin IA.",
            result: "Ej. 180 minutos / semana."
          },
          {
            number: "3",
            name: "Tiempo DESPUÉS (+ Revisión)",
            action: "Medir los minutos con IA estructurada + control humano.",
            result: "Ej. 40 minutos / semana."
          },
          {
            number: "4",
            name: "Ahorro Neto Medido",
            action: "Calcular el % de reducción y horas liberadas.",
            result: "Ej. 77.8% de ahorro (2.33 hrs/sem recuperadas)."
          }
        ],
        footer: "Evaluado con la Rúbrica Oficial de 4 Criterios para la emisión de Certificado."
      }
    ]
  }
};

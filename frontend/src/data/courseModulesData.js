/**
 * Comprehensive Course Modules & Slides Data with High-Impact Reference Images
 * "IA PARA LA GESTIÓN ADMINISTRATIVA" • Marketing Alterno Perú (2026)
 */

export const courseModulesData = [
  {
    id: 1,
    module_number: 1,
    code: 'mod1',
    title: 'Fundamentos de IA y Gestión de Tareas de Oficina',
    short_title: '1. Fundamentos de IA',
    badge: 'Módulo 1',
    badge_color: 'red',
    hours: '3 Horas (70% Práctico)',
    focus: 'Mentalidad, herramientas de oficina y seguridad desde el primer día',
    summary: 'Aprende qué es la IA generativa para oficinas, clasifica tareas repetitivas vs analíticas y domina el Semáforo de Privacidad y la Regla de las 4R.',
    slides: [
      {
        title: "Bienvenido al Futuro de la Gestión Administrativa",
        subtitle: "Aumenta tu capacidad operativa y delega el trabajo rutinario a la IA",
        image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&auto=format&fit=crop&q=80",
        image_caption: "Entorno corporativo asistido por IA",
        content: `
          <p>La promesa de este curso no es que una máquina haga tu trabajo por ti, sino que <strong>tú dejes de hacer el trabajo de una máquina</strong>.</p>
          <div style="display:flex; flex-direction:column; gap:8px; margin-top:12px;">
            <div style="background:#f8fafc; padding:10px 14px; border-radius:8px; border-left:4px solid #dc2626; font-size:0.9rem;">
              <strong style="color:#0f172a;">⚡ Ahorro de Tiempo Real:</strong> Recupera entre 5 y 10 horas semanales en redacción, tablas y minutas.
            </div>
            <div style="background:#f8fafc; padding:10px 14px; border-radius:8px; border-left:4px solid #16a34a; font-size:0.9rem;">
              <strong style="color:#0f172a;">🛡️ Seguridad Corporativa:</strong> Cumple con el protocolo de protección de datos desde el primer día.
            </div>
            <div style="background:#f8fafc; padding:10px 14px; border-radius:8px; border-left:4px solid #0284c7; font-size:0.9rem;">
              <strong style="color:#0f172a;">📈 Calidad Impecable:</strong> Genera borradores ejecutivos precisos en menos de 1 minuto.
            </div>
          </div>
        `
      },
      {
        title: "¿Qué es la IA Generativa en la Oficina?",
        subtitle: "Tu copiloto de primer borrador para acelerar flujos administrativos",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
        image_caption: "Procesamiento de lenguaje natural para documentos",
        content: `
          <p>Imagina a la IA como un <strong>asistente ultraveloz de primer borrador</strong>:</p>
          <ul style="padding-left:1.2rem; display:flex; flex-direction:column; gap:6px; margin:10px 0; font-size:0.92rem;">
            <li>📚 <strong>Ha procesado millones de textos:</strong> Redacta cartas, correos y reportes en segundos.</li>
            <li>⚡ <strong>No se cansa:</strong> Limpia listas de 1,000 registros en Excel al instante.</li>
            <li>❌ <strong>NO conoce tu empresa:</strong> No sabe los acuerdos verbales ni eventos internos.</li>
            <li>❌ <strong>Puede alucinar:</strong> Si no se le dan restricciones, inventa datos.</li>
          </ul>
          <div style="background:#fee2e2; border:1px solid #fecaca; border-radius:8px; padding:10px 14px; color:#991b1b; font-weight:600; font-size:0.85rem;">
            ⚠️ Regla de Oro: Todo resultado de IA debe ser auditado por criterio humano antes de emitirse.
          </div>
        `
      },
      {
        title: "Protocolo: Semáforo de Privacidad Operativa",
        subtitle: "Clasificación obligatoria antes de ingresar cualquier insumo a una IA",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80",
        image_caption: "Cero fuga de información corporativa",
        content: `
          <div style="display:flex; flex-direction:column; gap:10px;">
            <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:8px; padding:10px 14px;">
              <strong style="color:#166534; font-size:0.95rem;">🟢 Nivel Verde (Pública):</strong>
              <p style="font-size:0.82rem; color:#14532d; margin:2px 0 0 0;">Comunicados generales, cartas modelo estándar. <strong>Uso Libre en IA.</strong></p>
            </div>
            <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:8px; padding:10px 14px;">
              <strong style="color:#92400e; font-size:0.95rem;">🟡 Nivel Amarillo (Interna):</strong>
              <p style="font-size:0.82rem; color:#78350f; margin:2px 0 0 0;">Minutas, borradores de procesos. <strong>Permitido previa anonimización con [VARIABLES].</strong></p>
            </div>
            <div style="background:#fef2f2; border:1px solid #fecaca; border-radius:8px; padding:10px 14px;">
              <strong style="color:#991b1b; font-size:0.95rem;">🔴 Nivel Rojo (Confidencial):</strong>
              <p style="font-size:0.82rem; color:#7f1d1d; margin:2px 0 0 0;">Planillas, sueldos, contraseñas, cuentas bancarias, DNIs. <strong>ESTRICTAMENTE PROHIBIDO.</strong></p>
            </div>
          </div>
        `
      },
      {
        title: "Metodología Operativa: La Regla de las 4R",
        subtitle: "El estándar de 4 pasos para garantizar productividad y rigor diario",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=80",
        image_caption: "Flujo de trabajo administrativo estandarizado",
        content: `
          <ol style="padding-left:1.2rem; display:flex; flex-direction:column; gap:8px; font-size:0.9rem;">
            <li><strong>1. RECONOCER:</strong> Identificar la tarea administrativa repetitiva y verificar su semáforo (🟢/🟡/🔴).</li>
            <li><strong>2. REDACTAR:</strong> Armar el prompt estructurado usando la fórmula de 6 componentes.</li>
            <li><strong>3. REVISAR:</strong> Control humano obligatorio de fechas, nombres, ortografía y números.</li>
            <li><strong>4. REPETIR:</strong> Guardar el prompt exitoso en tu biblioteca de trabajo para reutilizarlo por el equipo.</li>
          </ol>
        `
      },
      {
        title: "El Error #1 de Principiantes: Prompts Vagos",
        subtitle: "Cómo transformar instrucciones pobres en prompts maestros profesionales",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80",
        image_caption: "Estructuración precisa de instrucciones",
        content: `
          <p style="font-size:0.9rem; margin-bottom:8px;">Tratar a la IA como a un buscador de internet:</p>
          <div style="background:#0f172a; color:#f87171; padding:10px 14px; border-radius:8px; font-family:monospace; font-size:0.85rem; margin-bottom:10px;">
            ❌ MALO: "Escribe un correo sobre el retraso del proveedor"
          </div>
          <div style="background:#0f172a; color:#4ade80; padding:10px 14px; border-radius:8px; font-family:monospace; font-size:0.85rem;">
            ✅ PROFESIONAL: "Actúa como Asistente Administrativo Senior. Contexto: Debo responder al proveedor por retraso en facturas. Tarea: Redacta un correo formal diplomático pero firme pidiendo fecha límite de envío. Restricciones: Máximo 120 palabras, usa [FECHA_PAGO]."
          </div>
        `
      }
    ],
    exercise: {
      title: '✍️ Práctica P01: De la Basura al Oro (Anonimización y Estructuración)',
      description: 'Reescribe este prompt informal usando la fórmula de 6 elementos y reemplaza cualquier dato sensible por variables entre corchetes:',
      bad_prompt: 'Redacta un aviso para Juan Perez de SAC sobre su deuda de 12500 soles que vence mañana.',
      hint: 'Aplica el Semáforo Amarillo: Reemplaza a Juan Pérez por [NOMBRE_CLIENTE] y 12500 por [$MONTO_DEUDA].'
    },
    materials: [
      { icon: '📄', title: 'Guía de Prompts de Oficina', desc: 'Plantillas listas para copiar y pegar' },
      { icon: '🛡️', title: 'Semáforo de Privacidad PDF', desc: 'Infografía oficial para imprimir' },
      { icon: '📋', title: 'Fórmula del Prompt Administrativo', desc: 'Estructura de 6 componentes' }
    ]
  },

  {
    id: 2,
    module_number: 2,
    code: 'mod2',
    title: 'Prompting Profesional para Redacción y Documentación',
    short_title: '2. Redacción & Documentación',
    badge: 'Módulo 2',
    badge_color: 'red',
    hours: '3 Horas (70% Práctico)',
    focus: 'Comunicación corporativa e institucional impecable',
    summary: 'Domina la redacción de correos institucionales, memorandos, circulares oficiales y manejo de tonos diplomáticos y asertivos.',
    slides: [
      {
        title: "Fórmula del Prompt Administrativo Profesional",
        subtitle: "Estructura de 6 componentes para obtener respuestas exactas a la primera",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80",
        image_caption: "Redacción ejecutiva con formato estandarizado",
        content: `
          <div style="background:#fef2f2; border:1px solid #fca5a5; padding:10px; border-radius:8px; color:#991b1b; font-family:monospace; font-size:0.85rem; text-align:center; margin-bottom:10px;">
            [ROL] + [CONTEXTO] + [TAREA] + [FORMATO] + [TONO] + [RESTRICCIONES]
          </div>
          <ul style="padding-left:1.2rem; font-size:0.88rem; display:flex; flex-direction:column; gap:4px;">
            <li><strong>Rol:</strong> Identidad que asume la IA (ej. Asistente Administrativo Senior).</li>
            <li><strong>Contexto:</strong> Antecedentes y situación específica.</li>
            <li><strong>Tarea:</strong> Verbo de acción concreto (Redacta, Sintetiza, Adapta).</li>
            <li><strong>Formato:</strong> Asunto + Saludo + 2 Párrafos + Petición de acción + Despedida.</li>
            <li><strong>Tono:</strong> Diplomático, Firme, Cordial, Conciso o Asertivo.</li>
            <li><strong>Restricciones:</strong> Máximo 150 palabras, no inventar fechas, usar variables [ ].</li>
          </ul>
        `
      },
      {
        title: "Adaptación de Tonos en la Comunicación Oficial",
        subtitle: "Cómo transformar notas rápidas en piezas ejecutivas diplomáticas o firmes",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80",
        image_caption: "Comunicación asertiva con clientes y proveedores",
        content: `
          <div style="display:flex; flex-direction:column; gap:8px;">
            <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:8px 12px; border-radius:8px;">
              <strong style="color:#0f172a; font-size:0.88rem;">Diplomático y Empático</strong>
              <p style="font-size:0.78rem; color:#475569; margin:2px 0 0 0;">Para atención a reclamos de clientes o proveedores estratégicos.</p>
            </div>
            <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:8px 12px; border-radius:8px;">
              <strong style="color:#0f172a; font-size:0.88rem;">Firme y Concluyente</strong>
              <p style="font-size:0.78rem; color:#475569; margin:2px 0 0 0;">Para regularización de facturas, cobranza preventiva y plazos límite.</p>
            </div>
            <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:8px 12px; border-radius:8px;">
              <strong style="color:#0f172a; font-size:0.88rem;">Conciso e Informativo</strong>
              <p style="font-size:0.78rem; color:#475569; margin:2px 0 0 0;">Para circulares internas, avisos de mantenimiento y memorandos.</p>
            </div>
          </div>
        `
      },
      {
        title: "Prompt Maestro 1: Correo de Regularización",
        subtitle: "Plantilla corporativa lista para copiar, adaptar y enviar",
        image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&auto=format&fit=crop&q=80",
        image_caption: "Plantilla oficial de correspondencia corporativa",
        content: `
          <div style="background:#0f172a; color:#38bdf8; padding:12px; border-radius:8px; font-family:monospace; font-size:0.82rem; line-height:1.4;">
            Actúa como Asistente Administrativo Senior.<br>
            Contexto: Debo notificar a un proveedor sobre la falta de envío de la factura del mes pasado.<br>
            Tarea: Redacta un correo profesional, diplomático pero firme.<br>
            Restricciones: Máximo 140 palabras. Usa variables como [FECHA_PAGO] y [NOMBRE_PROVEEDOR].<br>
            Formato: Asunto claro + Saludo institucional + 2 párrafos + Petición de acción + Despedida formal.
          </div>
        `
      }
    ],
    exercise: {
      title: '✍️ Práctica P02: Transformación de Tono Diplomático',
      description: 'Convierte esta nota desordenada en un correo institucional impecable con tono diplomático pero concluyente:',
      bad_prompt: 'Oye avísale a la empresa de limpieza que no limpiaron el piso 3 ayer y que si no vienen hoy no les firmamos la conformidad.',
      hint: 'Utiliza variables como [NOMBRE_PROVEEDOR_LIMPIEZA] y redacta con saludo cordial y solicitud con hora límite.'
    },
    materials: [
      { icon: '✉️', title: 'Biblioteca de 25 Correos Tipo', desc: 'Plantillas para reclamos, compras y pagos' },
      { icon: '📑', title: 'Manual de Redacción Ejecutiva', desc: 'Guía de estilo y formalismos' }
    ]
  },

  {
    id: 3,
    module_number: 3,
    code: 'mod3',
    title: 'Gestión de Reuniones, Agendas y Minutas Ejecutivas',
    short_title: '3. Minutas & Reuniones',
    badge: 'Módulo 3',
    badge_color: 'red',
    hours: '3 Horas (70% Práctico)',
    focus: 'Optimización del tiempo y soporte a la gerencia',
    summary: 'Convierte apuntes desordenados en minutas ejecutivas estructuradas con matriz de compromisos y responsables claros.',
    slides: [
      {
        title: "De Apuntes Desordenados a Minutas Ejecutivas",
        subtitle: "Estructura formal de acuerdos gerenciales y matriz de seguimiento",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=80",
        image_caption: "Minutas automáticas a partir de notas sueltas",
        content: `
          <p>Las reuniones gerenciales suelen generar notas dispersas. La IA te permite extraer de inmediato:</p>
          <ol style="padding-left:1.2rem; margin:10px 0; display:flex; flex-direction:column; gap:6px; font-size:0.9rem;">
            <li><strong>Resumen Ejecutivo:</strong> 3 líneas claras con los temas centrales.</li>
            <li><strong>Acuerdos Clave:</strong> Decisiones tomadas durante la sesión.</li>
            <li><strong>Matriz de Seguimiento:</strong> Tabla estructurada con [Tarea | Responsable | Fecha Límite | Estado].</li>
          </ol>
        `
      },
      {
        title: "La Regla de Oro del 'Por Confirmar'",
        subtitle: "Evita inventar compromisos o asumir responsables no designados",
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&auto=format&fit=crop&q=80",
        image_caption: "Auditoría de tareas y acuerdos",
        content: `
          <div style="background:#fffbeb; border:1px solid #fde68a; padding:14px; border-radius:8px; color:#92400e; font-size:0.9rem; margin-top:8px;">
            ⚠️ Si en los apuntes no se mencionó un responsable o fecha límite explícita, la IA debe indicar estrictamente <strong>'Por Confirmar'</strong> para que sea auditado en la siguiente reunión.
          </div>
          <p style="font-size:0.85rem; color:#475569; margin-top:12px;">
            Esto evita alucinaciones operativas y asegura que ningún compromiso quede sin asignar durante las sesiones de Directorio.
          </p>
        `
      },
      {
        title: "Prompt Maestro 2: Generador de Minutas",
        subtitle: "Conversión de notas de voz o texto en tablas ejecutivas con estados",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&auto=format&fit=crop&q=80",
        image_caption: "Matriz de seguimiento de compromisos",
        content: `
          <div style="background:#0f172a; color:#38bdf8; padding:12px; border-radius:8px; font-family:monospace; font-size:0.82rem; line-height:1.4;">
            Actúa como Coordinador de Operaciones y Seguimiento.<br>
            Contexto: A continuación te proporciono las notas de la reunión:<br>
            """[PEGAR APUNTES AQUÍ]"""<br>
            Tarea: 1) Resumen de 3 líneas. 2) Matriz de compromisos en tabla con columnas: [Tarea | Responsable | Fecha Límite | Estado].<br>
            Restricciones: Si falta responsable o fecha, coloca "Por Confirmar".
          </div>
        `
      }
    ],
    exercise: {
      title: '✍️ Práctica P03: Minuta a partir de Notas Sueltas',
      description: 'Pega notas rápidas de una reunión simulada y obtén la Minuta Ejecutiva con la Matriz de Compromisos:',
      bad_prompt: 'Reunión lunes: Carlos revisará uniformes el viernes. Falta ver quién aprueba presupuesto útiles. Ana enviará cotizaciones el martes.',
      hint: 'Verifica que la tarea de útiles de oficina quede asignada con responsable: "Por Confirmar".'
    },
    materials: [
      { icon: '📋', title: 'Plantilla de Minuta Ejecutiva', desc: 'Formato Word y Markdown' },
      { icon: '📊', title: 'Matriz de Seguimiento de Acuerdos', desc: 'Hoja de control con estados' }
    ]
  },

  {
    id: 4,
    module_number: 4,
    code: 'mod4',
    title: 'Excel, Tablas y Control de Datos Administrativos',
    short_title: '4. Excel & Datos',
    badge: 'Módulo 4',
    badge_color: 'red',
    hours: '4 Horas (70% Práctico)',
    focus: 'Pérdida del miedo a las fórmulas y limpieza de datos',
    summary: 'Genera fórmulas avanzadas (BUSCARX, SUMAR.SI.CONJUNTO), limpia bases de datos y audita cajas chicas con IA.',
    slides: [
      {
        title: "Excel + IA: Fórmulas en Lenguaje Natural",
        subtitle: "Crea fórmulas complejas describiendo tus necesidades en español cotidiano",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80",
        image_caption: "Análisis y control de datos en hojas de cálculo",
        content: `
          <ul style="padding-left:1.2rem; display:flex; flex-direction:column; gap:8px; font-size:0.9rem;">
            <li>🔍 <strong>BUSCARX:</strong> Cruces automáticos de RUCs, códigos de productos o nombres de proveedores.</li>
            <li>➕ <strong>SUMAR.SI.CONJUNTO:</strong> Sumas condicionadas por mes, área y centro de costos.</li>
            <li>🧹 <strong>ESPACIOS y NOMPROPIO:</strong> Limpieza de textos mal importados de sistemas ERP.</li>
          </ul>
        `
      },
      {
        title: "Ejemplo Real: Cruce con BUSCARX",
        subtitle: "Obtención automática de Razón Social a partir del número de RUC",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80",
        image_caption: "Cruce de datos y eliminación de duplicados",
        content: `
          <div style="background:#f8fafc; border:1px solid #cbd5e1; padding:8px 12px; border-radius:8px; font-size:0.82rem; margin-bottom:8px;">
            <em>"Tengo el RUC en columna A y Razón Social en B. Necesito la fórmula para buscar en F2 y si no existe diga 'Proveedor No Encontrado'."</em>
          </div>
          <div style="background:#0f172a; color:#4ade80; padding:12px; border-radius:8px; font-family:monospace; font-size:0.88rem;">
            =BUSCARX(F2, A:A, B:B, "Proveedor No Encontrado")
          </div>
        `
      },
      {
        title: "Control Manual Obligatorio de Fórmulas",
        subtitle: "Protocolo de validación y prevención de errores de cálculo",
        image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&auto=format&fit=crop&q=80",
        image_caption: "Auditoría humana y control numérico",
        content: `
          <div style="background:#fef2f2; border:1px solid #fecaca; padding:12px; border-radius:8px; color:#991b1b; font-size:0.88rem;">
            ⚠️ Probar siempre la fórmula en una celda de prueba con datos conocidos y verificar si tu versión de Excel usa separador coma (,) o punto y coma (;).
          </div>
        `
      }
    ],
    exercise: {
      title: '✍️ Práctica P04: Cruce de Proveedores en Excel',
      description: 'Genera la fórmula exacta para buscar un código de proveedor en una tabla y devolver el contacto telefónico:',
      bad_prompt: 'Dame una formula de excel para buscar códigos en la tabla de compras.',
      hint: 'Indica la celda buscada, columna de búsqueda, columna de retorno y mensaje de error #N/A.'
    },
    materials: [
      { icon: '📊', title: 'Base de Proveedores CSV de Prueba', desc: 'Dataset para practicar limpieza' },
      { icon: '🧮', title: 'Guía de 20 Fórmulas Administrativas', desc: 'BUSCARX, SI, FECHA, TEXTO' }
    ]
  },

  {
    id: 5,
    module_number: 5,
    code: 'mod5',
    title: 'Procedimientos Estándar (SOP) y Presentaciones Repetitivas',
    short_title: '5. SOPs & Procesos',
    badge: 'Módulo 5',
    badge_color: 'red',
    hours: '3 Horas (70% Práctico)',
    focus: 'Formalización de procesos e impacto visual',
    summary: 'Documenta procesos informales en SOPs con checklists y diseña esquemas de diapositivas ejecutivas de 7 slides.',
    slides: [
      {
        title: "Formalización de Procesos Informales de Oficina",
        subtitle: "Cómo transformar rutinas orales en Procedimientos Estándar de Trabajo (SOP)",
        image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=800&auto=format&fit=crop&q=80",
        image_caption: "Manuales de procedimientos y estandarización ISO",
        content: `
          <div style="display:flex; flex-direction:column; gap:8px;">
            <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:8px 12px; border-radius:8px;">
              <strong style="color:#0f172a; font-size:0.88rem;">1. Objetivo & Alcance</strong>
              <p style="font-size:0.78rem; color:#475569; margin:2px 0 0 0;">Qué se busca estandarizar y a qué áreas aplica.</p>
            </div>
            <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:8px 12px; border-radius:8px;">
              <strong style="color:#0f172a; font-size:0.88rem;">2. Flujo Secuencial de 5 Pasos</strong>
              <p style="font-size:0.78rem; color:#475569; margin:2px 0 0 0;">Acciones numeradas y claras para cualquier colaborador nuevo.</p>
            </div>
            <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:8px 12px; border-radius:8px;">
              <strong style="color:#0f172a; font-size:0.88rem;">3. Checklist de Control</strong>
              <p style="font-size:0.78rem; color:#475569; margin:2px 0 0 0;">Casillas de verificación [ ] antes del cierre del proceso.</p>
            </div>
          </div>
        `
      },
      {
        title: "Ejemplo: SOP de Rendición de Caja Chica",
        subtitle: "Estructura formal con checklist de comprobantes y visto bueno",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80",
        image_caption: "Control de comprobantes y auditoría de gastos menores",
        content: `
          <div style="background:#0f172a; color:#e2e8f0; padding:12px; border-radius:8px; font-family:monospace; font-size:0.82rem; line-height:1.4;">
            <strong>SOP-ADM-002: Solicitud y Rendición de Caja Chica</strong><br>
            1. Solicitud con justificación previa (límite S/ 200).<br>
            2. Desembolso por Tesorería.<br>
            3. Rendición con comprobante en máx. 48 hrs.<br>
            <strong>Checklist:</strong><br>
            [ ] RUC y Razón Social correctos.<br>
            [ ] Visto bueno de jefatura inmediata.
          </div>
        `
      }
    ],
    exercise: {
      title: '✍️ Práctica P05: Redacción de SOP Administrativo',
      description: 'Describe un proceso informal de tu puesto (ej. Pedido de Útiles, Solicitud de Vacaciones) y genera su SOP formal con Checklist:',
      bad_prompt: 'Hazme un procedimiento para pedir útiles en la oficina.',
      hint: 'Incluye responsables, plazos máximos y los 3 puntos clave del checklist de control.'
    },
    materials: [
      { icon: '📋', title: 'Plantilla Oficial de SOP en Word', desc: 'Estructura ISO / Calidad' },
      { icon: '🎨', title: 'Estructura de 7 Slides Ejecutivas', desc: 'Guion para reuniones de área' }
    ]
  },

  {
    id: 6,
    module_number: 6,
    code: 'mod6',
    title: 'Automatización de Rutinas y Reto Aplicado en el Puesto',
    short_title: '6. Reto Final & ROI',
    badge: 'Módulo 6',
    badge_color: 'red',
    hours: '4 Horas (70% Práctico)',
    focus: 'Proyecto final medible y ahorro de tiempo real',
    summary: 'Proyecto final aplicado a tu puesto real: medición cuantitativa de ahorro semanal (Antes vs Después) para la certificación oficial.',
    slides: [
      {
        title: "Ficha de Evaluación del Reto Final en el Puesto",
        subtitle: "Demostración cuantitativa de minutos ahorrados semanalmente",
        image: "https://images.unsplash.com/photo-1508385082359-f38ae991e8f2?w=800&auto=format&fit=crop&q=80",
        image_caption: "Medición cuantitativa del tiempo en el puesto",
        content: `
          <ol style="padding-left:1.2rem; display:flex; flex-direction:column; gap:6px; font-size:0.88rem;">
            <li><strong>Tarea Real:</strong> Tarea recurrente de tu oficina (minutas, reportes, facturación).</li>
            <li><strong>Tiempo ANTES (Manual):</strong> Minutos invertidos semanalmente sin IA (ej. 180 min).</li>
            <li><strong>Tiempo DESPUÉS (+ Revisión):</strong> Minutos con IA y control humano (ej. 40 min).</li>
            <li><strong>Ahorro Neto Medido:</strong> Cálculo del % de reducción (ej. 77.8% de ahorro = 2.33 hrs/sem).</li>
          </ol>
        `
      },
      {
        title: "Rúbrica Oficial de Calificación (4 Criterios)",
        subtitle: "Matriz vigesimal aplicada por el tutor para la emisión de tu certificado",
        image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=80",
        image_caption: "Certificación oficial con código QR verificado",
        content: `
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
            <div style="background:#f0fdf4; border:1px solid #bbf7d0; padding:8px; border-radius:6px;">
              <strong style="color:#166534; font-size:0.85rem;">1. Seguridad (100%)</strong>
              <p style="font-size:0.75rem; color:#14532d; margin:0;">Semáforo de Privacidad.</p>
            </div>
            <div style="background:#eff6ff; border:1px solid #bfdbfe; padding:8px; border-radius:6px;">
              <strong style="color:#1d4ed8; font-size:0.85rem;">2. Estructura (100%)</strong>
              <p style="font-size:0.75rem; color:#1e40af; margin:0;">Fórmula de 6 partes.</p>
            </div>
            <div style="background:#fffbeb; border:1px solid #fde68a; padding:8px; border-radius:6px;">
              <strong style="color:#92400e; font-size:0.85rem;">3. Control Humano</strong>
              <p style="font-size:0.75rem; color:#78350f; margin:0;">Auditoría de hechos.</p>
            </div>
            <div style="background:#fef2f2; border:1px solid #fecaca; padding:8px; border-radius:6px;">
              <strong style="color:#991b1b; font-size:0.85rem;">4. Impacto ROI</strong>
              <p style="font-size:0.75rem; color:#7f1d1d; margin:0;">Medición antes vs después.</p>
            </div>
          </div>
        `
      }
    ],
    exercise: {
      title: '🎯 Ficha de Evaluación del Reto Final en el Puesto',
      description: 'Completa la ficha con los minutos reales de tu puesto de trabajo para calcular el % de ahorro y obtener tu Certificado Oficial:',
      bad_prompt: 'Puesto: Secretaria Ejecutiva | Tarea: Minutas | Antes: 180 min | Después: 40 min | Ahorro: 77.8%',
      hint: 'Llena todos los campos para que tu tutor emita la nota en la escala vigesimal.'
    },
    materials: [
      { icon: '🎓', title: 'Formato de Ficha del Reto Final', desc: 'Documento oficial de entrega' },
      { icon: '📜', title: 'Rúbrica de 4 Criterios PDF', desc: 'Criterios de evaluación vigesimal' }
    ]
  }
];

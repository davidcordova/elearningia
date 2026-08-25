<?php
/**
 * Universal Database Seeder (MariaDB / MySQL / SQLite)
 */

class Seeder {
    public static function run(PDO $pdo): void {
        // 1. Users (8 Diverse Demo Profiles)
        $users = [
            [1, 'Ana Lucía Morales', 'ana.morales@empresa.pe', password_hash('secret123', PASSWORD_BCRYPT), 'student', 'Secretaria Ejecutiva de Gerencia', 'Gerencia General', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'],
            [2, 'Jorge Luis Ramos', 'jorge.ramos@empresa.pe', password_hash('secret123', PASSWORD_BCRYPT), 'student', 'Analista de Operaciones y Logística', 'Operaciones', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'],
            [3, 'Carla Vanessa Mendoza', 'carla.mendoza@empresa.pe', password_hash('secret123', PASSWORD_BCRYPT), 'student', 'Coordinadora de Administración y Compras', 'Administración', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80'],
            [4, 'Valeria Castro Pineda', 'valeria.castro@empresa.pe', password_hash('secret123', PASSWORD_BCRYPT), 'student', 'Recepcionista y Mesa de Partes', 'Atención y Recepción', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'],
            [5, 'Diego Alonso Torres', 'diego.torres@empresa.pe', password_hash('secret123', PASSWORD_BCRYPT), 'student', 'Asistente de Gestión Humana y RRHH', 'Recursos Humanos', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'],
            [6, 'Mariana Solís Quispe', 'mariana.solis@empresa.pe', password_hash('secret123', PASSWORD_BCRYPT), 'student', 'Asistente Contable y Facturación', 'Contabilidad y Finanzas', 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80'],
            [7, 'Lic. Carlos Eduardo Vega', 'carlos.tutor@mktalterno.pe', password_hash('secret123', PASSWORD_BCRYPT), 'tutor', 'Especialista en IA y Productividad Corporativa', 'Área Académica', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80'],
            [8, 'Ing. Roberto Chang', 'admin@mktalterno.pe', password_hash('secret123', PASSWORD_BCRYPT), 'admin', 'Director Académico y Tecnología', 'Dirección General', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'],
        ];
        $stmt = $pdo->prepare("INSERT INTO users (id, name, email, password_hash, role, job_title, department, avatar) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
        foreach ($users as $u) {
            try { $stmt->execute($u); } catch (Exception $e) {}
        }

        // 2. Course
        $courses = [
            [1, 'ia-gestion-administrativa-2026', 'IA PARA LA GESTIÓN ADMINISTRATIVA', 'Programa Práctico de Adopción y Eficiencia Operativa', 'Marketing Alterno Perú', 'Edición 2026', 20, 70, 30, 
            'Secretarios, asistentes administrativos, analistas de operaciones, recepcionistas, coordinadores de gestión y personal de soporte organizativo.', 
            'Dotar al equipo administrativo de competencias prácticas para automatizar la redacción de correos, gestión de reuniones, elaboración de reportes, organización de archivos, formulación en Excel y control de documentación, manteniendo estándares estrictos de seguridad e información corporativa.', 
            'active']
        ];
        $stmt = $pdo->prepare("INSERT INTO courses (id, slug, title, subtitle, institution, edition, duration_hours, practical_pct, theoretical_pct, target_profile, main_objective, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        foreach ($courses as $c) {
            try { $stmt->execute($c); } catch (Exception $e) {}
        }

        // 3. Modules
        $modules = [
            [1, 1, 1, 'MÓDULO 1: Fundamentos de IA y Gestión de Tareas de Oficina', 3, 'Mentalidad, herramientas de oficina y seguridad desde el primer día', 'Descubrimiento de la IA Generativa adaptada a oficinas, clasificación de tareas (repetitivas, analíticas, creativas), selección de herramientas (ChatGPT, Copilot, Gemini) y protocolo de seguridad y anonimización de documentos.', 1],
            [2, 1, 2, 'MÓDULO 2: Prompting Profesional para Redacción y Documentación', 3, 'Comunicación corporativa e institucional impecable', 'Estructura de la Fórmula del Prompt Administrativo (Rol + Antecedentes + Tarea + Formato + Tono + Audiencia), redacción de correos oficiales, memorandos, cartas formales y creación de asistentes/plantillas reutilizables.', 2],
            [3, 1, 3, 'MÓDULO 3: Gestión de Reuniones, Agendas y Documentos', 3, 'Optimización del tiempo y soporte a la gerencia', 'Generación de minutas automáticas y estructuradas a partir de notas sueltas, matriz de compromisos y responsables, resúmenes ejecutivos de informes de 500+ palabras y organización priorizada de agendas.', 3],
            [4, 1, 4, 'MÓDULO 4: Excel, Tablas y Control de Datos Administrativos', 4, 'Pérdida del miedo a las fórmulas y limpieza de datos', 'Creación de fórmulas complejas en lenguaje natural (BUSCARX, SUMAR.SI.CONJUNTO, SI condicionales), limpieza y estandarización de bases de datos de proveedores/clientes y auditoría de cajas chicas y gastos.', 4],
            [5, 1, 5, 'MÓDULO 5: Procedimientos Estándar (SOP) y Presentaciones Repetitivas', 3, 'Formalización de procesos e impacto visual', 'Documentación de procesos informales de trabajo en Procedimientos Estándar de Trabajo (SOP) con checklists, esquematización de diapositivas ejecutivas de 7 slides y guiones de exposición de 3 minutos.', 5],
            [6, 1, 6, 'MÓDULO 6: Automatización de Rutinas y Reto Aplicado en el Puesto', 4, 'Proyecto final medible y ahorro de tiempo real', 'Mapeo del flujo integral (Insumo -> IA -> Control Humano -> Entregable), medición rigurosa de tiempos Antes vs Después de la IA y ejecución de la Ficha del Reto Final en el puesto de trabajo.', 6],
        ];
        $stmt = $pdo->prepare("INSERT INTO modules (id, course_id, module_number, title, duration_hours, focus, summary, order_index) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
        foreach ($modules as $m) {
            try { $stmt->execute($m); } catch (Exception $e) {}
        }

        // 4. Lessons
        $lessons = [
            [1, 1, 1, '1.1 IA Generativa para la Administración: Alcance y Límites', 45, 'Conceptos clave de modelos generativos aplicados a flujos administrativos.', 
"## ¿Qué es la IA Generativa en la Oficina?

La Inteligencia Artificial Generativa no reemplaza el criterio del personal administrativo; actúa como un **asistente ultraveloz de primer borrador**.

### ¿Qué PUEDE hacer eficazmente?
- Redactar borradores iniciales de comunicaciones formales en segundos.
- Extraer fechas, acuerdos y responsables de textos extensos o notas de voz transcritas.
- Generar fórmulas avanzadas de Excel a partir de descripciones en lenguaje cotidiano.
- Reestructurar datos tabulares mal formateados.

### Límites Operacionales y Riesgos
1. **Alucinaciones**: La IA puede inventar datos si no se le restringe explícitamente.
2. **Desactualización**: No conoce eventos internos ni acuerdos verbales de tu empresa.
3. **Control Humano Obligatorio**: Todo resultado debe ser auditado antes de emitirse.", 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'Identifica 3 tareas de tu día a día que consuman más de 30 minutos y clasifícalas.', 'green', 1],

            [2, 1, 2, '1.2 Protocolo de Privacidad: El Semáforo de Privacidad Operativa', 45, 'Reglas estrictas de manejo seguro de la información corporativa.', 
"## Semáforo de Privacidad Operativa

El personal administrativo gestiona activos de información de alto valor. Para evitar fugas de datos corporativos, todo insumo que se comparta con asistentes de IA debe pasar por el siguiente semáforo:

### 🟢 Nivel Verde (Información Pública)
- Comunicados generales, manuales públicos, cartas modelo estándar.
- **Acción:** Uso libre en asistentes de IA.

### 🟡 Nivel Amarillo (Información Interna de Trabajo)
- Minutas internas, borradores de procedimientos, descripciones de procesos.
- **Acción:** Permitido **únicamente previa anonimización** (reemplazo de nombres reales por [CLIENTE_A], montos reales por [\$MONTO_X], etc.).

### 🔴 Nivel Rojo (Confidencial / Restringido)
- Planillas de sueldos, contraseñas, credenciales de acceso, datos bancarios de la empresa, contratos sin firmar, números de DNI/RUC no públicos.
- **Acción:** **ESTRICTAMENTE PROHIBIDO** en herramientas de IA externas.", NULL, 'Realiza el ejercicio de anonimizar un correo interno con datos de un cliente ficticio.', 'red', 2],

            [3, 1, 3, '1.3 La Metodología de las 4R: Reconocer, Redactar, Revisar y Repetir', 45, 'Marco de trabajo operativo para garantizar calidad en cada flujo.', 
"## Metodología Operativa: Regla de las 4R

Para que la IA sea productiva y segura en el día a día administrativo, aplicamos el ciclo de 4 pasos:

| Fase | Acción Administrativa | Resultado Esperado |
| :--- | :--- | :--- |
| **1. RECONOCER** | Identificar la tarea administrativa repetitiva o compleja (ej. redactar 15 correos de reclamo). | Definición del insumo de entrada y nivel de seguridad (🟢/🟡/🔴). |
| **2. REDACTAR** | Construir el prompt estructurado usando el marco profesional (Rol, Contexto, Tarea, Restricciones). | Instrucción clara, concisa y sin ambigüedades enviada a la IA. |
| **3. REVISAR** | Validar activamente fechas, nombres, ortografía, tono institucional y ausencia de alucinaciones. | Aprobación humana del borrador generado antes de su envío o publicación. |
| **4. REPETIR** | Guardar el prompt exitoso en la Biblioteca Personal de Prompts Administrativos. | Estandarización del proceso para uso futuro por el equipo. |", NULL, 'Aplica la regla de las 4R a la tarea de enviar un aviso de cobranza preventiva.', 'green', 3],

            [4, 2, 1, '2.1 Fórmula del Prompt Administrativo Profesional', 45, 'Estructura infalible de 6 elementos para obtener respuestas precisas a la primera.', 
"## Fórmula del Prompt Administrativo

Para no perder tiempo iterando, todo prompt profesional debe incluir los siguientes componentes:

```text
[ROL] + [ANTECEDENTES / CONTEXTO] + [TAREA PRINCIPAL] + [FORMATO DE SALIDA] + [TONO INSTITUCIONAL] + [AUDIENCIA] + [RESTRICCIONES]
```

### Componentes Explicados:
1. **Rol**: Qué identidad y nivel de experiencia asume la IA.
2. **Contexto**: Los antecedentes específicos de la situación.
3. **Tarea**: Verbo de acción claro (Redacta, Sintetiza, Genera una tabla).
4. **Formato**: Cómo debe lucir la respuesta (Asunto + Saludo + 2 párrafos + Despedida).
5. **Tono**: Diplomático, firme, formal, cordial o asertivo.
6. **Restricciones**: Límites estrictos (Máximo 120 palabras, No inventes fechas).", NULL, 'Crea un prompt estructurado para redactar un memorándum de cambio de horario.', 'green', 4],

            [5, 2, 2, '2.2 Redacción de Comunicaciones Oficiales y Manejo de Tonos', 45, 'Correos institucionales, cartas de reclamo diplomáticas y circulares.', 
"## Redacción Institucional Asistida por IA

Aprende a transformar notas rápidas o borradores desordenados en piezas de comunicación ejecutiva con diferentes tonos:
- Tono Diplomático y Empático
- Tono Firme y Concluyente
- Tono Informativo y Conciso", NULL, 'Transforma una nota informal en un correo formal de notificación a proveedores.', 'green', 5],

            [6, 3, 1, '3.1 Generación de Minutas Ejecutivas y Matriz de Compromisos', 45, 'Conversión de apuntes desordenados en acuerdos claros con responsables.', 
"## De Notas Brutas a Minutas Ejecutivas

Las reuniones gerenciales suelen generar notas dispersas. La IA te permite extraer de inmediato:
1. Resumen ejecutivo de 3 párrafos.
2. Acuerdos principales tomados.
3. **Matriz de Seguimiento** con columnas: `[Tarea | Responsable | Fecha Límite | Estado]`.
4. Indicación automática de *'Por Confirmar'* cuando no haya fecha o responsable explícito.", NULL, 'Pega notas de una reunión simulada y obtén la matriz de compromisos.', 'yellow', 6],

            [7, 4, 1, '4.1 Creación de Fórmulas de Excel en Lenguaje Natural', 60, 'Domina BUSCARX, SUMAR.SI.CONJUNTO y SI sin memorizar sintaxis.', 
"## Fórmulas de Excel en Lenguaje Natural

Aprende a solicitar a la IA la fórmula exacta para:
- `BUSCARX`: Cruces automáticos de códigos de clientes, RUCs o productos.
- `SUMAR.SI.CONJUNTO`: Sumas con múltiples condiciones de fechas y centros de costo.
- `ESPACIOS` y `NOMPROPIO`: Limpieza de bases de datos importadas de otros sistemas.", NULL, 'Genera la fórmula para buscar un RUC en la columna A y retornar la razón social de la columna B.', 'green', 7],

            [8, 5, 1, '5.1 Procedimientos Estándar (SOP) y Checklists Operativos', 45, 'Estandarización de procesos informales de oficina.', 
"## Creación de Procedimientos Estándar (SOP)

Formaliza los procesos de tu área en documentos profesionales estructurados con:
- Objetivo del procedimiento
- Alcance y Responsables
- Diagrama o Flujo paso a paso
- Checklist de Verificación y Control", NULL, 'Documenta el proceso de Solicitud y Rendición de Caja Chica.', 'green', 8],

            [9, 6, 1, '6.1 Mapeo de Flujo y Medición de Impacto del Reto Final', 60, 'Calcula el ahorro en minutos semanales y formula tu entregable final.', 
"## Medición de Eficiencia: Antes vs. Después

Aprende a llenar tu **Ficha de Evaluación del Reto Final** calculando:
- Tiempo promedio semanal invertido manualmente (ANTES)
- Tiempo con IA + tiempo de revisión humana (DESPUÉS)
- Porcentaje de Ahorro Neto y eliminación de errores.", NULL, 'Prepara los datos reales de tu puesto para el Reto Final.', 'green', 9]
        ];

        $stmt = $pdo->prepare("INSERT INTO lessons (id, module_id, lesson_number, title, duration_minutes, summary, content_markdown, video_url, exercise_prompt, privacy_level, order_index) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        foreach ($lessons as $l) {
            try { $stmt->execute($l); } catch (Exception $e) {}
        }

        // 5. Master Prompts
        $prompts = [
            [1, 'PROMPT_01', 'Redacción de Correo Institucional / Respuesta Compleja', 'Comunicación y Redacción', 'Asistente Administrativo Senior', 
            'Debo responder a un proveedor sobre un retraso en la recepción de facturas que afecta la programación de pagos.', 
            'Redacta un correo profesional, diplomático pero firme.', 
            'Máximo 150 palabras. No inventes fechas exactas; usa variables como [FECHA_PAGO].', 
            'Asunto claro + Saludo formal + Cuerpo en 2 párrafos + Petición de acción puntual + Despedida.', 
            'Validar que no se comprometan fondos sin autorización previa y que las fechas queden señaladas como variables entre corchetes.', 
            "Actúa como un Asistente Administrativo Senior de una empresa corporativa.\nContexto: Debo responder a un proveedor sobre un retraso en la recepción de facturas que afecta la programación de pagos.\nTarea: Redacta un correo profesional, diplomático pero firme notificándole la situación.\nRestricciones: Máximo 150 palabras. No inventes fechas exactas; utiliza variables como [FECHA_PAGO] y [NOMBRE_PROVEEDOR].\nFormato requerido:\n- Asunto claro y formal\n- Saludo institucional\n- Párrafo 1: Notificación del estado de recepción\n- Párrafo 2: Explicación de la afectación en cronograma\n- Petición de acción puntual con fecha límite sugerida\n- Despedida formal con firma institucional", 
            'Proveedor: Servicios Generales SAC. Factura pendiente: F001-4920 del mes pasado.', 
            "Asunto: Regularización urgente de factura F001-4920 para programación de pagos\n\nEstimado equipo de [NOMBRE_PROVEEDOR]:\n\nLe saludamos cordialmente desde el área de Administración. Mediante la presente, le informamos que a la fecha no hemos recibido la versión XML y PDF de la factura correspondiente al servicio brindado el mes anterior.\n\nDebido a nuestros cierres contables mensuales, requerimos el envío de dicho comprobante a más tardar el día [FECHA_LIMITE] para poder incluirla en la remesa de pagos programada para el [FECHA_PAGO]. De lo contrario, la cancelación será reprogramada para el siguiente ciclo.\n\nAgradecemos su pronta atención y confirmación de envío.\n\nAtentamente,\nÁrea de Administración y Pagos", 'Mail'],

            [2, 'PROMPT_02', 'Generación de Minuta de Reunión con Matriz de Seguimiento', 'Gestión de Reuniones', 'Coordinador de Operaciones y Seguimiento', 
            'Adjunto las notas brutas tomadas durante la reunión de coordinación semanal de operaciones.', 
            '1. Extrae los 3 acuerdos principales. 2. Crea una tabla con las columnas: [Tarea | Responsable | Fecha Límite | Estado]. 3. Si algún responsable o fecha no fue mencionado, coloca "Por Confirmar".', 
            'Separa estrictamente lo acordado de las opiniones mencionadas. No inventes responsables no señalados.', 
            'Resumen de 3 líneas + Tabla Markdown de 4 columnas + Lista de temas pendientes.', 
            'Revisar que ningún acuerdo quede sin responsable claro o sin la etiqueta "Por Confirmar" para auditar en la siguiente sesión.', 
            "Actúa como Coordinador de Operaciones y Seguimiento.\nContexto: A continuación te proporciono las notas tomadas durante una reunión de coordinación de equipo:\n\"\"\"[PEGAR NOTAS AQUÍ]\"\"\"\nTarea:\n1. Extrae un resumen ejecutivo de máximo 3 líneas.\n2. Identifica los acuerdos principales tomados.\n3. Genera una Matriz de Compromisos en formato tabla con las columnas: [Tarea | Responsable | Fecha Límite | Estado].\n4. Si un compromiso carece de responsable o fecha límite explícita, indica estrictamente 'Por Confirmar'.\nRestricciones y Verificación: No inventes compromisos ni asumas fechas; separa hechos acordados de simples comentarios.", 
            'Reunión 15/08: Hablamos de la entrega de uniformes. Carlos dice que estarán listos el viernes. Falta definir quién aprueba el presupuesto de útiles. María enviará cotización de computadoras el martes.', 
            "### Minuta Ejecutiva de Coordinación\n\n**Resumen:** Se revisó el avance en la entrega de uniformes de personal y la renovación de equipos informáticos, quedando pendiente la designación del responsable de presupuesto para útiles de oficina.\n\n#### Matriz de Compromisos\n| Tarea | Responsable | Fecha Límite | Estado |\n| :--- | :--- | :--- | :--- |\n| Entrega de uniformes al personal | Carlos | Viernes | En proceso |\n| Enviar cotización de computadoras | María | Martes | Pendiente |\n| Aprobación de presupuesto de útiles | Por Confirmar | Por Confirmar | Pendiente |", 'ClipboardList'],

            [3, 'PROMPT_03', 'Creador de Fórmulas de Excel en Lenguaje Natural', 'Hojas de Cálculo y Datos', 'Especialista en Soporte de Hojas de Cálculo', 
            'Tengo una tabla en Excel donde la Columna A tiene el RUC, la Columna B el Nombre del Proveedor y la Columna C el Monto.', 
            'Necesito una fórmula para buscar el RUC que ingrese en la celda F2 y me devuelva el Nombre del Proveedor.', 
            'Proporcionar la fórmula exacta para Excel en español, explicación breve y manejo de error #N/A.', 
            'Fórmula exacta en bloque de código + Explicación paso a paso de argumentos + Manejo de error si no existe.', 
            'Probar la fórmula en una celda de prueba y validar que use separadores de coma (,) o punto y coma (;) según la configuración regional de la empresa.', 
            "Actúa como Especialista en Soporte y Análisis de Hojas de Cálculo.\nContexto: Tengo una tabla en Microsoft Excel con la siguiente estructura:\n- Columna A: RUC del Proveedor\n- Columna B: Razón Social / Nombre del Proveedor\n- Columna C: Monto Total Facturado\nTarea: Genera la fórmula óptima y moderna para buscar el RUC ingresado en la celda F2 y devolver el Nombre del Proveedor de la columna B.\nEntregables:\n1. La fórmula exacta en español (preferiblemente usando BUSCARX).\n2. La fórmula alternativa compatible con versiones anteriores (usando BUSCARV con coincidencia exacta).\n3. Explicación breve de cómo evitar el error #N/A cuando el RUC no exista.\n4. Nota sobre si usar coma (,) o punto y coma (;) según la configuración regional.", 
            'Estructura: Col A RUC, Col B Proveedor, Celda de búsqueda F2.', 
            "### Fórmula Moderna (Recomendada para Microsoft 365 / Excel 2021)\n```excel\n=BUSCARX(F2, A:A, B:B, \"Proveedor No Encontrado\")\n```\n\n### Explicación de los Argumentos:\n1. `F2`: El valor buscado (el RUC que escribes).\n2. `A:A`: Matriz donde busca el RUC.\n3. `B:B`: Matriz de donde extrae el nombre del proveedor.\n4. `\"Proveedor No Encontrado\"`: Mensaje automático en caso el RUC no esté en la lista.\n\n### Alternativa para versiones anteriores:\n```excel\n=SI.ERROR(BUSCARV(F2, A:B, 2, FALSO), \"Proveedor No Encontrado\")\n```", 'Table'],

            [4, 'PROMPT_04', 'Elaboración de Procedimiento Estándar de Trabajo (SOP)', 'Procesos y Calidad', 'Analista de Procesos y Calidad', 
            'Necesito estandarizar el proceso informal de Solicitud y Rendición de Caja Chica de la oficina.', 
            'Escribe un SOP formal con objetivo, alcance, responsables, flujo de 5 pasos y checklist de control.', 
            'Lenguaje claro y accionable para cualquier colaborador nuevo.', 
            'Encabezado de documento + Tabla de control + Pasos numerados + Checklist en casillas [ ].', 
            'Validar que se incluyan los límites de monto y los tipos de comprobantes válidos permitidos por SUNAT/Tributaria.', 
            "Actúa como Analista de Procesos y Calidad Administrativa.\nContexto: Deseamos formalizar el proceso de \"[NOMBRE DEL PROCESO]\" en la empresa.\nTarea: Elabora un Procedimiento Estándar de Trabajo (SOP) claro, conciso y estructurado.\nEstructura Requerida:\n1. Código y Título del SOP.\n2. Objetivo general.\n3. Alcance y Áreas responsables.\n4. Políticas clave y restricciones.\n5. Paso a Paso secuencial (1 al 5).\n6. Checklist de verificación antes del cierre del proceso.", 
            'Proceso: Solicitud y Rendición de Caja Chica.', 
            "### SOP-ADM-002: Procedimiento de Solicitud y Rendición de Caja Chica\n\n**1. Objetivo:** Garantizar la asignación oportuna de fondos para gastos menores y su correcta rendición contable.\n**2. Alcance:** Todo el personal administrativo y operativo.\n\n#### 3. Flujo Paso a Paso:\n1. **Solicitud:** El solicitante llena el formato digital con justificación de gasto (límite máx. S/ 200).\n2. **Aprobación:** Validación por el Jefe Inmediato antes de las 11:00 am.\n3. **Desembolso:** Entrega de efectivo o transferencia por Tesorería.\n4. **Ejecución:** Realización del gasto exigiendo boleta electrónica o factura a nombre de la empresa.\n5. **Rendición:** Entrega de comprobantes físicos/digitales en un plazo máximo de 48 horas.\n\n#### 4. Checklist de Verificación:\n- [ ] Comprobante emitido con RUC y Razón Social correctos.\n- [ ] Rendición entregada dentro de las 48 horas hábiles.\n- [ ] Visto bueno de tesorería y registro en el sistema.", 'FileText'],

            [5, 'PROMPT_05', 'Resumen Ejecutivo de Informe de Gestión Gerencial', 'Reportes Ejecutivos', 'Asistente de Dirección General', 
            'Recibo un informe operativo mensual de más de 10 páginas y debo presentarlo en una sola página a la Gerencia General.', 
            'Sintetiza el reporte en 1 página estructurada en: Resumen, Decisiones Clave, Riesgos y Pendientes.', 
            'Separa hechos comprobables de opiniones. No omitir cifras críticas.', 
            '4 Secciones claras con viñetas y resaltados en negrita.', 
            'Corroborar que los porcentajes y cifras clave coincidan exactamente con el informe fuente original.', 
            "Actúa como Asistente de Dirección General.\nContexto: Se adjunta el texto de un informe operativo/financiero extenso.\nTarea: Elabora un Resumen Ejecutivo de 1 página dirigido a la Gerencia General.\nEstructura:\n1. **Resumen de Situación (3 líneas)**\n2. **Decisiones Clave Tomadas / Logros Principales**\n3. **Riesgos y Alertas Identificadas**\n4. **Acciones Pendientes y Próximos Pasos con Fechas**\nRestricción: Separa hechos cuantitativos de opiniones subjetivas.", 
            'Informe de cierre de mes de operaciones con retraso de 3% en despachos y 98% en satisfacción al cliente.', 
            "### Resumen Ejecutivo - Gestión de Operaciones\n**Gerencia General** • Cierre Mensual\n\n#### 1. Situación General\nDurante el periodo se alcanzó un índice de satisfacción del cliente del 98%, procesando 1,420 órdenes con un cumplimiento general del 97% respecto al plan operativo.\n\n#### 2. Logros y Decisiones Clave\n- Se implementó la digitalización de guías de remisión, reduciendo el tiempo de despacho en 25 minutos promedio por turno.\n- Cero accidentes laborales registrados en el mes.\n\n#### 3. Riesgos y Alertas\n- Se identificó un retraso del 3% en despachos hacia provincias debido a fallas mecánicas en transporte tercerizado.\n\n#### 4. Acciones Pendientes\n- **Licitación de transporte de respaldo:** Responsable Logística, Fecha: 28 del presente mes.\n- **Auditoría de inventario físico trimestral:** Responsable Almacén, Fecha: 30 del presente mes.", 'BarChart3']
        ];

        $stmt = $pdo->prepare("INSERT INTO master_prompts (id, code, title, category, target_role, context_desc, task_desc, restrictions, format_structure, verification_guide, full_prompt_template, example_input, example_output, icon_name) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        foreach ($prompts as $p) {
            try { $stmt->execute($p); } catch (Exception $e) {}
        }

        // 6. Practice Tasks
        $tasks = [
            [1, 'P01', 1, 1, 'Inventario de Tareas de Oficina', 'Listar 10 tareas semanales habituales de tu puesto (correos, facturación, viajes, compras, minutas, etc.). Clasificarlas en Repetitivas, Analíticas o Creativas, y seleccionar 2 tareas clave candidatas para aplicar IA.', 'Identificar datos sensibles antes de empezar y clasificar el nivel de seguridad preliminar.', 0, '{"fields": ["lista_tareas", "clasificacion", "tareas_seleccionadas"]}'],
            [2, 'P02', 1, 2, 'Anonimización de Documentos', 'Tomar un correo o documento real de tu oficina con datos de clientes/proveedores y reemplazar nombres, montos, números de cuenta y RUCs por variables genéricas entre corchetes [VARIABLES].', 'Verificación de cero fuga de datos Nivel Rojo (🔴). Ningún DNI, contraseña o dato confidencial debe quedar visible.', 0, '{"fields": ["texto_original_simulado", "texto_anonimizado", "lista_variables_usadas"]}'],
            [3, 'P03', 3, 3, 'Transformación de Notas a Minuta', 'Ingresar un borrador o notas desordenadas de una reunión de trabajo y solicitar mediante IA una minuta ejecutiva estructurada con matriz de compromisos, responsables y fechas pendientes.', 'Confirmar que la IA no inventó compromisos no pactados y asignó "Por Confirmar" donde correspondía.', 0, '{"fields": ["notas_brutas", "prompt_utilizado", "minuta_generada"]}'],
            [4, 'P04', 4, 4, 'Fórmulas y Limpieza en Excel', 'Solicitar a la IA una fórmula de cruce de datos (ej. BUSCARX / VLOOKUP) y una rutina para limpieza de espacios y estandarización de nombres en una base de proveedores.', 'Comprobación manual de la fórmula en una hoja de cálculo real verificando que no arroje errores.', 0, '{"fields": ["problema_planteado", "prompt_excel", "formula_obtenida", "validacion_manual"]}'],
            [5, 'P05', 5, 5, 'SOP de Proceso Administrativo', 'Describir un proceso informal de tu oficina (ej. Solicitud de Caja Chica, Solicitud de Vacaciones, Compra de Útiles) y convertirlo con IA en un Procedimiento Estándar (SOP) formal con Checklist.', 'Detectar pasos ambiguos o faltantes en el flujo y validar coherencia operativa.', 0, '{"fields": ["proceso_nombre", "prompt_sop", "sop_generado", "checklist_verificado"]}'],
            [6, 'P06', 5, 6, 'Resumen de Informe de Gestión', 'Sintetizar un reporte operativo o informe gerencial amplio en 1 sola página que contenga: Resumen Ejecutivo, Decisiones Clave, Riesgos y Pendientes.', 'Separar hechos comprobables de opiniones y verificar exactitud en cifras clave.', 0, '{"fields": ["informe_fuente", "prompt_resumen", "resumen_ejecutivo"]}'],
            [7, 'RETO_FINAL', 6, 7, 'Ficha de Evaluación del Reto Final en el Puesto', 'Proyecto final aplicado directamente a una tarea real y recurrente de tu puesto de trabajo, demostrando el flujo completo (Insumo -> IA -> Control Humano -> Entregable) con medición cuantitativa del ahorro de tiempo semanal (Antes vs Después).', 'Rúbrica Oficial de 4 Criterios: Criterio de Seguridad, Estructura del Prompt, Verificación Humana, Impacto y Medición.', 1, '{"fields": ["puesto", "tarea_seleccionada", "tiempo_antes_mins", "herramienta_y_prompt", "puntos_revision_humana", "tiempo_despues_mins", "ahorro_neto_pct"]}']
        ];

        $stmt = $pdo->prepare("INSERT INTO practice_tasks (id, task_code, module_id, task_number, title, exercise_detail, validation_control, is_final_challenge, required_inputs_json) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
        foreach ($tasks as $t) {
            try { $stmt->execute($t); } catch (Exception $e) {}
        }

        // 7. Submissions & Evaluations
        $submissions = [
            [1, 1, 7, 'Presentación del Reto Final aplicado al proceso semanal de Redacción de Minutas Gerenciales y Matriz de Compromisos.', 'Secretaria Ejecutiva de Gerencia General', 'Elaboración de Minutas y Matriz de Seguimiento de Reuniones de Directorio', 180, 40, 77.78, 'Actúa como Coordinador de Operaciones. Contexto: [Notas de Directorio]. Tarea: Extrae minuta ejecutiva y matriz de compromisos [Tarea | Responsable | Fecha | Estado]. Restricciones: No inventes acuerdos, si falta responsable coloca "Por Confirmar". Formato: Tabla Markdown y resumen.', '1. Validación de acuerdos monetarios con grabación oficial. 2. Confirmación de nombres de directores. 3. Anonimización de datos bancarios.', 'graded', '2026-08-20 10:30:00'],
            [2, 2, 7, 'Automatización del reporte semanal de incidencias operativas y limpieza de base de proveedores.', 'Analista de Operaciones y Logística', 'Consolidación y Limpieza de Reporte Semanal de Proveedores en Excel', 240, 60, 75.00, 'Actúa como Especialista en Soporte de Hojas de Cálculo. Contexto: Tabla con 500 registros con nombres duplicados y espacios extra. Tarea: Genera fórmula BUSCARX y macro de limpieza. Restricciones: Explicar paso a paso y contemplar errores #N/A.', '1. Verificación de fórmulas en muestra de 20 registros. 2. Auditoría de totales sumados. 3. Validación de semáforo verde.', 'graded', '2026-08-21 14:15:00'],
            [3, 3, 3, 'Entrega de la Práctica 03: Transformación de notas sueltas de reunión de compras a minuta ejecutiva.', 'Coordinadora de Administración y Compras', 'Minuta de reunión con proveedores de útiles', null, null, null, 'Prompt 2 adaptado con notas de cotizaciones', 'Revisión de plazos de entrega de proveedores', 'submitted', '2026-08-24 09:00:00'],
            [4, 4, 1, 'Inventario de 10 tareas de recepción: filtrado de llamadas, registro de visitas, agenda de salas de reunión, recepción de facturas, etc.', 'Recepcionista y Mesa de Partes', 'Clasificación de tareas de recepción para asistencia con IA', null, null, null, 'Prompt 1 adaptado para clasificación', 'Validación de semáforo verde para avisos de visitas', 'submitted', '2026-08-24 11:30:00']
        ];
        $stmt = $pdo->prepare("INSERT INTO submissions (id, user_id, practice_task_id, submission_text, participant_position, selected_task, time_before_mins, time_after_mins, net_savings_pct, prompt_used, human_checkpoints, status, submitted_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        foreach ($submissions as $s) {
            try { $stmt->execute($s); } catch (Exception $e) {}
        }

        // 8. Evaluations
        $evals = [
            [1, 1, 7, 100, 100, 100, 100, 20.00, 'Excelente trabajo de aplicación práctica. Ana demostró un dominio riguroso del protocolo de seguridad y logró una reducción del 77.8% del tiempo de elaboración de minutas con cero errores.', 'Aplica rigurosamente el Semáforo de Privacidad y anonimizó al 100% los datos confidenciales.', 'Prompt completo, modular, reutilizable y con restricciones y formato de salida muy claros.', 'Puntos de control humano minuciosos auditando montos y compromisos antes del envío.', 'Caso de uso 100% real en su puesto de trabajo con métricas exactas antes (180 min) y después (40 min).', 'approved', '2026-08-21 16:00:00'],
            [2, 2, 7, 100, 100, 50, 100, 18.00, 'Muy buena solución para el cruce de datos en Excel. Se recomienda profundizar en la auditoría de celdas con fórmulas intermedias.', 'Cumple con el semáforo verde al trabajar con datos internos de catálogo.', 'Estructura del prompt sólida con rol, contexto y formato de salida.', 'Revisó ortografía y totales, aunque se sugiere auditar al menos el 10% del muestreo.', 'Excelente ahorro medido de 3 horas semanales en la consolidación de proveedores.', 'approved', '2026-08-22 11:30:00']
        ];
        $stmt = $pdo->prepare("INSERT INTO evaluations (id, submission_id, tutor_id, score_security, score_prompt_structure, score_human_verification, score_impact_measurement, final_grade, feedback_general, feedback_security, feedback_prompt, feedback_verification, feedback_impact, status, evaluated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        foreach ($evals as $ev) {
            try { $stmt->execute($ev); } catch (Exception $e) {}
        }

        // 9. Lesson Progress
        $progress = [
            [1, 1, 1, '2026-08-18 10:00:00'],
            [1, 2, 1, '2026-08-18 11:00:00'],
            [1, 3, 1, '2026-08-18 12:00:00'],
            [1, 4, 1, '2026-08-19 09:30:00'],
            [1, 5, 1, '2026-08-19 10:30:00'],
            [1, 6, 1, '2026-08-19 11:30:00'],
            [1, 7, 1, '2026-08-20 09:00:00'],
            [1, 8, 1, '2026-08-20 10:00:00'],
            [1, 9, 1, '2026-08-20 11:00:00']
        ];
        $stmt = $pdo->prepare("INSERT INTO student_lesson_progress (user_id, lesson_id, completed, completed_at) VALUES (?, ?, ?, ?)");
        foreach ($progress as $pr) {
            try { $stmt->execute($pr); } catch (Exception $e) {}
        }

        // 10. Certificates
        $certs = [
            [1, 'CERT-MAP-2026-0089', 1, 1, 'Ana Lucía Morales', 'IA PARA LA GESTIÓN ADMINISTRATIVA', 20, 20.00, 2.33, '2026-08-22', 'https://mktalterno.pe/verify/CERT-MAP-2026-0089']
        ];
        $stmt = $pdo->prepare("INSERT INTO certificates (id, certificate_code, user_id, course_id, student_name, course_title, total_hours, final_average_grade, total_saved_hours_weekly, issue_date, qr_verify_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        foreach ($certs as $c) {
            try { $stmt->execute($c); } catch (Exception $e) {}
        }
    }
}

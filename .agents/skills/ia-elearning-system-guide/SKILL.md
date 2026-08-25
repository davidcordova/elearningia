---
name: ia-elearning-system-guide
description: Guía técnica, de arquitectura y de extensión de la plataforma de E-Learning 'IA para la Gestión Administrativa'. Explica el backend en PHP, frontend en React, modelo de datos MariaDB, endpoints REST, protocolos de seguridad y flujos de usuario (Estudiante, Tutor, Administrador).
---

# Guía Técnica y Arquitectura del Sistema E-Learning: IA para la Gestión Administrativa

Esta skill documenta de manera exhaustiva la estructura, componentes, bases de datos y APIs de la plataforma de formación en Inteligencia Artificial para personal administrativo y de oficina, basada en el programa oficial de **20 Horas** (Edición 2026 • Marketing Alterno Perú).

---

## 1. Visión General y Metodología Pedagógica

La plataforma está diseñada con un enfoque **70% práctico y 30% teórico**, orientada a secretarios, asistentes administrativos, recepcionistas, analistas de operaciones y coordinadores.

### Protocolos Fundamentales:
1. **Semáforo de Privacidad Operativa**:
   - 🟢 **Nivel Verde (Información Pública)**: Comunicados generales, plantillas públicas. Uso libre en asistentes de IA.
   - 🟡 **Nivel Amarillo (Información Interna)**: Minutas internas, borradores operativos. Permitido únicamente previa anonimización (`[CLIENTE_A]`, `[$MONTO_X]`).
   - 🔴 **Nivel Rojo (Confidencial / Restringido)**: Planillas de sueldos, contraseñas, credenciales, datos bancarios, DNIs. ESTRICTAMENTE PROHIBIDO en IAs externas.
2. **Metodología Operativa: Regla de las 4R**:
   - **1. Reconocer**: Identificar tarea y clasificar nivel de seguridad (🟢/🟡/🔴).
   - **2. Redactar**: Construir prompt estructurado con la fórmula (Rol, Contexto, Tarea, Restricciones, Formato y Tono).
   - **3. Revisar**: Control humano de fechas, montos, ortografía y ausencia de alucinaciones.
   - **4. Repetir**: Estandarizar el prompt exitoso en la biblioteca de la organización.
3. **Rúbrica de Evaluación Oficial (4 Criterios)**:
   - Criterio de Seguridad (25% / 50% / 100%)
   - Estructura del Prompt Profesional (25% / 50% / 100%)
   - Verificación y Control Humano (25% / 50% / 100%)
   - Impacto y Medición en el Puesto (25% / 50% / 100%)

---

## 2. Arquitectura Tecnológica

```
┌────────────────────────────────────────────────────────┐
│                   FRONTEND (React SPA)                 │
│  - Vite + Modern CSS / Glassmorphism Design System     │
│  - Lucide Icons + Canvas Confetti                      │
│  - 3 Portales: Landing, Aula Estudiante, Panel Tutor   │
└──────────────────────────┬─────────────────────────────┘
                           │ HTTP / REST JSON (Proxy /api)
┌──────────────────────────▼─────────────────────────────┐
│                   BACKEND (PHP 8.x)                    │
│  - Front Controller & Router: `backend/api/index.php`  │
│  - Controladores Modulares: `backend/controllers/`     │
│  - Ayudantes de Respuesta y Auth: `backend/helpers/`   │
└──────────────────────────┬─────────────────────────────┘
                           │ PDO Connection
┌──────────────────────────▼─────────────────────────────┐
│                 BASE DE DATOS (MariaDB)                │
│  - Tablas Relacionales: users, courses, modules,       │
│    lessons, master_prompts, practice_tasks,            │
│    submissions, evaluations, certificates              │
│  - DDL Schema: `backend/database/schema.sql`           │
│  - Seeds: `backend/database/seed.sql` & `seeder.php`   │
│  - Fallback transparente a SQLite para desarrollo      │
└────────────────────────────────────────────────────────┘
```

---

## 3. Modelo de Datos y Esquema de MariaDB

El esquema SQL oficial se encuentra en [`backend/database/schema.sql`](file:///c:/Users/LuisDavidCordovaLope/Documents/mkt/elearning/backend/database/schema.sql):

| Tabla | Propósito | Campos Clave |
| :--- | :--- | :--- |
| `users` | Cuentas de estudiantes, tutores y administradores | `id`, `name`, `email`, `role`, `job_title`, `department`, `avatar` |
| `courses` | Información del curso oficial (20h) | `id`, `slug`, `title`, `duration_hours`, `practical_pct`, `edition` |
| `modules` | 6 Módulos del programa | `id`, `module_number`, `title`, `duration_hours`, `focus`, `summary` |
| `lessons` | Lecciones interactivas con Markdown y ejercicios | `id`, `module_id`, `title`, `content_markdown`, `privacy_level` |
| `master_prompts` | Biblioteca de Prompts Maestros Administrativos | `id`, `code`, `title`, `target_role`, `context_desc`, `full_prompt_template` |
| `practice_tasks` | Cuaderno de prácticas (P01 a P06) y Reto Final | `id`, `task_code`, `title`, `exercise_detail`, `validation_control`, `is_final_challenge` |
| `submissions` | Entregas de los alumnos con tiempos antes/después | `id`, `user_id`, `practice_task_id`, `time_before_mins`, `time_after_mins`, `net_savings_pct`, `status` |
| `evaluations` | Calificaciones con la rúbrica oficial de 4 criterios | `id`, `submission_id`, `tutor_id`, `score_security`, `score_prompt_structure`, `score_human_verification`, `score_impact_measurement`, `final_grade` |
| `certificates` | Certificados de competencia emitidos | `id`, `certificate_code`, `user_id`, `student_name`, `final_average_grade`, `total_saved_hours_weekly`, `issue_date` |

---

## 4. Endpoints de la API REST en PHP

La API está centralizada en [`backend/api/index.php`](file:///c:/Users/LuisDavidCordovaLope/Documents/mkt/elearning/backend/api/index.php):

### Autenticación y Usuarios
- `POST /api/auth/login`: Autentica al usuario con correo y contraseña.
- `GET /api/auth/me`: Retorna la sesión y datos del usuario logueado.
- `GET /api/auth/users`: Lista todos los usuarios de la base de datos para pruebas.
- `POST /api/auth/switch`: Permite alternar de inmediato entre perfiles (Estudiante, Tutor, Admin).

### Cursos y Lecciones
- `GET /api/course`: Información general y progreso del estudiante actual.
- `GET /api/modules`: Lista de los 6 módulos con contador de lecciones y avance.
- `GET /api/modules/{id}`: Detalle de un módulo con sus lecciones y prácticas.
- `GET /api/lessons/{id}`: Contenido completo en markdown de la lección y navegación anterior/siguiente.
- `POST /api/lessons/{id}/progress`: Alterna el estado de completitud de la lección para el estudiante.
- `GET /api/prompts`: Biblioteca de Prompts Maestros Administrativos.
- `GET /api/practices`: Lista de prácticas (P01 a P06) y Reto Final con estado de entrega.

### Entregas (Submissions)
- `GET /api/submissions`: Lista de entregas del estudiante (o de todos los alumnos si es tutor).
- `GET /api/submissions/{id}`: Detalle de una entrega con retroalimentación de la rúbrica.
- `POST /api/submissions`: Envía o actualiza una entrega de práctica o la Ficha del Reto Final.
- `POST /api/submissions/upload`: Sube archivos adjuntos (Word, Excel, PDF, imágenes).

### Calificación con Rúbrica Oficial (Tutor)
- `GET /api/grading/pending`: Cola de entregas pendientes de revisión.
- `POST /api/grading/evaluate`: Califica una entrega con los 4 criterios (25%, 50%, 100%), genera la nota final en escala 0-20 y emite el certificado automáticamente si aprueba el Reto Final.

### Métricas y Certificados
- `GET /api/analytics/dashboard`: Métricas agregadas de horas ahorradas semanalmente, proyección anual y desempeño por puesto.
- `GET /api/certificates/my`: Certificados emitidos al estudiante.
- `GET /api/certificates/{code}`: Verificación pública con código único.

---

## 5. Estructura del Frontend en React

Ubicación: `frontend/src/`

- **`App.jsx`**: Enrutador SPA principal con gestión reactiva del usuario activo y pestañas.
- **`index.css`**: Sistema de diseño con Glassmorphism, tokens de color de alto contraste, semáforo visual y animaciones.
- **`services/api.js`**: Cliente `fetch` asíncrono para interactuar con la API de PHP.
- **Vistas Principales (`views/`)**:
  - `LandingPage.jsx`: Presentación institucional, desglose de módulos (20h), semáforo de privacidad y calculadora interactiva de ROI.
  - `StudentDashboard.jsx`: Aula virtual del estudiante con barras de progreso, listado de módulos y acceso al certificado.
  - `LessonViewer.jsx`: Visor interactivo de clases con Markdown estilizado, reproductor demo y enlace directo al laboratorio.
  - `PromptPlayground.jsx`: Laboratorio interactivo con la fórmula de 6 elementos, plantillas maestras y escáner de privacidad en tiempo real.
  - `PracticesAndDeliveries.jsx`: Cuaderno de prácticas 01-06 y formulario de medición de ahorro (Antes vs Después).
  - `TutorDashboard.jsx`: Centro de control docente con cola de evaluación y métricas de impacto organizacional.
- **Componentes Reutilizables (`components/`)**:
  - `Navbar.jsx`: Barra superior con selector rápido de rol para pruebas.
  - `Footer.jsx`: Pie de página institucional de Marketing Alterno Perú.
  - `PrivacyBadge.jsx`: Indicador dinámico de nivel de privacidad (Verde, Amarillo, Rojo).
  - `RubricEvaluationModal.jsx`: Modal interactivo de evaluación con la rúbrica oficial.
  - `CertificateModal.jsx`: Certificado digital formal con orlas doradas, código QR y firmas.

---

## 6. Guía de Extensión del Sistema

### ¿Cómo agregar un nuevo Módulo o Lección?
1. En `backend/database/schema.sql` o mediante la API, inserta el nuevo registro en la tabla `modules` o `lessons`.
2. Asigna la duración en horas/minutos y el nivel de privacidad inicial (`green`, `yellow`, `red`).
3. El frontend de React detectará automáticamente el nuevo contenido dinámicamente.

### ¿Cómo conectar una IA Generativa Real (Gemini / OpenAI / Ollama)?
En `backend/controllers/CourseController.php` o creando un nuevo `AIController.php`:
1. Crea un endpoint `POST /api/ai/generate`.
2. Lee la API Key desde una variable de entorno (`GEMINI_API_KEY` o `OPENAI_API_KEY`).
3. Aplica primero el filtro de sanitización del **Semáforo de Privacidad** antes de enviar la petición al proveedor externo.

---

## 7. Despliegue en Servidores de Producción

1. **Configuración de Apache / Nginx**:
   - Apuntar el document root o proxy inverso a `backend/api/index.php`.
   - Asegurar que el módulo `mod_rewrite` esté activo para redirigir peticiones a `index.php`.
2. **Base de Datos MariaDB**:
   - Importar `schema.sql` y `seed.sql`:
     ```bash
     mysql -u root -p elearning_ia < backend/database/schema.sql
     mysql -u root -p elearning_ia < backend/database/seed.sql
     ```
   - Configurar variables de entorno: `DB_HOST=localhost`, `DB_PORT=3306`, `DB_NAME=elearning_ia`, `DB_USER=usuario`, `DB_PASS=contraseña`.
3. **Compilación del Frontend React**:
   ```bash
   cd frontend
   npm run build
   ```
   Copiar la carpeta `dist/` al servidor web estático.

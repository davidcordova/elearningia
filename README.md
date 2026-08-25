# E-Learning IA para la Gestión Administrativa (2026) 🚀

Plataforma integral de E-Learning diseñada para la formación y adopción de **Inteligencia Artificial en Tareas de Oficina y Gestión Administrativa**, desarrollada para **Marketing Alterno Perú**.

---

## 🌟 Características Principales

1. **Página de Inicio Institucional (Landing Page)**:
   - Presentación de objetivos, competencias y beneficios del programa.
   - **Calculadora Interactiva de Retorno de Inversión (ROI)** para proyectar horas recuperadas por equipo.
   - Protocolos operativos fundamentales: **Semáforo de Privacidad** (🟢/🟡/🔴) y **Regla de las 4R** (Reconocer, Redactar, Revisar, Repetir).

2. **Aula Virtual del Estudiante (LMS)**:
   - **6 Módulos Secuenciales (20 Horas Académicas)**:
     - 1️⃣ Fundamentos de IA y Gestión de Tareas de Oficina
     - 2️⃣ Prompting Profesional para Redacción y Documentación
     - 3️⃣ Gestión de Reuniones, Agendas y Minutas Ejecutivas
     - 4️⃣ Excel, Tablas y Control de Datos Administrativos (BUSCARX, SUMAR.SI.CONJUNTO)
     - 5️⃣ Procedimientos Estándar (SOPs) y Presentaciones Repetitivas
     - 6️⃣ Automatización de Rutinas y Reto Aplicado en el Puesto
   - **Visor de Diapositivas en Pantalla Completa (`F`)** con imágenes referenciales de alta resolución y navegación por teclado (`←` y `→`).
   - **Laboratorio Interactivo de Prompts** con auditoría de privacidad en vivo.
   - **Ficha del Reto Final en el Puesto** con medición cuantitativa de ahorro semanal (Antes vs Después).
   - **Certificado Digital Oficial** con código QR de verificación.

3. **Portal del Profesor / Tutor**:
   - Directorio y seguimiento de alumnos inscritos.
   - Bandeja de entregas pendientes de evaluación.
   - **Calificación con Rúbrica Oficial de 4 Criterios (0.0 a 20.0)**:
     1. Seguridad y Privacidad Operativa
     2. Estructura y Fórmula del Prompt
     3. Control Humano y Auditoría de Alucinaciones
     4. Impacto y Ahorro Medido en el Puesto (ROI)

4. **Portal del Administrador**:
   - Panel de control y métricas globales del sistema.
   - Gestión integral de usuarios (Estudiantes, Profesores, Administradores) con cambio de roles en tiempo real.
   - Estado de la base de datos MariaDB.

5. **Gestión de Cuenta ("Mi Cuenta")**:
   - Actualización de perfil, cargo, departamento, avatar corporativo y credenciales para cualquier rol.

---

## 🛠️ Stack Tecnológico

- **Frontend**: React 18, Vite, Lucide Icons, Canvas Confetti, Vanilla CSS moderno (tema claro con matices carmesí).
- **Backend**: PHP 8 (API RESTful modular sin frameworks pesados), PDO, autenticación con tokens y contraseñas cifradas en BCrypt.
- **Base de Datos**: MariaDB / MySQL (XAMPP / local).

---

## 🚀 Puesta en Marcha en Local (XAMPP)

### 1. Backend (PHP & MariaDB)
1. Inicia **Apache** y **MySQL** en el panel de control de XAMPP.
2. Crea la base de datos `elearning_db` en phpMyAdmin o MySQL CLI.
3. Importa el esquema y datos iniciales:
   ```bash
   # O ejecuta el seeder automatizado en PHP:
   php backend/database/seeder.php
   ```
4. Inicia el servidor de desarrollo backend:
   ```bash
   php -S 127.0.0.1:8000 -t backend/api
   ```

### 2. Frontend (React + Vite)
1. Instala las dependencias:
   ```bash
   cd frontend
   npm install
   ```
2. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
3. Abre tu navegador en `http://localhost:5173/`.

---

## 👥 Usuarios de Prueba / Demo

| Rol | Correo Electrónico | Contraseña |
|---|---|---|
| **Estudiante** | `ana.morales@empresa.pe` | `secret123` |
| **Profesor / Tutor** | `carlos.tutor@mktalterno.pe` | `secret123` |
| **Administrador** | `admin@mktalterno.pe` | `secret123` |

---

## 📜 Licencia & Derechos

Desarrollado para **Marketing Alterno Perú** • Programa de Adopción de IA 2026.

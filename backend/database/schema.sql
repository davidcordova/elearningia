-- ==========================================================
-- SISTEMA E-LEARNING: IA PARA LA GESTIÓN ADMINISTRATIVA
-- Marketing Alterno Perú • Edición 2026
-- Esquema DDL para MariaDB / MySQL
-- ==========================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- 1. Tabla de Usuarios (Estudiantes, Tutores, Administradores)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('student', 'tutor', 'admin') NOT NULL DEFAULT 'student',
    job_title VARCHAR(120) DEFAULT 'Asistente Administrativo',
    department VARCHAR(100) DEFAULT 'Administración y Finanzas',
    avatar VARCHAR(255) NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Tabla de Cursos
CREATE TABLE IF NOT EXISTS courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(100) NOT NULL UNIQUE,
    title VARCHAR(200) NOT NULL,
    subtitle VARCHAR(255) NOT NULL,
    institution VARCHAR(150) NOT NULL DEFAULT 'Marketing Alterno Perú',
    edition VARCHAR(50) NOT NULL DEFAULT 'Edición 2026',
    duration_hours INT NOT NULL DEFAULT 20,
    practical_pct INT NOT NULL DEFAULT 70,
    theoretical_pct INT NOT NULL DEFAULT 30,
    target_profile TEXT NOT NULL,
    main_objective TEXT NOT NULL,
    status ENUM('active', 'draft', 'archived') DEFAULT 'active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Tabla de Módulos (6 Módulos del Programa)
CREATE TABLE IF NOT EXISTS modules (
    id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    module_number INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    duration_hours INT NOT NULL,
    focus VARCHAR(255) NOT NULL,
    summary TEXT,
    order_index INT NOT NULL DEFAULT 1,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Tabla de Lecciones / Temas
CREATE TABLE IF NOT EXISTS lessons (
    id INT AUTO_INCREMENT PRIMARY KEY,
    module_id INT NOT NULL,
    lesson_number INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    duration_minutes INT NOT NULL DEFAULT 45,
    summary TEXT,
    content_markdown LONGTEXT NOT NULL,
    video_url VARCHAR(255) NULL,
    exercise_prompt TEXT NULL,
    privacy_level ENUM('green', 'yellow', 'red') DEFAULT 'green',
    order_index INT NOT NULL DEFAULT 1,
    FOREIGN KEY (module_id) REFERENCES modules(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Biblioteca de Prompts Maestros Administrativos
CREATE TABLE IF NOT EXISTS master_prompts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) NOT NULL UNIQUE,
    title VARCHAR(200) NOT NULL,
    category VARCHAR(100) NOT NULL,
    target_role VARCHAR(150) NOT NULL,
    context_desc TEXT NOT NULL,
    task_desc TEXT NOT NULL,
    restrictions TEXT,
    format_structure TEXT NOT NULL,
    verification_guide TEXT,
    full_prompt_template TEXT NOT NULL,
    example_input TEXT,
    example_output TEXT,
    icon_name VARCHAR(50) DEFAULT 'Sparkles',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Cuaderno de Prácticas y Reto Final
CREATE TABLE IF NOT EXISTS practice_tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    task_code VARCHAR(20) NOT NULL UNIQUE, -- P01, P02, ... RETO_FINAL
    module_id INT NOT NULL,
    task_number INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    exercise_detail TEXT NOT NULL,
    validation_control TEXT NOT NULL,
    is_final_challenge TINYINT(1) NOT NULL DEFAULT 0,
    required_inputs_json LONGTEXT,
    FOREIGN KEY (module_id) REFERENCES modules(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Entregas de Estudiantes (Submissions)
CREATE TABLE IF NOT EXISTS submissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    practice_task_id INT NOT NULL,
    submission_text LONGTEXT,
    file_attachment_path VARCHAR(255) NULL,
    file_attachment_name VARCHAR(255) NULL,
    -- Campos especiales para Ficha de Evaluación del Reto Final:
    participant_position VARCHAR(150) NULL,
    selected_task VARCHAR(200) NULL,
    time_before_mins INT NULL,
    time_after_mins INT NULL,
    net_savings_pct DECIMAL(5,2) NULL,
    prompt_used TEXT NULL,
    human_checkpoints TEXT NULL,
    status ENUM('draft', 'submitted', 'graded', 'needs_revision') DEFAULT 'submitted',
    submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (practice_task_id) REFERENCES practice_tasks(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Evaluaciones y Rúbrica Oficial (Tutor Grading)
CREATE TABLE IF NOT EXISTS evaluations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    submission_id INT NOT NULL UNIQUE,
    tutor_id INT NOT NULL,
    -- 4 Criterios de la Rúbrica Oficial (valores: 25, 50, 100)
    score_security INT NOT NULL DEFAULT 100,
    score_prompt_structure INT NOT NULL DEFAULT 100,
    score_human_verification INT NOT NULL DEFAULT 100,
    score_impact_measurement INT NOT NULL DEFAULT 100,
    final_grade DECIMAL(5,2) NOT NULL DEFAULT 20.00, -- Escala vigesimal (0 - 20)
    feedback_general TEXT,
    feedback_security TEXT,
    feedback_prompt TEXT,
    feedback_verification TEXT,
    feedback_impact TEXT,
    status ENUM('approved', 'revision_required') DEFAULT 'approved',
    evaluated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (submission_id) REFERENCES submissions(id) ON DELETE CASCADE,
    FOREIGN KEY (tutor_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Progreso de Lecciones del Estudiante
CREATE TABLE IF NOT EXISTS student_lesson_progress (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    lesson_id INT NOT NULL,
    completed TINYINT(1) DEFAULT 0,
    completed_at DATETIME NULL,
    UNIQUE KEY uq_user_lesson (user_id, lesson_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. Certificados Oficiales Emitidos
CREATE TABLE IF NOT EXISTS certificates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    certificate_code VARCHAR(50) NOT NULL UNIQUE,
    user_id INT NOT NULL,
    course_id INT NOT NULL,
    student_name VARCHAR(150) NOT NULL,
    course_title VARCHAR(200) NOT NULL,
    total_hours INT NOT NULL DEFAULT 20,
    final_average_grade DECIMAL(5,2) NOT NULL,
    total_saved_hours_weekly DECIMAL(5,2) DEFAULT 0.00,
    issue_date DATE NOT NULL,
    qr_verify_url VARCHAR(255) NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;

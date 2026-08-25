<?php
/**
 * Database Connection & Environment Configuration
 * Dual-Mode: MariaDB / MySQL Native with Fallback to SQLite Local DB
 */

class Database {
    private static ?PDO $instance = null;
    private static string $driver = 'mysql';

    public static function getConnection(): PDO {
        if (self::$instance !== null) {
            return self::$instance;
        }

        $host = getenv('DB_HOST') ?: '127.0.0.1';
        $port = getenv('DB_PORT') ?: '3306';
        $dbname = getenv('DB_NAME') ?: 'elearning_ia';
        $user = getenv('DB_USER') ?: 'root';
        $pass = getenv('DB_PASS') !== false ? getenv('DB_PASS') : '';

        // Try MariaDB / MySQL first
        try {
            $dsn = "mysql:host={$host};port={$port};dbname={$dbname};charset=utf8mb4";
            $pdo = new PDO($dsn, $user, $pass, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ]);
            self::$instance = $pdo;
            self::$driver = 'mysql';
            return self::$instance;
        } catch (PDOException $e) {
            // Try creating DB in MariaDB if connection to server works
            try {
                $rootDsn = "mysql:host={$host};port={$port};charset=utf8mb4";
                $rootPdo = new PDO($rootDsn, $user, $pass, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
                $rootPdo->exec("CREATE DATABASE IF NOT EXISTS `{$dbname}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;");
                
                $pdo = new PDO("mysql:host={$host};port={$port};dbname={$dbname};charset=utf8mb4", $user, $pass, [
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                ]);
                self::initializeMysql($pdo);
                self::$instance = $pdo;
                self::$driver = 'mysql';
                return self::$instance;
            } catch (PDOException $ex) {
                // MariaDB is not running -> Fallback to SQLite
                $sqlitePath = __DIR__ . '/../database/elearning_ia.sqlite';
                
                $pdo = new PDO("sqlite:" . $sqlitePath, null, null, [
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                ]);
                $pdo->exec("PRAGMA foreign_keys = ON;");
                
                self::initializeSqlite($pdo);
                
                self::$instance = $pdo;
                self::$driver = 'sqlite';
                return self::$instance;
            }
        }
    }

    public static function getDriver(): string {
        return self::$driver;
    }

    private static function initializeMysql(PDO $pdo): void {
        $schemaFile = __DIR__ . '/../database/schema.sql';
        $seedFile = __DIR__ . '/../database/seed.sql';
        if (file_exists($schemaFile)) {
            $pdo->exec(file_get_contents($schemaFile));
        }
        if (file_exists($seedFile)) {
            $pdo->exec(file_get_contents($seedFile));
        }
    }

    private static function initializeSqlite(PDO $pdo): void {
        $ddl = "
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            role TEXT NOT NULL DEFAULT 'student',
            job_title TEXT DEFAULT 'Asistente Administrativo',
            department TEXT DEFAULT 'Administración y Finanzas',
            avatar TEXT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS courses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            slug TEXT NOT NULL UNIQUE,
            title TEXT NOT NULL,
            subtitle TEXT NOT NULL,
            institution TEXT NOT NULL DEFAULT 'Marketing Alterno Perú',
            edition TEXT NOT NULL DEFAULT 'Edición 2026',
            duration_hours INTEGER NOT NULL DEFAULT 20,
            practical_pct INTEGER NOT NULL DEFAULT 70,
            theoretical_pct INTEGER NOT NULL DEFAULT 30,
            target_profile TEXT NOT NULL,
            main_objective TEXT NOT NULL,
            status TEXT DEFAULT 'active',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS modules (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            course_id INTEGER NOT NULL,
            module_number INTEGER NOT NULL,
            title TEXT NOT NULL,
            duration_hours INTEGER NOT NULL,
            focus TEXT NOT NULL,
            summary TEXT,
            order_index INTEGER NOT NULL DEFAULT 1,
            FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS lessons (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            module_id INTEGER NOT NULL,
            lesson_number INTEGER NOT NULL,
            title TEXT NOT NULL,
            duration_minutes INTEGER NOT NULL DEFAULT 45,
            summary TEXT,
            content_markdown TEXT NOT NULL,
            video_url TEXT NULL,
            exercise_prompt TEXT NULL,
            privacy_level TEXT DEFAULT 'green',
            order_index INTEGER NOT NULL DEFAULT 1,
            FOREIGN KEY (module_id) REFERENCES modules(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS master_prompts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            code TEXT NOT NULL UNIQUE,
            title TEXT NOT NULL,
            category TEXT NOT NULL,
            target_role TEXT NOT NULL,
            context_desc TEXT NOT NULL,
            task_desc TEXT NOT NULL,
            restrictions TEXT,
            format_structure TEXT NOT NULL,
            verification_guide TEXT,
            full_prompt_template TEXT NOT NULL,
            example_input TEXT,
            example_output TEXT,
            icon_name TEXT DEFAULT 'Sparkles',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS practice_tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            task_code TEXT NOT NULL UNIQUE,
            module_id INTEGER NOT NULL,
            task_number INTEGER NOT NULL,
            title TEXT NOT NULL,
            exercise_detail TEXT NOT NULL,
            validation_control TEXT NOT NULL,
            is_final_challenge INTEGER NOT NULL DEFAULT 0,
            required_inputs_json TEXT,
            FOREIGN KEY (module_id) REFERENCES modules(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS submissions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            practice_task_id INTEGER NOT NULL,
            submission_text TEXT,
            file_attachment_path TEXT NULL,
            file_attachment_name TEXT NULL,
            participant_position TEXT NULL,
            selected_task TEXT NULL,
            time_before_mins INTEGER NULL,
            time_after_mins INTEGER NULL,
            net_savings_pct REAL NULL,
            prompt_used TEXT NULL,
            human_checkpoints TEXT NULL,
            status TEXT DEFAULT 'submitted',
            submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (practice_task_id) REFERENCES practice_tasks(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS evaluations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            submission_id INTEGER NOT NULL UNIQUE,
            tutor_id INTEGER NOT NULL,
            score_security INTEGER NOT NULL DEFAULT 100,
            score_prompt_structure INTEGER NOT NULL DEFAULT 100,
            score_human_verification INTEGER NOT NULL DEFAULT 100,
            score_impact_measurement INTEGER NOT NULL DEFAULT 100,
            final_grade REAL NOT NULL DEFAULT 20.00,
            feedback_general TEXT,
            feedback_security TEXT,
            feedback_prompt TEXT,
            feedback_verification TEXT,
            feedback_impact TEXT,
            status TEXT DEFAULT 'approved',
            evaluated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (submission_id) REFERENCES submissions(id) ON DELETE CASCADE,
            FOREIGN KEY (tutor_id) REFERENCES users(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS student_lesson_progress (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            lesson_id INTEGER NOT NULL,
            completed INTEGER DEFAULT 0,
            completed_at DATETIME NULL,
            UNIQUE (user_id, lesson_id),
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS certificates (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            certificate_code TEXT NOT NULL UNIQUE,
            user_id INTEGER NOT NULL,
            course_id INTEGER NOT NULL,
            student_name TEXT NOT NULL,
            course_title TEXT NOT NULL,
            total_hours INTEGER NOT NULL DEFAULT 20,
            final_average_grade REAL NOT NULL,
            total_saved_hours_weekly REAL DEFAULT 0.00,
            issue_date DATE NOT NULL,
            qr_verify_url TEXT NULL,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
        );
        ";

        $pdo->exec($ddl);

        // Check if users table is populated
        $count = (int)$pdo->query("SELECT COUNT(*) FROM users")->fetchColumn();
        if ($count === 0) {
            require_once __DIR__ . '/../database/seeder.php';
            Seeder::run($pdo);
        }
    }
}

<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../helpers/Auth.php';

class CourseController {
    public static function getCourse(): void {
        $pdo = Database::getConnection();
        $stmt = $pdo->query("SELECT * FROM courses WHERE id = 1 LIMIT 1");
        $course = $stmt->fetch();

        if (!$course) {
            Response::error('Curso no encontrado', 404);
        }

        // Add overall statistics
        $user = Auth::getCurrentUser();
        $userId = $user['id'] ?? 1;

        $totalLessons = (int)$pdo->query("SELECT COUNT(*) FROM lessons")->fetchColumn();
        $stmtCompleted = $pdo->prepare("SELECT COUNT(*) FROM student_lesson_progress WHERE user_id = ? AND completed = 1");
        $stmtCompleted->execute([$userId]);
        $completedLessons = (int)$stmtCompleted->fetchColumn();

        $progressPct = $totalLessons > 0 ? round(($completedLessons / $totalLessons) * 100, 1) : 0;

        $course['total_lessons'] = $totalLessons;
        $course['completed_lessons'] = $completedLessons;
        $course['progress_pct'] = $progressPct;

        Response::success($course);
    }

    public static function listModules(): void {
        $pdo = Database::getConnection();
        $user = Auth::getCurrentUser();
        $userId = $user['id'] ?? 1;

        $stmt = $pdo->query("SELECT * FROM modules WHERE course_id = 1 ORDER BY order_index ASC");
        $modules = $stmt->fetchAll();

        foreach ($modules as &$mod) {
            $modId = $mod['id'];
            // Get lessons count
            $stmtL = $pdo->prepare("SELECT COUNT(*) FROM lessons WHERE module_id = ?");
            $stmtL->execute([$modId]);
            $mod['lessons_count'] = (int)$stmtL->fetchColumn();

            // Completed count
            $stmtComp = $pdo->prepare("
                SELECT COUNT(slp.id) 
                FROM student_lesson_progress slp
                JOIN lessons l ON l.id = slp.lesson_id
                WHERE slp.user_id = ? AND l.module_id = ? AND slp.completed = 1
            ");
            $stmtComp->execute([$userId, $modId]);
            $mod['completed_lessons_count'] = (int)$stmtComp->fetchColumn();

            $mod['is_completed'] = ($mod['lessons_count'] > 0 && $mod['completed_lessons_count'] >= $mod['lessons_count']);

            // Get practice tasks for this module
            $stmtTasks = $pdo->prepare("SELECT id, task_code, title, is_final_challenge FROM practice_tasks WHERE module_id = ?");
            $stmtTasks->execute([$modId]);
            $mod['practice_tasks'] = $stmtTasks->fetchAll();
        }

        Response::success($modules);
    }

    public static function getModuleDetail(int $moduleId): void {
        $pdo = Database::getConnection();
        $user = Auth::getCurrentUser();
        $userId = $user['id'] ?? 1;

        $stmt = $pdo->prepare("SELECT * FROM modules WHERE id = ?");
        $stmt->execute([$moduleId]);
        $module = $stmt->fetch();

        if (!$module) {
            Response::error('Módulo no encontrado', 404);
        }

        // Get lessons with progress
        $stmtL = $pdo->prepare("
            SELECT l.*, COALESCE(slp.completed, 0) as is_completed, slp.completed_at
            FROM lessons l
            LEFT JOIN student_lesson_progress slp ON slp.lesson_id = l.id AND slp.user_id = ?
            WHERE l.module_id = ?
            ORDER BY l.order_index ASC
        ");
        $stmtL->execute([$userId, $moduleId]);
        $module['lessons'] = $stmtL->fetchAll();

        // Get practice tasks
        $stmtT = $pdo->prepare("SELECT * FROM practice_tasks WHERE module_id = ? ORDER BY task_number ASC");
        $stmtT->execute([$moduleId]);
        $module['practice_tasks'] = $stmtT->fetchAll();

        Response::success($module);
    }

    public static function getLesson(int $lessonId): void {
        $pdo = Database::getConnection();
        $user = Auth::getCurrentUser();
        $userId = $user['id'] ?? 1;

        $stmt = $pdo->prepare("
            SELECT l.*, m.title as module_title, m.module_number,
                   COALESCE(slp.completed, 0) as is_completed, slp.completed_at
            FROM lessons l
            JOIN modules m ON m.id = l.module_id
            LEFT JOIN student_lesson_progress slp ON slp.lesson_id = l.id AND slp.user_id = ?
            WHERE l.id = ?
        ");
        $stmt->execute([$userId, $lessonId]);
        $lesson = $stmt->fetch();

        if (!$lesson) {
            Response::error('Lección no encontrada', 404);
        }

        // Previous and next lessons
        $stmtPrev = $pdo->prepare("SELECT id, title FROM lessons WHERE id < ? ORDER BY id DESC LIMIT 1");
        $stmtPrev->execute([$lessonId]);
        $lesson['previous_lesson'] = $stmtPrev->fetch() ?: null;

        $stmtNext = $pdo->prepare("SELECT id, title FROM lessons WHERE id > ? ORDER BY id ASC LIMIT 1");
        $stmtNext->execute([$lessonId]);
        $lesson['next_lesson'] = $stmtNext->fetch() ?: null;

        Response::success($lesson);
    }

    public static function toggleLessonProgress(int $lessonId): void {
        $pdo = Database::getConnection();
        $user = Auth::getCurrentUser();
        $userId = $user['id'] ?? 1;

        $stmt = $pdo->prepare("SELECT completed FROM student_lesson_progress WHERE user_id = ? AND lesson_id = ?");
        $stmt->execute([$userId, $lessonId]);
        $row = $stmt->fetch();

        $newStatus = ($row && $row['completed'] == 1) ? 0 : 1;
        $now = $newStatus ? date('Y-m-d H:i:s') : null;

        if ($row) {
            $update = $pdo->prepare("UPDATE student_lesson_progress SET completed = ?, completed_at = ? WHERE user_id = ? AND lesson_id = ?");
            $update->execute([$newStatus, $now, $userId, $lessonId]);
        } else {
            $insert = $pdo->prepare("INSERT INTO student_lesson_progress (user_id, lesson_id, completed, completed_at) VALUES (?, ?, ?, ?)");
            $insert->execute([$userId, $lessonId, $newStatus, $now]);
        }

        Response::success([
            'lesson_id' => $lessonId,
            'is_completed' => (bool)$newStatus,
            'completed_at' => $now
        ], $newStatus ? 'Lección marcada como completada' : 'Lección desmarcada');
    }

    public static function listPrompts(): void {
        $pdo = Database::getConnection();
        $stmt = $pdo->query("SELECT * FROM master_prompts ORDER BY id ASC");
        $prompts = $stmt->fetchAll();
        Response::success($prompts);
    }

    public static function listPractices(): void {
        $pdo = Database::getConnection();
        $user = Auth::getCurrentUser();
        $userId = $user['id'] ?? 1;

        $stmt = $pdo->query("
            SELECT pt.*, m.title as module_title, m.module_number,
                   s.id as submission_id, s.status as submission_status, s.submitted_at, s.net_savings_pct,
                   e.final_grade, e.evaluated_at
            FROM practice_tasks pt
            JOIN modules m ON m.id = pt.module_id
            LEFT JOIN submissions s ON s.practice_task_id = pt.id AND s.user_id = {$userId}
            LEFT JOIN evaluations e ON e.submission_id = s.id
            ORDER BY pt.is_final_challenge ASC, pt.task_number ASC
        ");
        $practices = $stmt->fetchAll();
        Response::success($practices);
    }
}

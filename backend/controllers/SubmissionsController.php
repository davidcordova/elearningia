<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../helpers/Auth.php';

class SubmissionsController {
    public static function listSubmissions(): void {
        $pdo = Database::getConnection();
        $user = Auth::getCurrentUser();
        $userId = $user['id'] ?? 1;
        $role = $user['role'] ?? 'student';

        if ($role === 'student') {
            $stmt = $pdo->prepare("
                SELECT s.*, pt.task_code, pt.title as task_title, pt.is_final_challenge,
                       e.final_grade, e.score_security, e.score_prompt_structure, e.score_human_verification, e.score_impact_measurement,
                       e.feedback_general, e.evaluated_at
                FROM submissions s
                JOIN practice_tasks pt ON pt.id = s.practice_task_id
                LEFT JOIN evaluations e ON e.submission_id = s.id
                WHERE s.user_id = ?
                ORDER BY s.submitted_at DESC
            ");
            $stmt->execute([$userId]);
        } else {
            // Tutor or Admin sees all
            $stmt = $pdo->query("
                SELECT s.*, u.name as student_name, u.email as student_email, u.job_title as student_job, u.avatar as student_avatar,
                       pt.task_code, pt.title as task_title, pt.is_final_challenge,
                       e.final_grade, e.evaluated_at
                FROM submissions s
                JOIN users u ON u.id = s.user_id
                JOIN practice_tasks pt ON pt.id = s.practice_task_id
                LEFT JOIN evaluations e ON e.submission_id = s.id
                ORDER BY (s.status = 'submitted') DESC, s.submitted_at DESC
            ");
        }

        $submissions = $stmt->fetchAll();
        Response::success($submissions);
    }

    public static function getSubmission(int $id): void {
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("
            SELECT s.*, u.name as student_name, u.email as student_email, u.job_title as student_job, u.avatar as student_avatar,
                   pt.task_code, pt.title as task_title, pt.exercise_detail, pt.validation_control, pt.is_final_challenge,
                   e.id as evaluation_id, e.tutor_id, e.score_security, e.score_prompt_structure, 
                   e.score_human_verification, e.score_impact_measurement, e.final_grade,
                   e.feedback_general, e.feedback_security, e.feedback_prompt, e.feedback_verification, e.feedback_impact,
                   e.evaluated_at,
                   t.name as tutor_name
            FROM submissions s
            JOIN users u ON u.id = s.user_id
            JOIN practice_tasks pt ON pt.id = s.practice_task_id
            LEFT JOIN evaluations e ON e.submission_id = s.id
            LEFT JOIN users t ON t.id = e.tutor_id
            WHERE s.id = ?
        ");
        $stmt->execute([$id]);
        $submission = $stmt->fetch();

        if (!$submission) {
            Response::error('Entrega no encontrada', 404);
        }

        Response::success($submission);
    }

    public static function createOrUpdateSubmission(): void {
        $pdo = Database::getConnection();
        $user = Auth::getCurrentUser();
        $userId = $user['id'] ?? 1;

        $input = Response::getJsonInput();
        $practiceTaskId = (int)($input['practice_task_id'] ?? 0);
        $submissionText = trim($input['submission_text'] ?? '');
        $fileAttachmentPath = trim($input['file_attachment_path'] ?? '');
        $fileAttachmentName = trim($input['file_attachment_name'] ?? '');

        // Reto Final fields
        $participantPosition = trim($input['participant_position'] ?? ($user['job_title'] ?? ''));
        $selectedTask = trim($input['selected_task'] ?? '');
        $timeBeforeMins = isset($input['time_before_mins']) && is_numeric($input['time_before_mins']) ? (int)$input['time_before_mins'] : null;
        $timeAfterMins = isset($input['time_after_mins']) && is_numeric($input['time_after_mins']) ? (int)$input['time_after_mins'] : null;
        $promptUsed = trim($input['prompt_used'] ?? '');
        $humanCheckpoints = trim($input['human_checkpoints'] ?? '');

        // Calculate net savings %
        $netSavingsPct = null;
        if ($timeBeforeMins !== null && $timeAfterMins !== null && $timeBeforeMins > 0) {
            $diff = $timeBeforeMins - $timeAfterMins;
            $netSavingsPct = round(($diff / $timeBeforeMins) * 100, 2);
        }

        if ($practiceTaskId <= 0) {
            Response::error('La práctica seleccionada es requerida', 422);
        }

        // Check if existing submission
        $stmt = $pdo->prepare("SELECT id FROM submissions WHERE user_id = ? AND practice_task_id = ?");
        $stmt->execute([$userId, $practiceTaskId]);
        $existing = $stmt->fetch();

        if ($existing) {
            $subId = $existing['id'];
            $update = $pdo->prepare("
                UPDATE submissions SET
                    submission_text = ?,
                    file_attachment_path = CASE WHEN ? != '' THEN ? ELSE file_attachment_path END,
                    file_attachment_name = CASE WHEN ? != '' THEN ? ELSE file_attachment_name END,
                    participant_position = ?,
                    selected_task = ?,
                    time_before_mins = ?,
                    time_after_mins = ?,
                    net_savings_pct = ?,
                    prompt_used = ?,
                    human_checkpoints = ?,
                    status = 'submitted',
                    updated_at = CURRENT_TIMESTAMP
                WHERE id = ?
            ");
            $update->execute([
                $submissionText,
                $fileAttachmentPath, $fileAttachmentPath,
                $fileAttachmentName, $fileAttachmentName,
                $participantPosition,
                $selectedTask,
                $timeBeforeMins,
                $timeAfterMins,
                $netSavingsPct,
                $promptUsed,
                $humanCheckpoints,
                $subId
            ]);
            
            Response::success(['submission_id' => $subId], 'Entrega actualizada con éxito');
        } else {
            $insert = $pdo->prepare("
                INSERT INTO submissions (
                    user_id, practice_task_id, submission_text, file_attachment_path, file_attachment_name,
                    participant_position, selected_task, time_before_mins, time_after_mins, net_savings_pct,
                    prompt_used, human_checkpoints, status, submitted_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'submitted', CURRENT_TIMESTAMP)
            ");
            $insert->execute([
                $userId,
                $practiceTaskId,
                $submissionText,
                $fileAttachmentPath ?: null,
                $fileAttachmentName ?: null,
                $participantPosition,
                $selectedTask,
                $timeBeforeMins,
                $timeAfterMins,
                $netSavingsPct,
                $promptUsed,
                $humanCheckpoints
            ]);

            $subId = (int)$pdo->lastInsertId();
            Response::success(['submission_id' => $subId], 'Actividad enviada con éxito para evaluación');
        }
    }

    public static function uploadFile(): void {
        if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
            Response::error('No se ha recibido ningún archivo válido', 400);
        }

        $file = $_FILES['file'];
        $uploadDir = __DIR__ . '/../uploads/';
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }

        $filename = basename($file['name']);
        $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
        $allowed = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'txt', 'png', 'jpg', 'jpeg', 'zip'];

        if (!in_array($ext, $allowed)) {
            Response::error('Tipo de archivo no permitido. Formatos aceptados: PDF, Word, Excel, Texto, Imagen, ZIP', 422);
        }

        $safeName = uniqid('delivery_') . '.' . $ext;
        $targetPath = $uploadDir . $safeName;

        if (move_uploaded_file($file['tmp_name'], $targetPath)) {
            Response::success([
                'file_path' => '/uploads/' . $safeName,
                'file_name' => $filename,
                'file_size' => $file['size']
            ], 'Archivo subido correctamente');
        } else {
            Response::error('Error al guardar el archivo en el servidor', 500);
        }
    }
}

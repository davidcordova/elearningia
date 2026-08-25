<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../helpers/Auth.php';

class GradingController {
    public static function listPending(): void {
        $pdo = Database::getConnection();
        $stmt = $pdo->query("
            SELECT s.*, u.name as student_name, u.email as student_email, u.job_title as student_job, u.avatar as student_avatar,
                   pt.task_code, pt.title as task_title, pt.is_final_challenge, pt.validation_control
            FROM submissions s
            JOIN users u ON u.id = s.user_id
            JOIN practice_tasks pt ON pt.id = s.practice_task_id
            WHERE s.status = 'submitted'
            ORDER BY pt.is_final_challenge DESC, s.submitted_at ASC
        ");
        $pending = $stmt->fetchAll();
        Response::success($pending);
    }

    public static function evaluateSubmission(): void {
        $pdo = Database::getConnection();
        $user = Auth::getCurrentUser();
        $tutorId = $user['id'] ?? 4;

        $input = Response::getJsonInput();
        $submissionId = (int)($input['submission_id'] ?? 0);
        
        $scoreSecurity = (int)($input['score_security'] ?? 100);
        $scorePrompt = (int)($input['score_prompt_structure'] ?? 100);
        $scoreVerification = (int)($input['score_human_verification'] ?? 100);
        $scoreImpact = (int)($input['score_impact_measurement'] ?? 100);

        $feedbackGeneral = trim($input['feedback_general'] ?? '');
        $feedbackSecurity = trim($input['feedback_security'] ?? '');
        $feedbackPrompt = trim($input['feedback_prompt'] ?? '');
        $feedbackVerification = trim($input['feedback_verification'] ?? '');
        $feedbackImpact = trim($input['feedback_impact'] ?? '');
        $statusDecision = trim($input['status'] ?? 'approved'); // approved | revision_required

        if ($submissionId <= 0) {
            Response::error('ID de entrega inválido', 422);
        }

        // Validate submission exists
        $stmt = $pdo->prepare("
            SELECT s.*, u.name as student_name, u.email as student_email, pt.is_final_challenge, pt.title as task_title
            FROM submissions s
            JOIN users u ON u.id = s.user_id
            JOIN practice_tasks pt ON pt.id = s.practice_task_id
            WHERE s.id = ?
        ");
        $stmt->execute([$submissionId]);
        $sub = $stmt->fetch();

        if (!$sub) {
            Response::error('Entrega no encontrada', 404);
        }

        // Calculate Final Grade on scale 0-20
        $avgPct = ($scoreSecurity + $scorePrompt + $scoreVerification + $scoreImpact) / 4.0;
        $finalGrade = round(($avgPct / 100.0) * 20.0, 1);

        // Check if evaluation already exists
        $stmtEval = $pdo->prepare("SELECT id FROM evaluations WHERE submission_id = ?");
        $stmtEval->execute([$submissionId]);
        $existingEval = $stmtEval->fetch();

        if ($existingEval) {
            $evalId = $existingEval['id'];
            $update = $pdo->prepare("
                UPDATE evaluations SET
                    tutor_id = ?,
                    score_security = ?,
                    score_prompt_structure = ?,
                    score_human_verification = ?,
                    score_impact_measurement = ?,
                    final_grade = ?,
                    feedback_general = ?,
                    feedback_security = ?,
                    feedback_prompt = ?,
                    feedback_verification = ?,
                    feedback_impact = ?,
                    status = ?,
                    evaluated_at = CURRENT_TIMESTAMP
                WHERE id = ?
            ");
            $update->execute([
                $tutorId,
                $scoreSecurity,
                $scorePrompt,
                $scoreVerification,
                $scoreImpact,
                $finalGrade,
                $feedbackGeneral,
                $feedbackSecurity,
                $feedbackPrompt,
                $feedbackVerification,
                $feedbackImpact,
                $statusDecision,
                $evalId
            ]);
        } else {
            $insert = $pdo->prepare("
                INSERT INTO evaluations (
                    submission_id, tutor_id,
                    score_security, score_prompt_structure, score_human_verification, score_impact_measurement,
                    final_grade, feedback_general, feedback_security, feedback_prompt, feedback_verification, feedback_impact,
                    status, evaluated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
            ");
            $insert->execute([
                $submissionId,
                $tutorId,
                $scoreSecurity,
                $scorePrompt,
                $scoreVerification,
                $scoreImpact,
                $finalGrade,
                $feedbackGeneral,
                $feedbackSecurity,
                $feedbackPrompt,
                $feedbackVerification,
                $feedbackImpact,
                $statusDecision
            ]);
            $evalId = (int)$pdo->lastInsertId();
        }

        // Update submission status
        $newSubStatus = ($statusDecision === 'approved') ? 'graded' : 'needs_revision';
        $upSub = $pdo->prepare("UPDATE submissions SET status = ? WHERE id = ?");
        $upSub->execute([$newSubStatus, $submissionId]);

        // If approved and final challenge, issue certificate
        $studentId = (int)$sub['user_id'];
        $certificateCode = null;
        if ($sub['is_final_challenge'] && $finalGrade >= 14.0 && $statusDecision === 'approved') {
            $stmtCert = $pdo->prepare("SELECT certificate_code FROM certificates WHERE user_id = ? AND course_id = 1");
            $stmtCert->execute([$studentId]);
            $cert = $stmtCert->fetch();

            if (!$cert) {
                $code = 'CERT-MAP-' . date('Y') . '-' . str_pad((string)$studentId, 4, '0', STR_PAD_LEFT);
                $savedHours = 0.0;
                if (!empty($sub['time_before_mins']) && !empty($sub['time_after_mins'])) {
                    $savedHours = round(($sub['time_before_mins'] - $sub['time_after_mins']) / 60.0, 2);
                }

                $insCert = $pdo->prepare("
                    INSERT INTO certificates (
                        certificate_code, user_id, course_id, student_name, course_title,
                        total_hours, final_average_grade, total_saved_hours_weekly, issue_date, qr_verify_url
                    ) VALUES (?, ?, 1, ?, 'IA PARA LA GESTIÓN ADMINISTRATIVA', 20, ?, ?, CURRENT_DATE, ?)
                ");
                $verifyUrl = "https://mktalterno.pe/certificados/{$code}";
                $insCert->execute([
                    $code,
                    $studentId,
                    $sub['student_name'],
                    $finalGrade,
                    $savedHours,
                    $verifyUrl
                ]);
                $certificateCode = $code;
            } else {
                $certificateCode = $cert['certificate_code'];
            }
        }

        Response::success([
            'evaluation_id' => $evalId,
            'final_grade' => $finalGrade,
            'status' => $statusDecision,
            'certificate_code' => $certificateCode
        ], 'Evaluación registrada con la rúbrica oficial con éxito');
    }
}

<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../helpers/Auth.php';

class CertificateController {
    public static function getMyCertificates(): void {
        $pdo = Database::getConnection();
        $user = Auth::getCurrentUser();
        $userId = $user['id'] ?? 1;

        $stmt = $pdo->prepare("
            SELECT c.*, co.title as course_title, co.subtitle, co.institution, co.edition
            FROM certificates c
            JOIN courses co ON co.id = c.course_id
            WHERE c.user_id = ?
            ORDER BY c.issue_date DESC
        ");
        $stmt->execute([$userId]);
        $certs = $stmt->fetchAll();
        Response::success($certs);
    }

    public static function verifyCertificate(string $code): void {
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("
            SELECT c.*, co.title as course_title, co.subtitle, co.institution, co.edition, co.duration_hours,
                   u.name as student_name, u.job_title, u.department
            FROM certificates c
            JOIN courses co ON co.id = c.course_id
            JOIN users u ON u.id = c.user_id
            WHERE c.certificate_code = ?
        ");
        $stmt->execute([$code]);
        $cert = $stmt->fetch();

        if (!$cert) {
            Response::error('Certificado no válido o no encontrado en el registro oficial', 404);
        }

        Response::success($cert);
    }
}

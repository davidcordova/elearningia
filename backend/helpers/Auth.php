<?php
/**
 * Authentication and Session Helper
 */

require_once __DIR__ . '/../config/database.php';

class Auth {
    public static function getCurrentUser(): ?array {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? '';
        
        $userId = null;
        if (preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
            $token = trim($matches[1]);
            // For simple token: base64_encode("user_{id}_{email}") or integer ID
            if (is_numeric($token)) {
                $userId = (int)$token;
            } else {
                $decoded = base64_decode($token);
                if ($decoded && preg_match('/user_(\d+)_/i', $decoded, $m)) {
                    $userId = (int)$m[1];
                }
            }
        }

        // Default to student 1 (Ana Morales) if no token provided during testing
        if (!$userId) {
            $userId = 1;
        }

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("SELECT id, name, email, role, job_title, department, avatar, created_at FROM users WHERE id = ?");
        $stmt->execute([$userId]);
        $user = $stmt->fetch();

        return $user ?: null;
    }

    public static function generateToken(array $user): string {
        return base64_encode("user_{$user['id']}_{$user['email']}_" . time());
    }
}

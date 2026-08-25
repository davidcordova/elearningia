<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../helpers/Auth.php';

class AuthController {
    public static function login(): void {
        $input = Response::getJsonInput();
        $email = trim($input['email'] ?? '');
        $password = trim($input['password'] ?? '');

        if (empty($email)) {
            Response::error('El correo electrónico es requerido', 422);
        }

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("SELECT id, name, email, password_hash, role, job_title, department, avatar FROM users WHERE email = ?");
        $stmt->execute([$email]);
        $user = $stmt->fetch();

        if (!$user) {
            Response::error('Credenciales incorrectas', 401);
        }

        // For demo convenience, allow 'secret123' or password_verify
        if ($password !== 'secret123' && !password_verify($password, $user['password_hash'])) {
            Response::error('Contraseña incorrecta', 401);
        }

        unset($user['password_hash']);
        $token = Auth::generateToken($user);

        Response::success([
            'user' => $user,
            'token' => $token
        ], 'Inicio de sesión exitoso');
    }

    public static function me(): void {
        $user = Auth::getCurrentUser();
        if (!$user) {
            Response::error('No autenticado', 401);
        }
        Response::success($user);
    }

    public static function listUsers(): void {
        $pdo = Database::getConnection();
        $stmt = $pdo->query("SELECT id, name, email, role, job_title, department, avatar FROM users ORDER BY role DESC, id ASC");
        $users = $stmt->fetchAll();
        Response::success($users);
    }

    public static function switchUser(): void {
        $input = Response::getJsonInput();
        $userId = (int)($input['user_id'] ?? 0);

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("SELECT id, name, email, role, job_title, department, avatar FROM users WHERE id = ?");
        $stmt->execute([$userId]);
        $user = $stmt->fetch();

        if (!$user) {
            Response::error('Usuario no encontrado', 404);
        }

        $token = Auth::generateToken($user);
        Response::success([
            'user' => $user,
            'token' => $token
        ], 'Usuario cambiado exitosamente para testing');
    }

    public static function register(): void {
        $input = Response::getJsonInput();
        $name = trim($input['name'] ?? '');
        $email = trim($input['email'] ?? '');
        $password = trim($input['password'] ?? '');
        $jobTitle = trim($input['job_title'] ?? 'Asistente Administrativo');
        $department = trim($input['department'] ?? 'Administración');
        $role = trim($input['role'] ?? 'student');
        $avatar = trim($input['avatar'] ?? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80');

        if (empty($name) || empty($email) || empty($password)) {
            Response::error('Nombre, correo electrónico y contraseña son requeridos', 422);
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            Response::error('Formato de correo electrónico inválido', 422);
        }

        $pdo = Database::getConnection();

        // Check if email already registered
        $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
        $stmt->execute([$email]);
        if ($stmt->fetch()) {
            Response::error('El correo electrónico ya se encuentra registrado', 409);
        }

        $passwordHash = password_hash($password, PASSWORD_BCRYPT);

        $stmt = $pdo->prepare("INSERT INTO users (name, email, password_hash, role, job_title, department, avatar) VALUES (?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([$name, $email, $passwordHash, $role, $jobTitle, $department, $avatar]);
        $newUserId = (int)$pdo->lastInsertId();

        $newUser = [
            'id' => $newUserId,
            'name' => $name,
            'email' => $email,
            'role' => $role,
            'job_title' => $jobTitle,
            'department' => $department,
            'avatar' => $avatar
        ];

        $token = Auth::generateToken($newUser);

        Response::success([
            'user' => $newUser,
            'token' => $token
        ], 'Registro exitoso e inicio de sesión automático', 201);
    }

    public static function updateProfile(): void {
        $currentUser = Auth::getCurrentUser();
        if (!$currentUser) {
            Response::error('No autenticado', 401);
        }

        $input = Response::getJsonInput();
        $name = trim($input['name'] ?? $currentUser['name']);
        $jobTitle = trim($input['job_title'] ?? $currentUser['job_title']);
        $department = trim($input['department'] ?? $currentUser['department']);
        $avatar = trim($input['avatar'] ?? $currentUser['avatar']);
        $password = trim($input['password'] ?? '');

        $pdo = Database::getConnection();

        if (!empty($password)) {
            $passwordHash = password_hash($password, PASSWORD_BCRYPT);
            $stmt = $pdo->prepare("UPDATE users SET name = ?, job_title = ?, department = ?, avatar = ?, password_hash = ? WHERE id = ?");
            $stmt->execute([$name, $jobTitle, $department, $avatar, $passwordHash, $currentUser['id']]);
        } else {
            $stmt = $pdo->prepare("UPDATE users SET name = ?, job_title = ?, department = ?, avatar = ? WHERE id = ?");
            $stmt->execute([$name, $jobTitle, $department, $avatar, $currentUser['id']]);
        }

        // Fetch updated
        $stmt = $pdo->prepare("SELECT id, name, email, role, job_title, department, avatar FROM users WHERE id = ?");
        $stmt->execute([$currentUser['id']]);
        $updatedUser = $stmt->fetch();

        Response::success($updatedUser, 'Perfil actualizado correctamente');
    }
}


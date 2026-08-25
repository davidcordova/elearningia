<?php
/**
 * REST API Front Controller & Router
 * E-Learning IA para la Gestión Administrativa
 */

// Enable CORS Headers
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../controllers/AuthController.php';
require_once __DIR__ . '/../controllers/CourseController.php';
require_once __DIR__ . '/../controllers/SubmissionsController.php';
require_once __DIR__ . '/../controllers/GradingController.php';
require_once __DIR__ . '/../controllers/AnalyticsController.php';
require_once __DIR__ . '/../controllers/AnalyticsController.php';
require_once __DIR__ . '/../controllers/CertificateController.php';
require_once __DIR__ . '/../controllers/AdminController.php';

$method = $_SERVER['REQUEST_METHOD'];
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Remove leading /backend/api or /api
$path = preg_replace('#^(/backend)?/api#', '', $uri);
$path = trim($path, '/');

try {
    // 1. Auth Endpoints
    if ($path === 'auth/login' && $method === 'POST') {
        AuthController::login();
    } elseif ($path === 'auth/register' && $method === 'POST') {
        AuthController::register();
    } elseif ($path === 'auth/me' && $method === 'GET') {
        AuthController::me();
    } elseif ($path === 'auth/profile' && ($method === 'PUT' || $method === 'POST')) {
        AuthController::updateProfile();
    } elseif ($path === 'auth/users' && $method === 'GET') {
        AuthController::listUsers();
    } elseif ($path === 'auth/switch' && $method === 'POST') {
        AuthController::switchUser();
    }

    // 1B. Admin Endpoints
    elseif ($path === 'admin/stats' && $method === 'GET') {
        AdminController::getPlatformStats();
    } elseif ($path === 'admin/users' && $method === 'POST') {
        AdminController::createUser();
    } elseif (preg_match('#^admin/users/(\d+)$#', $path, $m) && ($method === 'PUT' || $method === 'POST')) {
        AdminController::updateUser((int)$m[1]);
    } elseif (preg_match('#^admin/users/(\d+)$#', $path, $m) && $method === 'DELETE') {
        AdminController::deleteUser((int)$m[1]);
    }

    // 2. Course & Modules Endpoints
    elseif ($path === 'course' && $method === 'GET') {
        CourseController::getCourse();
    } elseif ($path === 'modules' && $method === 'GET') {
        CourseController::listModules();
    } elseif (preg_match('#^modules/(\d+)$#', $path, $m) && $method === 'GET') {
        CourseController::getModuleDetail((int)$m[1]);
    } elseif (preg_match('#^lessons/(\d+)$#', $path, $m) && $method === 'GET') {
        CourseController::getLesson((int)$m[1]);
    } elseif (preg_match('#^lessons/(\d+)/progress$#', $path, $m) && $method === 'POST') {
        CourseController::toggleLessonProgress((int)$m[1]);
    } elseif ($path === 'prompts' && $method === 'GET') {
        CourseController::listPrompts();
    } elseif ($path === 'practices' && $method === 'GET') {
        CourseController::listPractices();
    }

    // 3. Submissions Endpoints
    elseif ($path === 'submissions' && $method === 'GET') {
        SubmissionsController::listSubmissions();
    } elseif (preg_match('#^submissions/(\d+)$#', $path, $m) && $method === 'GET') {
        SubmissionsController::getSubmission((int)$m[1]);
    } elseif ($path === 'submissions' && $method === 'POST') {
        SubmissionsController::createOrUpdateSubmission();
    } elseif ($path === 'submissions/upload' && $method === 'POST') {
        SubmissionsController::uploadFile();
    }

    // 4. Grading Endpoints (Tutor)
    elseif ($path === 'grading/pending' && $method === 'GET') {
        GradingController::listPending();
    } elseif ($path === 'grading/evaluate' && $method === 'POST') {
        GradingController::evaluateSubmission();
    }

    // 5. Analytics Endpoints
    elseif ($path === 'analytics/dashboard' && $method === 'GET') {
        AnalyticsController::getDashboardStats();
    }

    // 6. Certificate Endpoints
    elseif ($path === 'certificates/my' && $method === 'GET') {
        CertificateController::getMyCertificates();
    } elseif (preg_match('#^certificates/([A-Za-z0-9-]+)$#', $path, $m) && $method === 'GET') {
        CertificateController::verifyCertificate($m[1]);
    }

    // Health check endpoint
    elseif ($path === 'health' || $path === '') {
        Response::success([
            'status' => 'online',
            'system' => 'IA para la Gestión Administrativa API',
            'edition' => '2026',
            'server_time' => date('c'),
            'db_driver' => Database::getDriver()
        ], 'API backend operativa');
    }

    else {
        Response::error("Ruta no encontrada: [{$method}] /api/{$path}", 404);
    }
} catch (Throwable $t) {
    Response::error("Error interno del servidor: " . $t->getMessage(), 500, [
        'file' => $t->getFile(),
        'line' => $t->getLine()
    ]);
}

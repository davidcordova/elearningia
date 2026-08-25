<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/Response.php';

class AnalyticsController {
    public static function getDashboardStats(): void {
        $pdo = Database::getConnection();

        // 1. Overall student counts
        $totalStudents = (int)$pdo->query("SELECT COUNT(*) FROM users WHERE role = 'student'")->fetchColumn();
        $totalSubmissions = (int)$pdo->query("SELECT COUNT(*) FROM submissions")->fetchColumn();
        $pendingSubmissions = (int)$pdo->query("SELECT COUNT(*) FROM submissions WHERE status = 'submitted'")->fetchColumn();
        $gradedSubmissions = (int)$pdo->query("SELECT COUNT(*) FROM submissions WHERE status = 'graded'")->fetchColumn();
        $totalCertificates = (int)$pdo->query("SELECT COUNT(*) FROM certificates")->fetchColumn();

        // 2. Average Grade
        $avgGrade = (float)$pdo->query("SELECT COALESCE(AVG(final_grade), 0) FROM evaluations WHERE status = 'approved'")->fetchColumn();
        $avgGrade = round($avgGrade, 1);

        // 3. Time Savings ROI Metrics
        $stmtSavings = $pdo->query("
            SELECT 
                SUM(time_before_mins - time_after_mins) as total_saved_minutes,
                AVG(net_savings_pct) as avg_savings_pct,
                COUNT(id) as total_challenges
            FROM submissions 
            WHERE net_savings_pct IS NOT NULL AND time_before_mins > 0
        ");
        $savings = $stmtSavings->fetch();
        $totalSavedMinutes = (int)($savings['total_saved_minutes'] ?? 0);
        $totalSavedHoursWeekly = round($totalSavedMinutes / 60.0, 1);
        $avgSavingsPct = round((float)($savings['avg_savings_pct'] ?? 0), 1);

        // Projected Annual Hours Saved (52 weeks)
        $projectedAnnualHours = round($totalSavedHoursWeekly * 52, 0);

        // 4. Job Role Breakdown
        $stmtRoles = $pdo->query("
            SELECT 
                u.job_title, 
                COUNT(s.id) as total_cases,
                AVG(s.net_savings_pct) as avg_efficiency,
                SUM(s.time_before_mins - s.time_after_mins) as total_saved_mins
            FROM submissions s
            JOIN users u ON u.id = s.user_id
            WHERE s.net_savings_pct IS NOT NULL
            GROUP BY u.job_title
            ORDER BY total_saved_mins DESC
        ");
        $rolesImpact = $stmtRoles->fetchAll();

        // 5. Rubric Criteria Averages
        $stmtRubric = $pdo->query("
            SELECT 
                AVG(score_security) as avg_security,
                AVG(score_prompt_structure) as avg_prompt,
                AVG(score_human_verification) as avg_verification,
                AVG(score_impact_measurement) as avg_impact
            FROM evaluations
        ");
        $rubricAverages = $stmtRubric->fetch();

        // 6. Recent Deliveries Activity
        $stmtRecent = $pdo->query("
            SELECT s.id, s.submitted_at, s.status, u.name as student_name, u.job_title, pt.task_code, pt.title as task_title,
                   e.final_grade
            FROM submissions s
            JOIN users u ON u.id = s.user_id
            JOIN practice_tasks pt ON pt.id = s.practice_task_id
            LEFT JOIN evaluations e ON e.submission_id = s.id
            ORDER BY s.submitted_at DESC
            LIMIT 6
        ");
        $recentActivity = $stmtRecent->fetchAll();

        Response::success([
            'overview' => [
                'total_students' => $totalStudents,
                'total_submissions' => $totalSubmissions,
                'pending_submissions' => $pendingSubmissions,
                'graded_submissions' => $gradedSubmissions,
                'total_certificates' => $totalCertificates,
                'average_grade' => $avgGrade,
            ],
            'roi_metrics' => [
                'total_saved_hours_weekly' => $totalSavedHoursWeekly,
                'projected_annual_hours' => $projectedAnnualHours,
                'avg_savings_pct' => $avgSavingsPct,
            ],
            'roles_impact' => $rolesImpact,
            'rubric_performance' => [
                'security' => round((float)($rubricAverages['avg_security'] ?? 100), 1),
                'prompt_structure' => round((float)($rubricAverages['avg_prompt'] ?? 100), 1),
                'human_verification' => round((float)($rubricAverages['avg_verification'] ?? 100), 1),
                'impact_measurement' => round((float)($rubricAverages['avg_impact'] ?? 100), 1),
            ],
            'recent_activity' => $recentActivity
        ]);
    }
}

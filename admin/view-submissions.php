<?php
// Simple admin panel to view contact form submissions
// Add authentication as needed

// Database configuration
$host = 'localhost';
$dbname = 'cyruwjtb_contact_form';
$username = 'cyruwjtb_admin';
$password = 'Pjah6966!$';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Get all submissions
    $stmt = $pdo->query("SELECT * FROM contact_submissions ORDER BY submitted_at DESC");
    $submissions = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
} catch (PDOException $e) {
    die('Database connection failed: ' . $e->getMessage());
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Form Submissions</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
        .status-new { color: #007bff; }
        .status-read { color: #28a745; }
        .status-replied { color: #ffc107; }
        .status-closed { color: #6c757d; }
    </style>
</head>
<body>
    <h1>Contact Form Submissions</h1>
    <p>Total submissions: <?php echo count($submissions); ?></p>
    
    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Company</th>
                <th>Budget</th>
                <th>Timeline</th>
                <th>Message</th>
                <th>Status</th>
                <th>Submitted</th>
            </tr>
        </thead>
        <tbody>
            <?php foreach ($submissions as $submission): ?>
            <tr>
                <td><?php echo htmlspecialchars($submission['id']); ?></td>
                <td><?php echo htmlspecialchars($submission['name']); ?></td>
                <td><?php echo htmlspecialchars($submission['email']); ?></td>
                <td><?php echo htmlspecialchars($submission['company']); ?></td>
                <td><?php echo htmlspecialchars($submission['budget']); ?></td>
                <td><?php echo htmlspecialchars($submission['timeline']); ?></td>
                <td><?php echo htmlspecialchars(substr($submission['message'], 0, 100)) . (strlen($submission['message']) > 100 ? '...' : ''); ?></td>
                <td class="status-<?php echo $submission['status']; ?>"><?php echo ucfirst($submission['status']); ?></td>
                <td><?php echo date('M j, Y g:i A', strtotime($submission['submitted_at'])); ?></td>
            </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
</body>
</html>

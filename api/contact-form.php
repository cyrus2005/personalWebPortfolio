<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

// Database configuration
$host = 'localhost';
$dbname = 'cyruwjtb_contact_form';
$username = 'cyruwjtb_admin';
$password = 'Pjah6966!$';

try {
    // Create PDO connection
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Get form data
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $company = trim($_POST['company'] ?? '');
    $budget = trim($_POST['budget'] ?? '');
    $timeline = trim($_POST['timeline'] ?? '');
    $message = trim($_POST['message'] ?? '');
    
    // Validate required fields
    if (empty($name) || empty($email) || empty($message)) {
        throw new Exception('Name, email, and message are required');
    }
    
    // Validate email format
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        throw new Exception('Invalid email format');
    }
    
    // Validate message length
    if (strlen($message) > 500) {
        throw new Exception('Message is too long (max 500 characters)');
    }
    
    // Get client info
    $ip_address = $_SERVER['REMOTE_ADDR'] ?? '';
    $user_agent = $_SERVER['HTTP_USER_AGENT'] ?? '';
    
    // Insert into database
    $stmt = $pdo->prepare("
        INSERT INTO contact_submissions 
        (name, email, company, budget, timeline, message, ip_address, user_agent) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ");
    
    $stmt->execute([
        $name,
        $email,
        $company,
        $budget,
        $timeline,
        $message,
        $ip_address,
        $user_agent
    ]);
    
    // Get the inserted ID
    $submission_id = $pdo->lastInsertId();
    
    // Send email notification (optional)
    $to = 'c.wilburn@cyruswilburn.dev';
    $subject = 'New Contact Form Submission - ' . $name;
    $email_message = "
    New contact form submission:
    
    Name: $name
    Email: $email
    Company: $company
    Budget: $budget
    Timeline: $timeline
    Message: $message
    
    Submitted at: " . date('Y-m-d H:i:s') . "
    IP Address: $ip_address
    Submission ID: $submission_id
    ";
    
    $headers = 'From: noreply@cyruswilburn.dev' . "\r\n" .
               'Reply-To: ' . $email . "\r\n" .
               'X-Mailer: PHP/' . phpversion();
    
    // Uncomment the line below to enable email notifications
    // mail($to, $subject, $email_message, $headers);
    
    // Return success response
    echo json_encode([
        'success' => true,
        'message' => 'Form submitted successfully',
        'submission_id' => $submission_id
    ]);
    
} catch (PDOException $e) {
    error_log('Database error: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['error' => 'Database connection failed']);
    
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode(['error' => $e->getMessage()]);
}
?>

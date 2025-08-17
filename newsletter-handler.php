<?php
// Newsletter Handler - Backend Integration
// This script handles newsletter subscriptions with proper validation and storage

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

// Get JSON input
$input = json_decode(file_get_contents('php://input'), true);
$email = isset($input['email']) ? trim($input['email']) : '';

// Validate email
if (empty($email)) {
    http_response_code(400);
    echo json_encode(['error' => 'Email is required']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid email format']);
    exit;
}

// Database configuration (replace with your actual database credentials)
$db_host = 'localhost';
$db_name = 'nauvoo_website';
$db_user = 'your_username';
$db_pass = 'your_password';

try {
    // Connect to database
    $pdo = new PDO("mysql:host=$db_host;dbname=$db_name;charset=utf8mb4", $db_user, $db_pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Check if email already exists
    $stmt = $pdo->prepare("SELECT id FROM newsletter_subscribers WHERE email = ?");
    $stmt->execute([$email]);
    
    if ($stmt->fetch()) {
        http_response_code(409);
        echo json_encode(['error' => 'Email already subscribed']);
        exit;
    }
    
    // Insert new subscriber
    $stmt = $pdo->prepare("INSERT INTO newsletter_subscribers (email, subscribed_at, ip_address) VALUES (?, NOW(), ?)");
    $stmt->execute([$email, $_SERVER['REMOTE_ADDR']]);
    
    // Send confirmation email
    sendConfirmationEmail($email);
    
    // Return success response
    echo json_encode([
        'success' => true,
        'message' => 'Successfully subscribed to newsletter',
        'subscriber_id' => $pdo->lastInsertId()
    ]);
    
} catch (PDOException $e) {
    // Log error (in production, log to file instead of error_log)
    error_log("Database error: " . $e->getMessage());
    
    http_response_code(500);
    echo json_encode(['error' => 'Internal server error']);
    exit;
}

function sendConfirmationEmail($email) {
    $subject = "Welcome to Nauvoo Newsletter!";
    $message = "
    <html>
    <head>
        <title>Welcome to Nauvoo Newsletter</title>
    </head>
    <body>
        <h2>Welcome to Nauvoo!</h2>
        <p>Thank you for subscribing to our newsletter. You'll now receive updates about:</p>
        <ul>
            <li>Latest tour dates and shows</li>
            <li>New music releases</li>
            <li>Exclusive merchandise</li>
            <li>Behind-the-scenes content</li>
        </ul>
        <p>Stay tuned for exciting updates!</p>
        <br>
        <p>Best regards,<br>The Nauvoo Team</p>
        <hr>
        <p><small>To unsubscribe, click <a href='https://yourwebsite.com/unsubscribe?email=" . urlencode($email) . "'>here</a></small></p>
    </body>
    </html>
    ";
    
    $headers = [
        'MIME-Version: 1.0',
        'Content-type: text/html; charset=utf-8',
        'From: Nauvoo <noreply@yourwebsite.com>',
        'Reply-To: info@yourwebsite.com',
        'X-Mailer: PHP/' . phpversion()
    ];
    
    // Send email (replace with your preferred email service)
    mail($email, $subject, $message, implode("\r\n", $headers));
}

// Alternative: Use a service like Mailgun, SendGrid, or AWS SES
function sendEmailWithService($email, $subject, $htmlContent) {
    // Example using cURL with a service like Mailgun
    $apiKey = 'your_mailgun_api_key';
    $domain = 'your_domain.com';
    
    $data = [
        'from' => 'Nauvoo <noreply@your_domain.com>',
        'to' => $email,
        'subject' => $subject,
        'html' => $htmlContent
    ];
    
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, "https://api.mailgun.net/v3/$domain/messages");
    curl_setopt($ch, CURLOPT_USERPWD, "api:$apiKey");
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $data);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    
    $response = curl_exec($ch);
    curl_close($ch);
    
    return $response;
}
?>

<!-- Database Schema (run this in your MySQL database):
CREATE TABLE newsletter_subscribers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ip_address VARCHAR(45),
    status ENUM('active', 'unsubscribed') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
-->

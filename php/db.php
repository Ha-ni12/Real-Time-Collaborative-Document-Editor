<?php
// Database connection.
// Values can be overridden via environment variables so the same code runs
// stand-alone (XAMPP, localhost) and inside Docker/Compose.
$servername = getenv('MYSQL_HOST') ?: 'localhost';
$username   = getenv('MYSQL_USER') ?: 'root';
$password   = getenv('MYSQL_PASSWORD') ?: '';   // default for XAMPP
$dbname     = getenv('MYSQL_DATABASE') ?: 'rcproject';

// Creates connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Checks connection
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Database connection failed: ' . $conn->connect_error]);
    exit;
}
?>
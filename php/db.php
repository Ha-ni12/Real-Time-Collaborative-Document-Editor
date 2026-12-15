<?php
$servername = "localhost";
$username = "root";
$password = ""; // Default value for XAMPP
$dbname = "rcproject";

// Creates connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Checks connection
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Database connection failed.']);
    exit;
}
?>

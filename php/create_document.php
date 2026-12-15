<?php
include 'db.php';
session_start();
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $title = $_POST['title'] ?? '';
    $content = $_POST['content'] ?? '';
    $owner_id = $_SESSION['user_id'] ?? null;

    if (!$owner_id) {
        echo json_encode(['success' => false, 'message' => 'User not logged in']);
        exit;
    }

    $stmt = $conn->prepare("INSERT INTO documents (title, content, owner_id) VALUES (?, ?, ?)");
    $stmt->bind_param("ssi", $title, $content, $owner_id);

    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Document created successfully', 'document_id' => $stmt->insert_id]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to create document']);
    }

    $stmt->close();
}
?>

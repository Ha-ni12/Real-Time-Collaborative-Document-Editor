<?php
include 'db.php';
session_start();
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $doc_id = $_GET['document_id'] ?? null;

    if (!$doc_id) {
        echo json_encode(['success' => false, 'message' => 'Document ID not provided']);
        exit;
    }

    $stmt = $conn->prepare("SELECT id, title, content, owner_id, created_at FROM documents WHERE id = ?");
    $stmt->bind_param("i", $doc_id);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($doc = $result->fetch_assoc()) {
        echo json_encode(['success' => true, 'document' => $doc]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Document not found']);
    }

    $stmt->close();
}
?>

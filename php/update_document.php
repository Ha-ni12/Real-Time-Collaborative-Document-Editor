<?php
include 'db.php';
session_start();
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $doc_id = $_POST['document_id'] ?? null;
    $content = $_POST['content'] ?? '';
    $user_id = $_SESSION['user_id'] ?? null;

    if (!$doc_id || !$user_id) {
        echo json_encode(['success' => false, 'message' => 'Document ID or User not provided']);
        exit;
    }

    // Update document content
    $stmt = $conn->prepare("UPDATE documents SET content = ? WHERE id = ?");
    $stmt->bind_param("si", $content, $doc_id);

    if ($stmt->execute()) {
        // Save version in versions table
        $version_stmt = $conn->prepare("INSERT INTO versions (document_id, content, edited_by) VALUES (?, ?, ?)");
        $version_stmt->bind_param("isi", $doc_id, $content, $user_id);
        $version_stmt->execute();
        $version_stmt->close();

        echo json_encode(['success' => true, 'message' => 'Document updated successfully']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to update document']);
    }

    $stmt->close();
}
?>

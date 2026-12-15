<?php
include 'db.php';

$sql = "SELECT id, title FROM documents";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    $documents = [];
    while ($row = $result->fetch_assoc()) {
        $documents[] = $row;
    }
    echo json_encode(['success' => true, 'documents' => $documents]);
} else {
    echo json_encode(['success' => false, 'message' => 'No documents found']);
}

$conn->close();
?>

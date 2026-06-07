<?php
require_once '../conection/conection.php';
header('Content-Type: application/json');

try {
    $sql = "SELECT * FROM personas WHERE estado = 1";
    $stmt = $pdo->query($sql);
    $personas = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode(['status' => 'success', 'data' => $personas]);
} catch (Exception $e) {
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
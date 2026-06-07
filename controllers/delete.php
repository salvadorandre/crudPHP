<?php

require_once '../conection/conection.php';
header('Content-Type: application/json');


$id = $_POST['id'];

try {
    $sql = "UPDATE personas SET estado = 0 WHERE id = :id";
    $stmt = $pdo->prepare($sql);
    $stmt->bindParam(':id', $id);
    $stmt->execute();
    echo json_encode(['status' => 'success', 'message' => 'Persona eliminada correctamente']);
} catch (Exception $e) {
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}

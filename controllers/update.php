<?php

require_once '../conection/conection.php';
header('Content-Type: application/json');


$nombre = $_POST['nombre_edit'];
$apellido = $_POST['apellido_edit'];
$edad = $_POST['edad_edit'];
$email = $_POST['email_edit'];
$id = $_POST['id_edit'];

try {
    $sql = "UPDATE personas SET nombre = :nombre, apellido = :apellido, edad = :edad, email = :email WHERE id = :id";
    $stmt = $pdo->prepare($sql);
    $stmt->bindParam(':nombre', $nombre);
    $stmt->bindParam(':apellido', $apellido);
    $stmt->bindParam(':edad', $edad);
    $stmt->bindParam(':email', $email);
    $stmt->bindParam(':id', $id);
    $stmt->execute();
    echo json_encode(['status' => 'success', 'message' => 'Persona actualizada correctamente']);
} catch (Exception $e) {
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}

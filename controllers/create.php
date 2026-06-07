<?php

require_once '../conection/conection.php';
header('Content-Type: application/json');

$nombre = $_POST['nombre'];
$apellido = $_POST['apellido'];
$edad = $_POST['edad'];
$email = $_POST['email'];

try {
    $query = "INSERT INTO personas (nombre, apellido, edad, email) VALUES (:nombre, :apellido, :edad, :email)";
    $stmt = $pdo->prepare($query);
    $stmt->bindParam(':nombre', $nombre);
    $stmt->bindParam(':apellido', $apellido);
    $stmt->bindParam(':edad', $edad);
    $stmt->bindParam(':email', $email);
    $stmt->execute();

    echo json_encode(['status' => 'success', 'message'=> 'Persona agregada correctamente!']);
} catch (Exception $e) {
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
?>
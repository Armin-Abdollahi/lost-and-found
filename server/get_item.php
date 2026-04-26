<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

include "db.php";

$id = $_GET['id'] ?? null;

if(!$id){
    echo json_encode(null);
    exit;
}

$stmt = $conn->prepare("SELECT * FROM items WHERE id = ?");
$stmt->bind_param("i", $id);

$stmt->execute();
$result = $stmt->get_result();

$item = $result->fetch_assoc();

echo json_encode($item);

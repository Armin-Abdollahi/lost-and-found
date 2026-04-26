<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");

include "db.php";

$type = $_GET['type'] ?? '';
$search = $_GET['search'] ?? '';
$location = $_GET['location'] ?? '';

$sql = "SELECT * FROM items WHERE 1=1";

$params = [];
$types = "";

if($type != ""){
    $sql .= " AND type=?";
    $params[] = $type;
    $types .= "s";
}

if($location != ""){
    $sql .= " AND location LIKE ?";
    $params[] = "%$location%";
    $types .= "s";
}

if($search != ""){
    $sql .= " AND title LIKE ?";
    $params[] = "%$search%";
    $types .= "s";
}

$sql .= " ORDER BY created_at DESC";

$stmt = $conn->prepare($sql);

if(!empty($params)){
    $stmt->bind_param($types, ...$params);
}

$stmt->execute();
$result = $stmt->get_result();

$items = [];

while($row = $result->fetch_assoc()){
    $items[] = $row;
}

echo json_encode($items);

<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

require_once "db.php";

$title = $_POST["title"] ?? "";
$description = $_POST["description"] ?? "";
$location = $_POST["location"] ?? "";
$type = $_POST["type"] ?? "";
$contact = $_POST["contact"] ?? "";

$imageName = null;

// اگر تصویری ارسال شد
if (!empty($_FILES["image"]["name"])) {
    $uploadDir = "uploads/";
    $imageExt = pathinfo($_FILES["image"]["name"], PATHINFO_EXTENSION);
    $imageName = uniqid("img_", true) . "." . $imageExt;
    move_uploaded_file($_FILES["image"]["tmp_name"], $uploadDir . $imageName);
}

$stmt = $conn->prepare("INSERT INTO items (title, description, location, type, contact, image) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->bind_param("ssssss", $title, $description, $location, $type, $contact, $imageName);

if ($stmt->execute()) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error"]);
}

<?php

header("Content-Type: application/json");

require_once __DIR__ . '/../controllers/NewsController.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode([
        "success" => false,
        "message" => "Only POST method is allowed."
    ]);
    exit;
}

if (!isset($_POST['News_Id']) || empty($_POST['News_Id'])) {
    echo json_encode([
        "success" => false,
        "message" => "News ID is required."
    ]);
    exit;
}

$id = (int) $_POST['News_Id'];

$controller = new NewsController();

$response = $controller->deleteNews($id);

echo json_encode($response);
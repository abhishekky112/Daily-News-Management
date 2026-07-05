<?php

header("Content-Type: application/json");

require_once __DIR__ . '/../controllers/NewsController.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    echo json_encode([
        "success" => false,
        "message" => "Only GET method is allowed."
    ]);
    exit;
}

if (!isset($_GET['id']) || empty($_GET['id'])) {
    echo json_encode([
        "success" => false,
        "message" => "News ID is required."
    ]);
    exit;
}

$id = (int) $_GET['id'];

$controller = new NewsController();

$response = $controller->getNewsById($id);

echo json_encode($response);
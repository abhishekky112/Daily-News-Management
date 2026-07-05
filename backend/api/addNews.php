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

$data = [
    "News_Title" => $_POST['News_Title'] ?? '',
    "News_Description" => $_POST['News_Description'] ?? '',
    "Category" => $_POST['Category'] ?? '',
    "News_Date" => $_POST['News_Date'] ?? '',
    "Region" => $_POST['Region'] ?? '',
    "Status" => $_POST['Status'] ?? 'Active',
    "Language" => $_POST['Language'] ?? '',
    "City" => $_POST['City'] ?? '',
    "Country" => $_POST['Country'] ?? '',
    "CreatedBy" => $_POST['CreatedBy'] ?? 'Admin'
];

$controller = new NewsController();

$response = $controller->addNews($data, $_FILES);

echo json_encode($response);
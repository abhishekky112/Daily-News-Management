<?php

header("Content-Type: application/json");

require_once __DIR__ . '/../controllers/NewsController.php';

$controller = new NewsController();

echo json_encode($controller->getNews());
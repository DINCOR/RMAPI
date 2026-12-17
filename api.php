<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

$t = isset($_GET['t']) ? str_replace(',', '.', $_GET['t']) : null;
$time = (float)$t;
$distance = pow($time, 3) - sqrt($time);
$speed = 3 * $time * $time - 1 / (2 * sqrt($time));

echo json_encode([
    'time' => $time,
    'distance' => round($distance, 4),
    'speed' => round($speed, 4),
]);

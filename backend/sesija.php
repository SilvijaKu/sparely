<?php

session_start();

header("Content-Type: application/json; charset=utf-8");

echo json_encode([
    "prisijunges" => isset($_SESSION["vartotojas"]),
    "vartotojas" => $_SESSION["vartotojas"] ?? null
], JSON_UNESCAPED_UNICODE);

?>

<?php

try {
    $conn = new mysqli("localhost", "root", "", "sparely");
    $conn->set_charset("utf8mb4");
} catch (mysqli_sql_exception $klaida) {
    http_response_code(500);
    header("Content-Type: application/json; charset=utf-8");
    echo json_encode(["klaida" => "Nepavyko prisijungti prie duomenų bazės"], JSON_UNESCAPED_UNICODE);
    exit;
}

?>
<?php

header("Content-Type: application/json; charset=utf-8");

require "db.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["klaida" => "Neleistinas metodas"]);
    exit;
}

$duomenys = json_decode(file_get_contents("php://input"), true);

$vardas = trim($duomenys["vardas"] ?? "");
$pavarde = trim($duomenys["pavarde"] ?? "");
$el_pastas = trim($duomenys["el_pastas"] ?? "");
$telefonas = trim($duomenys["telefonas"] ?? "");
$slaptazodis = $duomenys["slaptazodis"] ?? "";

if (!$vardas || !$pavarde || !$el_pastas || !$slaptazodis) {
    http_response_code(400);
    echo json_encode(["klaida" => "Užpildykite privalomus laukus"]);
    exit;
}

if (!filter_var($el_pastas, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(["klaida" => "Neteisingas el. paštas"]);
    exit;
}

$hash = password_hash($slaptazodis, PASSWORD_DEFAULT);

try {
    $sql = "INSERT INTO vartotojai
        (vardas, pavarde, el_pastas, slaptazodis,
         telefonas, role, reg_data, busena)
        VALUES (?, ?, ?, ?, ?, 'vartotojas', CURDATE(), 'Aktyvus')";

    $uzklausa = $conn->prepare($sql);

    $uzklausa->bind_param(
        "sssss",
        $vardas,
        $pavarde,
        $el_pastas,
        $hash,
        $telefonas
    );

    $uzklausa->execute();

    echo json_encode([
        "sekme" => true,
        "zinute" => "Registracija sėkminga!"
    ], JSON_UNESCAPED_UNICODE);

} catch (mysqli_sql_exception $klaida) {
    if ($klaida->getCode() == 1062) {
        http_response_code(409);
        echo json_encode([
            "klaida" => "Šis el. paštas jau užregistruotas"
        ], JSON_UNESCAPED_UNICODE);
    } else {
        http_response_code(500);
        echo json_encode([
            "klaida" => "Registracijos klaida"
        ], JSON_UNESCAPED_UNICODE);
    }
}

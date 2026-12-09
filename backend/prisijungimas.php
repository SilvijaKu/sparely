<?php

session_start();
require "db.php";

header("Content-Type: application/json; charset=utf-8");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["klaida" => "Neleistinas metodas"]);
    exit;
}

$duomenys = json_decode(file_get_contents("php://input"), true);

$el_pastas = trim($duomenys["el_pastas"] ?? "");
$slaptazodis = $duomenys["slaptazodis"] ?? "";

$sql = "SELECT * FROM vartotojai WHERE el_pastas = ?";

$uzklausa = $conn->prepare($sql);
$uzklausa->bind_param("s", $el_pastas);
$uzklausa->execute();

$rezultatas = $uzklausa->get_result();
$vartotojas = $rezultatas->fetch_assoc();

if (!$vartotojas || !password_verify(
    $slaptazodis,
    $vartotojas["slaptazodis"]
)) {
    http_response_code(401);
    echo json_encode([
        "klaida" => "Neteisingas el. paštas arba slaptažodis"
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($vartotojas["busena"] !== "Aktyvus") {
    http_response_code(403);
    echo json_encode([
        "klaida" => "Paskyra užblokuota"
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

session_regenerate_id(true);

$_SESSION["vartotojas"] = [
    "id" => $vartotojas["vartotojo_id"],
    "vardas" => $vartotojas["vardas"],
    "role" => $vartotojas["role"]
];

echo json_encode([
    "sekme" => true,
    "vartotojas" => $_SESSION["vartotojas"]
], JSON_UNESCAPED_UNICODE);

?>

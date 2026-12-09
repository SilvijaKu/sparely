<?php

session_start();
require "db.php";

header("Content-Type: application/json; charset=utf-8");

if (!isset($_SESSION["vartotojas"])) {
    http_response_code(401);
    echo json_encode(["klaida" => "Reikia prisijungti"]);
    exit;
}

$id = $_SESSION["vartotojas"]["id"];

$sql = "SELECT s.skelbimo_id, s.pavadinimas,
        s.kaina, s.busena, s.ikelimo_data,
        (SELECT failo_kelias FROM nuotraukos
         WHERE skelbimo_id = s.skelbimo_id
         LIMIT 1) AS nuotrauka
        FROM skelbimai s
        WHERE s.vartotojo_id = ?
        ORDER BY s.skelbimo_id DESC";

$uzklausa = $conn->prepare($sql);
$uzklausa->bind_param("i", $id);
$uzklausa->execute();

$skelbimai = $uzklausa->get_result()->fetch_all(MYSQLI_ASSOC);

echo json_encode($skelbimai, JSON_UNESCAPED_UNICODE);

?>

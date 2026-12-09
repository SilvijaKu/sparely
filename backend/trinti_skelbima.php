<?php

session_start();
require "db.php";

header("Content-Type: application/json; charset=utf-8");

if (!isset($_SESSION["vartotojas"])) {
    http_response_code(401);
    echo json_encode(["klaida" => "Reikia prisijungti"]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    exit;
}

$id = (int) ($_POST["id"] ?? 0);
$vartotojo_id = $_SESSION["vartotojas"]["id"];

$sql = "SELECT n.failo_kelias
        FROM nuotraukos n
        JOIN skelbimai s ON n.skelbimo_id = s.skelbimo_id
        WHERE s.skelbimo_id = ? AND s.vartotojo_id = ?";

$uzklausa = $conn->prepare($sql);
$uzklausa->bind_param("ii", $id, $vartotojo_id);
$uzklausa->execute();

$nuotraukos = $uzklausa->get_result()->fetch_all(MYSQLI_ASSOC);

$sql = "DELETE FROM skelbimai
        WHERE skelbimo_id = ? AND vartotojo_id = ?";

$uzklausa = $conn->prepare($sql);
$uzklausa->bind_param("ii", $id, $vartotojo_id);
$uzklausa->execute();

if ($uzklausa->affected_rows == 0) {
    http_response_code(404);
    echo json_encode(["klaida" => "Skelbimas nerastas"]);
    exit;
}

foreach ($nuotraukos as $foto) {
    $failas = __DIR__ . "/uploads/" . basename($foto["failo_kelias"]);

    if (is_file($failas)) {
        unlink($failas);
    }
}

echo json_encode(["sekme" => true]);

?>

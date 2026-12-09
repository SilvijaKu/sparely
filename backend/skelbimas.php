
<?php

session_start();
require "db.php";

header("Content-Type: application/json; charset=utf-8");

$id = (int) ($_GET["id"] ?? 0);

$admin = 0;

if (
    isset($_SESSION["vartotojas"]) &&
    $_SESSION["vartotojas"]["role"] === "administratorius"
) {
    $admin = 1;
}

$sql = "SELECT s.*,
        ma.pavadinimas AS marke,
        m.pavadinimas AS modelis,
        v.pavadinimas AS variklis,
        v.galia_kw,
        k.pavadinimas AS kategorija,
        u.vardas AS pardavejas,
        u.telefonas,
        u.el_pastas
        FROM skelbimai s
        JOIN modeliai m ON s.modelio_id = m.modelio_id
        JOIN markes ma ON m.markes_id = ma.markes_id
        JOIN kategorijos k ON s.kategorijos_id = k.kategorijos_id
        JOIN vartotojai u ON s.vartotojo_id = u.vartotojo_id
        LEFT JOIN varikliai v ON s.variklio_id = v.variklio_id
        WHERE s.skelbimo_id = ?
        AND (s.busena = 'Aktyvus' OR ? = 1)";

$uzklausa = $conn->prepare($sql);
$uzklausa->bind_param("ii", $id, $admin);
$uzklausa->execute();

$skelbimas = $uzklausa->get_result()->fetch_assoc();

if (!$skelbimas) {
    http_response_code(404);
    echo json_encode(["klaida" => "Skelbimas nerastas"]);
    exit;
}

$sql = "SELECT failo_kelias
        FROM nuotraukos
        WHERE skelbimo_id = ?
        ORDER BY nuotraukos_id";

$uzklausa = $conn->prepare($sql);
$uzklausa->bind_param("i", $id);
$uzklausa->execute();

$rezultatas = $uzklausa->get_result();

$skelbimas["nuotraukos"] = [];

while ($eilute = $rezultatas->fetch_assoc()) {
    $skelbimas["nuotraukos"][] = $eilute["failo_kelias"];
}

echo json_encode($skelbimas, JSON_UNESCAPED_UNICODE);

?>

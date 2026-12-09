
<?php

session_start();
require "db.php";

header("Content-Type: application/json; charset=utf-8");

if (!isset($_SESSION["vartotojas"])) {
    http_response_code(401);
    echo json_encode(["klaida" => "Reikia prisijungti"]);
    exit;
}

$id = (int) ($_GET["id"] ?? $_POST["id"] ?? 0);
$vartotojo_id = $_SESSION["vartotojas"]["id"];

$sql = "SELECT s.*, m.markes_id
        FROM skelbimai s
        JOIN modeliai m ON s.modelio_id = m.modelio_id
        WHERE s.skelbimo_id = ? AND s.vartotojo_id = ?";

$uzklausa = $conn->prepare($sql);
$uzklausa->bind_param("ii", $id, $vartotojo_id);
$uzklausa->execute();

$skelbimas = $uzklausa->get_result()->fetch_assoc();

if (!$skelbimas) {
    http_response_code(404);
    echo json_encode(["klaida" => "Skelbimas nerastas"]);
    exit;
}

// SKELBIMO GAVIMAS

if ($_SERVER["REQUEST_METHOD"] === "GET") {

    $sql = "SELECT nuotraukos_id, failo_kelias
            FROM nuotraukos
            WHERE skelbimo_id = ?
            ORDER BY nuotraukos_id";

    $uzklausa = $conn->prepare($sql);
    $uzklausa->bind_param("i", $id);
    $uzklausa->execute();

    $skelbimas["nuotraukos"] = $uzklausa->get_result()
        ->fetch_all(MYSQLI_ASSOC);

    echo json_encode($skelbimas, JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    exit;
}

// INFORMACIJOS TIKRINIMAS

$pavadinimas = trim($_POST["pavadinimas"] ?? "");
$aprasymas = trim($_POST["aprasymas"] ?? "");
$kaina = (float) ($_POST["kaina"] ?? 0);
$miestas = trim($_POST["miestas"] ?? "");

$modelio_id = (int) ($_POST["modelio_id"] ?? 0);

$variklio_id = !empty($_POST["variklio_id"])
    ? (int) $_POST["variklio_id"]
    : null;

$kategorijos_id = (int) ($_POST["kategorijos_id"] ?? 0);
$metai = (int) ($_POST["metai"] ?? 0);
$bukle = $_POST["bukle"] ?? "";

if (
    !$pavadinimas || !$aprasymas || !$miestas ||
    !$modelio_id || !$kategorijos_id || !$metai ||
    $kaina < 0 || !in_array($bukle, ["Nauja", "Naudota"])
) {
    http_response_code(400);
    echo json_encode(["klaida" => "Patikrinkite laukus"]);
    exit;
}

// NUOTRAUKU TIKRINIMAS

$sql = "SELECT COUNT(*) AS kiekis
        FROM nuotraukos
        WHERE skelbimo_id = ?";

$uzklausa = $conn->prepare($sql);
$uzklausa->bind_param("i", $id);
$uzklausa->execute();

$esamu = (int) $uzklausa->get_result()
    ->fetch_assoc()["kiekis"];

$naujos = [];

$tipai = [
    "image/jpeg" => "jpg",
    "image/png" => "png",
    "image/webp" => "webp"
];

if (isset($_FILES["nuotraukos"])) {

    $failai = $_FILES["nuotraukos"];

    foreach ($failai["error"] as $i => $klaida) {

        if ($klaida === UPLOAD_ERR_NO_FILE) {
            continue;
        }

        if (
            $klaida !== UPLOAD_ERR_OK ||
            $failai["size"][$i] > 5 * 1024 * 1024
        ) {
            http_response_code(400);
            echo json_encode(["klaida" => "Nuotrauka per didelė arba nepavyko įkelti"]);
            exit;
        }

        $laikinas = $failai["tmp_name"][$i];
        $tipas = mime_content_type($laikinas);

        if (!isset($tipai[$tipas])) {
            http_response_code(400);
            echo json_encode(["klaida" => "Leidžiamos tik JPG, PNG ir WebP nuotraukos"]);
            exit;
        }

        $naujos[] = [
            "failas" => $laikinas,
            "galune" => $tipai[$tipas]
        ];
    }
}

if ($esamu + count($naujos) > 5) {
    http_response_code(400);
    echo json_encode(["klaida" => "Vienam skelbimui leidžiamos 5 nuotraukos"]);
    exit;
}

// SKELBIMO ATNAUJINIMAS

$sql = "UPDATE skelbimai SET
        pavadinimas = ?,
        aprasymas = ?,
        kaina = ?,
        miestas = ?,
        modelio_id = ?,
        variklio_id = ?,
        kategorijos_id = ?,
        metai = ?,
        bukle = ?
        WHERE skelbimo_id = ? AND vartotojo_id = ?";

$uzklausa = $conn->prepare($sql);

$uzklausa->bind_param(
    "ssdsiiiisii",
    $pavadinimas,
    $aprasymas,
    $kaina,
    $miestas,
    $modelio_id,
    $variklio_id,
    $kategorijos_id,
    $metai,
    $bukle,
    $id,
    $vartotojo_id
);

$uzklausa->execute();

// NUOTRAUKU ISSAUGOJIMAS

if (count($naujos) > 0) {

    $aplankas = __DIR__ . "/uploads/";

    if (!is_dir($aplankas)) {
        mkdir($aplankas, 0777, true);
    }

    $sql = "INSERT INTO nuotraukos
            (skelbimo_id, failo_kelias)
            VALUES (?, ?)";

    $uzklausa = $conn->prepare($sql);

    foreach ($naujos as $foto) {

        $pavadinimas = uniqid("foto_", true)
            . "." . $foto["galune"];

        $kelias = "uploads/" . $pavadinimas;

        if (!move_uploaded_file(
            $foto["failas"],
            $aplankas . $pavadinimas
        )) {
            http_response_code(500);
            echo json_encode(["klaida" => "Nepavyko išsaugoti nuotraukos"]);
            exit;
        }

        $uzklausa->bind_param("is", $id, $kelias);
        $uzklausa->execute();
    }
}

echo json_encode(["sekme" => true]);

?>

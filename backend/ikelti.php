<?php

session_start();
require "db.php";

header("Content-Type: application/json; charset=utf-8");

if (!isset($_SESSION["vartotojas"])) {
    http_response_code(401);
    echo json_encode(["klaida" => "Reikia prisijungti"]);
    exit;
}

$vartotojo_id = $_SESSION["vartotojas"]["id"];
$modelio_id = (int) ($_POST["modelio_id"] ?? 0);
$variklio_id = !empty($_POST["variklio_id"])
    ? (int) $_POST["variklio_id"] : null;
$kategorijos_id = (int) ($_POST["kategorijos_id"] ?? 0);

$pavadinimas = trim($_POST["pavadinimas"] ?? "");
$aprasymas = trim($_POST["aprasymas"] ?? "");
$metai = (int) ($_POST["metai"] ?? 0);
$bukle = $_POST["bukle"] ?? "";
$kaina = (float) ($_POST["kaina"] ?? 0);
$miestas = trim($_POST["miestas"] ?? "");

if (
    !$pavadinimas || !$aprasymas || !$miestas ||
    !$modelio_id || !$kategorijos_id ||
    !$metai || $kaina < 0 ||
    !in_array($bukle, ["Nauja", "Naudota"])
) {
    http_response_code(400);
    echo json_encode(["klaida" => "Patikrinkite laukus"]);
    exit;
}

try {
    $sql = "INSERT INTO skelbimai
        (vartotojo_id, modelio_id, variklio_id,
         kategorijos_id, pavadinimas, aprasymas,
         metai, bukle, kaina, miestas,
         busena, ikelimo_data)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
                'Tikrinamas', CURDATE())";

    $uzklausa = $conn->prepare($sql);

    $uzklausa->bind_param(
        "iiiissisds",
        $vartotojo_id,
        $modelio_id,
        $variklio_id,
        $kategorijos_id,
        $pavadinimas,
        $aprasymas,
        $metai,
        $bukle,
        $kaina,
        $miestas
    );

    $uzklausa->execute();
    $skelbimo_id = $conn->insert_id;

    // Nuotraukos
    $aplankas = __DIR__ . "/uploads";

    if (!is_dir($aplankas)) {
        mkdir($aplankas, 0755, true);
    }

    if (isset($_FILES["nuotraukos"])) {
        $failai = $_FILES["nuotraukos"];
        $kiekis = min(count($failai["name"]), 5);

        for ($i = 0; $i < $kiekis; $i++) {
            if ($failai["error"][$i] != UPLOAD_ERR_OK) {
                continue;
            }

            $temp = $failai["tmp_name"][$i];

            if ($failai["size"][$i] > 5 * 1024 * 1024) {
                continue;
            }

            $info = @getimagesize($temp);
            $tipai = [
                IMAGETYPE_JPEG => "jpg",
                IMAGETYPE_PNG => "png",
                IMAGETYPE_WEBP => "webp"
            ];

            if (!$info || !isset($tipai[$info[2]])) {
                continue;
            }

            $pavadinimas_failo =
                bin2hex(random_bytes(8)) . "." . $tipai[$info[2]];

            $kelias = "uploads/" . $pavadinimas_failo;

            if (move_uploaded_file($temp, __DIR__ . "/" . $kelias)) {
                $foto = $conn->prepare(
                    "INSERT INTO nuotraukos
                     (skelbimo_id, failo_kelias)
                     VALUES (?, ?)"
                );

                $foto->bind_param("is", $skelbimo_id, $kelias);
                $foto->execute();
            }
        }
    }

    echo json_encode([
        "sekme" => true,
        "zinute" => "Skelbimas įkeltas!"
    ], JSON_UNESCAPED_UNICODE);

} catch (mysqli_sql_exception $klaida) {
    http_response_code(500);

    echo json_encode([
        "klaida" => "Nepavyko įkelti skelbimo"
    ], JSON_UNESCAPED_UNICODE);
}

?>

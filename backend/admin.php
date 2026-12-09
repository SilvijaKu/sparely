
<?php

session_start();
require "db.php";

header("Content-Type: application/json; charset=utf-8");

if (
    !isset($_SESSION["vartotojas"]) ||
    $_SESSION["vartotojas"]["role"] !== "administratorius"
) {
    http_response_code(403);
    echo json_encode(["klaida" => "Prieiga negalima"]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $veiksmas = $_POST["veiksmas"] ?? "";
    $id = (int) ($_POST["id"] ?? 0);

    if ($id < 1) {
        http_response_code(400);
        echo json_encode(["klaida" => "Neteisingas ID"]);
        exit;
    }

    if ($veiksmas === "patvirtinti") {
        $sql = "UPDATE skelbimai SET busena = 'Aktyvus'
                WHERE skelbimo_id = ?";

        $uzklausa = $conn->prepare($sql);
        $uzklausa->bind_param("i", $id);
        $uzklausa->execute();

    } elseif ($veiksmas === "pasalinti") {
        $sql = "SELECT failo_kelias FROM nuotraukos
                WHERE skelbimo_id = ?";

        $uzklausa = $conn->prepare($sql);
        $uzklausa->bind_param("i", $id);
        $uzklausa->execute();

        $nuotraukos = $uzklausa->get_result()
            ->fetch_all(MYSQLI_ASSOC);

        $uzklausa = $conn->prepare(
            "DELETE FROM skelbimai WHERE skelbimo_id = ?"
        );

        $uzklausa->bind_param("i", $id);
        $uzklausa->execute();

        foreach ($nuotraukos as $foto) {
            $failas = __DIR__ . "/uploads/" .
                basename($foto["failo_kelias"]);

            if (is_file($failas)) {
                unlink($failas);
            }
        }

    } elseif ($veiksmas === "blokuoti") {
        $sql = "UPDATE vartotojai
                SET busena = 'Užblokuotas'
                WHERE vartotojo_id = ?
                AND role != 'administratorius'";

        $uzklausa = $conn->prepare($sql);
        $uzklausa->bind_param("i", $id);
        $uzklausa->execute();

    } else {
        http_response_code(400);
        echo json_encode(["klaida" => "Nežinomas veiksmas"]);
        exit;
    }

    echo json_encode(["sekme" => true]);
    exit;
}

$sql = "SELECT s.skelbimo_id, s.pavadinimas,
        s.ikelimo_data, s.busena,
        u.vardas AS pardavejas
        FROM skelbimai s
        JOIN vartotojai u ON s.vartotojo_id = u.vartotojo_id
        ORDER BY s.skelbimo_id DESC";

$skelbimai = $conn->query($sql)->fetch_all(MYSQLI_ASSOC);

$sql = "SELECT vartotojo_id, vardas, pavarde,
        el_pastas, role, busena
        FROM vartotojai
        ORDER BY vartotojo_id DESC";

$vartotojai = $conn->query($sql)->fetch_all(MYSQLI_ASSOC);

echo json_encode([
    "skelbimai" => $skelbimai,
    "vartotojai" => $vartotojai
], JSON_UNESCAPED_UNICODE);

?>


<?php

require "db.php";

header("Content-Type: application/json; charset=utf-8");

$salygos = ["s.busena = 'Aktyvus'"];
$parametrai = [];
$tipai = "";

if (!empty($_GET["q"])) {
    $salygos[] = "(s.pavadinimas LIKE ? OR s.aprasymas LIKE ?)";
    $zodis = "%" . trim($_GET["q"]) . "%";
    $parametrai[] = $zodis;
    $parametrai[] = $zodis;
    $tipai .= "ss";
}

$filtrai = [
    "markes_id" => "m.markes_id",
    "modelio_id" => "s.modelio_id",
    "variklio_id" => "s.variklio_id",
    "metai" => "s.metai",
    "galia_kw" => "v.galia_kw",
    "kategorijos_id" => "s.kategorijos_id"
];

foreach ($filtrai as $laukas => $stulpelis) {
    if (isset($_GET[$laukas]) && $_GET[$laukas] !== "") {
        $salygos[] = "$stulpelis = ?";
        $parametrai[] = (int) $_GET[$laukas];
        $tipai .= "i";
    }
}

if (!empty($_GET["bukle"])) {
    $salygos[] = "s.bukle = ?";
    $parametrai[] = $_GET["bukle"];
    $tipai .= "s";
}

if (isset($_GET["kaina"]) && $_GET["kaina"] !== "") {
    $salygos[] = "s.kaina <= ?";
    $parametrai[] = (float) $_GET["kaina"];
    $tipai .= "d";
}

$limit = count($parametrai) > 0 ? 30 : 6;

$sql = "
    SELECT
        s.skelbimo_id,
        s.pavadinimas,
        s.kaina,
        s.miestas,
        (
            SELECT n.failo_kelias
            FROM nuotraukos n
            WHERE n.skelbimo_id = s.skelbimo_id
            ORDER BY n.nuotraukos_id
            LIMIT 1
        ) AS nuotrauka
    FROM skelbimai s
    JOIN modeliai m ON s.modelio_id = m.modelio_id
    LEFT JOIN varikliai v ON s.variklio_id = v.variklio_id
    WHERE " . implode(" AND ", $salygos) . "
    ORDER BY s.ikelimo_data DESC, s.skelbimo_id DESC
    LIMIT $limit
";

$uzklausa = $conn->prepare($sql);

if (count($parametrai) > 0) {
    $uzklausa->bind_param($tipai, ...$parametrai);
}

$uzklausa->execute();
$rezultatas = $uzklausa->get_result();

$skelbimai = [];

while ($eilute = $rezultatas->fetch_assoc()) {
    $skelbimai[] = $eilute;
}

echo json_encode($skelbimai, JSON_UNESCAPED_UNICODE);

?>

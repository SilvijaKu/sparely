
<?php

require "db.php";
header("Content-Type: application/json; charset=utf-8");

$id = (int) ($_GET["modelio_id"] ?? 0);

$uzklausa = $conn->prepare(
    "SELECT * FROM varikliai WHERE modelio_id = ?"
);

$uzklausa->bind_param("i", $id);
$uzklausa->execute();

$varikliai = $uzklausa->get_result()->fetch_all(MYSQLI_ASSOC);

echo json_encode($varikliai, JSON_UNESCAPED_UNICODE);

?>

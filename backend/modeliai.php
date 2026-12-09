
<?php

require "db.php";
header("Content-Type: application/json; charset=utf-8");

$id = (int) ($_GET["markes_id"] ?? 0);

$uzklausa = $conn->prepare(
    "SELECT * FROM modeliai WHERE markes_id = ?"
);

$uzklausa->bind_param("i", $id);
$uzklausa->execute();

$modeliai = $uzklausa->get_result()->fetch_all(MYSQLI_ASSOC);

echo json_encode($modeliai, JSON_UNESCAPED_UNICODE);

?>

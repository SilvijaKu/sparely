
<?php

require "db.php";
header("Content-Type: application/json; charset=utf-8");

$markes = $conn->query("SELECT * FROM markes")
    ->fetch_all(MYSQLI_ASSOC);

echo json_encode($markes, JSON_UNESCAPED_UNICODE);

?>

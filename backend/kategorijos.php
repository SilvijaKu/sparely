
<?php

require "db.php";
header("Content-Type: application/json; charset=utf-8");

$kategorijos = $conn->query("SELECT * FROM kategorijos")
    ->fetch_all(MYSQLI_ASSOC);

echo json_encode($kategorijos, JSON_UNESCAPED_UNICODE);

?>

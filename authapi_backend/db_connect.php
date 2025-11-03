<?php
$host = 'localhost';
$port = '5432';
$dbname = 'authapi';
$user = 'postgres';
$password = 'postgres';

// Connect to PostgreSQL
$conn_string = "host=$host port=$port dbname=$dbname user=$user password=$password";
$conn = pg_connect($conn_string);

if (!$conn) {
    die(json_encode(["success" => false, "message" => "Connection failed: " . pg_last_error()]));
}
?>

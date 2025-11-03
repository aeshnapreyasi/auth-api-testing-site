<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST,GET,OPTIONS");
header("Access-Control-Allow-Credentials: true");

include __DIR__ . '/../db_connect.php';

$data = json_decode(file_get_contents("php://input"));

$username = $data->username ?? '';
$email = $data->email ?? '';
$password = $data->password ?? '';

if (!$username || !$email || !$password) {
    echo json_encode(["success" => false, "message" => "All fields are required"]);
    exit();
}

// Check if user already exists
$query = "SELECT * FROM users WHERE username=$1 OR email=$2";
$result = pg_query_params($conn, $query, [$username, $email]);

if (!$result) {
    echo json_encode(["success" => false, "message" => "Query failed: " . pg_last_error($conn)]);
    exit();
}

if (pg_num_rows($result) > 0) {
    echo json_encode(["success" => false, "message" => "User already exists"]);
    exit();
}

// Insert new user
$insert_query = "INSERT INTO users(username, email, password) VALUES($1, $2, $3)";
$insert_result = pg_query_params($conn, $insert_query, [$username, $email, $password]);

if ($insert_result) {
    echo json_encode([
        "success" => true,
        "message" => "Registration successful",
        "username" => $username
    ]);
} else {
    echo json_encode(["success" => false, "message" => "Registration failed: " . pg_last_error($conn)]);
}

pg_close($conn);
?>

<?php
session_start();

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");

include __DIR__ . '/../db_connect.php';

// --- Handle preflight CORS request ---
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

// --- Read JSON input ---
$input = file_get_contents("php://input");

$data = json_decode($input, true);

$username = $data['username'] ?? '';
$password = $data['password'] ?? '';



if (!$username || !$password) {
    echo json_encode(["success" => false, "message" => "All fields are required"]);
    exit();
}

// --- Verify user credentials from PostgreSQL ---
$query = "SELECT * FROM users WHERE username=$1 AND password=$2";
$result = pg_query_params($conn, $query, [$username, $password]);

if (!$result) {
    echo json_encode(["success" => false, "message" => "Database query failed: " . pg_last_error($conn)]);
    exit();
}

if (pg_num_rows($result) > 0) {
    $user = pg_fetch_assoc($result);


    // --- Return success response ---
    echo json_encode([
        "success" => true,
        "message" => "Login successful",
        "username" => $user['username'],
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Invalid username or password"
    ]);
}

pg_close($conn);
?>

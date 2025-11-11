<?php
// conexion.php
// Ajusta $dbname si tu base de datos tiene otro nombre
$servername = "localhost";
$username   = "root";
$password   = "";
$dbname     = "delicias_colombianas";

// Mostrar errores durante desarrollo (quita estas 2 líneas en producción)
ini_set('display_errors', 1);
error_reporting(E_ALL);
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

// Crear conexión
$conn = new mysqli($servername, $username, $password, $dbname);

// Verificar conexión
if ($conn->connect_error) {
    die("❌ Error en la conexión a la base de datos: " . $conn->connect_error);
}

// Puedes activar este mensaje para probar si conecta correctamente
// echo "✅ Conexión exitosa a la base de datos delicias_colombianas.";
?>

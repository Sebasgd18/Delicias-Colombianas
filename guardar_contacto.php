<?php
include("conexion.php"); // Conecta a la base de datos

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Capturar los datos del formulario
    $nombre   = $_POST['nombre'] ?? '';
    $email    = $_POST['email'] ?? '';
    $telefono = $_POST['telefono'] ?? '';
    $asunto   = $_POST['asunto'] ?? '';
    $mensaje  = $_POST['mensaje'] ?? '';

    // Validar que los campos requeridos no estén vacíos
    if (empty($nombre) || empty($email) || empty($asunto) || empty($mensaje)) {
        echo "<script>
                alert('⚠️ Por favor completa todos los campos obligatorios.');
                window.history.back();
              </script>";
        exit;
    }

    // Insertar los datos en la tabla mensajes_contacto
    $sql = "INSERT INTO mensajes_contacto (nombre, email, telefono, asunto, mensaje)
            VALUES (?, ?, ?, ?, ?)";

    $stmt = $conn->prepare($sql);
    $stmt->bind_param("sssss", $nombre, $email, $telefono, $asunto, $mensaje);

    if ($stmt->execute()) {
        echo "<script>
                alert('✅ Tu mensaje fue enviado correctamente. ¡Gracias por contactarnos!');
                window.location.href='contacto.html';
              </script>";
    } else {
        echo "<script>
                alert('❌ Error al guardar el mensaje. Intenta nuevamente.');
                window.history.back();
              </script>";
    }

    $stmt->close();
    $conn->close();
} else {
    echo "<script>
            alert('❌ Método de acceso no permitido.');
            window.history.back();
          </script>";
}
?>

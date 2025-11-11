<?php
// reservar.php - Confirmación de reservas

ini_set('display_errors', 1);
error_reporting(E_ALL);

$mensaje = "";
$reserva = [];

// Procesar formulario si es POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nombre   = trim($_POST['nombre'] ?? '');
    $email    = trim($_POST['email'] ?? '');
    $telefono = trim($_POST['telefono'] ?? '');
    $personas = intval($_POST['personas'] ?? 0);
    $fecha    = trim($_POST['fecha'] ?? '');
    $hora     = trim($_POST['hora'] ?? '');

    // Validaciones básicas
    $errores = [];
    if ($nombre === '') $errores[] = "El nombre es obligatorio.";
    if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) $errores[] = "Correo inválido.";
    if ($telefono === '') $errores[] = "El teléfono es obligatorio.";
    if ($personas <= 0) $errores[] = "Indica el número de personas.";
    if ($fecha === '') $errores[] = "La fecha es obligatoria.";
    if ($hora === '') $errores[] = "La hora es obligatoria.";

    if (empty($errores)) {
        require_once __DIR__ . '/conexion.php';

        if (!isset($conn) || !($conn instanceof mysqli)) {
            $mensaje = "Error interno: no hay conexión con la base de datos.";
        } else {
            $stmt = $conn->prepare("INSERT INTO reservas (nombre, email, telefono, personas, fecha, hora) VALUES (?, ?, ?, ?, ?, ?)");
            if ($stmt) {
                $stmt->bind_param("sssiss", $nombre, $email, $telefono, $personas, $fecha, $hora);
                if ($stmt->execute()) {
                    $mensaje = "¡Reserva guardada con éxito!";
                    $reserva = [
                        'nombre'   => $nombre,
                        'email'    => $email,
                        'telefono' => $telefono,
                        'personas' => $personas,
                        'fecha'    => $fecha,
                        'hora'     => $hora
                    ];
                } else {
                    $mensaje = "Error al guardar la reserva.";
                }
                $stmt->close();
            } else {
                $mensaje = "Error en la consulta.";
            }
            $conn->close();
        }
    } else {
        $mensaje = implode(' ', $errores);
    }
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Confirmación de Reserva - Delicias Colombianas</title>
  <link rel="stylesheet" href="css/reservar.css?v=1.0">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
</head>

<body>
  <main class="confirm-wrapper">
    <div class="card-confirm">
      <div class="icon"><i class="fa-solid fa-circle-check"></i></div>

      <?php if ($mensaje !== ""): ?>
        <h2><?= htmlspecialchars($mensaje, ENT_QUOTES, 'UTF-8') ?></h2>

        <?php if (!empty($reserva)): ?>
          <p>Gracias por confiar en <b>Delicias Colombianas</b>. Hemos recibido tu reserva.</p>

          <div class="resumen">
            <h3>📋 Detalles de tu reserva</h3>
            <p><b>Nombre:</b> <?= htmlspecialchars($reserva['nombre']) ?></p>
            <p><b>Email:</b> <?= htmlspecialchars($reserva['email']) ?></p>
            <p><b>Teléfono:</b> <?= htmlspecialchars($reserva['telefono']) ?></p>
            <p><b>Personas:</b> <?= htmlspecialchars($reserva['personas']) ?></p>
            <p><b>Fecha:</b> <?= htmlspecialchars($reserva['fecha']) ?></p>
            <p><b>Hora:</b> <?= htmlspecialchars($reserva['hora']) ?></p>
          </div>
        <?php else: ?>
          <p>⚠ <?= htmlspecialchars($mensaje) ?></p>
        <?php endif; ?>

      <?php else: ?>
        <h2>Confirmación de reserva</h2>
        <p>No se ha recibido ninguna reserva todavía.</p>
      <?php endif; ?>

      <a href="index.html" class="btn-custom">⬅ Volver al inicio</a>
    </div>
  </main>
</body>
</html>

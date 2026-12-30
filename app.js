const express = require("express");
const app = express();
const usuarioRoutes = require("./routes/usuario.routes");

app.use(express.json()); // Para leer JSON en las peticiones

// Rutas principales
app.use("/api/usuarios", usuarioRoutes);

// Solo abre el puerto con "node app.js". Las pruebas importan la app sin arrancar el servidor.
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`El servidor está ejecutándose en http://localhost:${PORT}`);
  });
}

module.exports = app;

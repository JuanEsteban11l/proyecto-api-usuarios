const express = require("express");
const app = express();
const usuarioRoutes = require("./routes/usuario.routes");

app.use(express.json()); // Para leer JSON en las peticiones

// Rutas principales
app.use("/api/usuarios", usuarioRoutes);

// Puerto del servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`El servidor está ejecutándose en http://localhost:${PORT}`);
});

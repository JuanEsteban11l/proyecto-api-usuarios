const express = require("express");
const router = express.Router();
const usuarioController = require("../controllers/usuario.controller");


// Ruta de login (no requiere autenticación)
router.post("/login", usuarioController.login);

// Middleware de autenticación básica para todas las demás rutas
router.use(usuarioController.authBasic);

// Rutas de usuarios
router.get("/", usuarioController.obtenerUsuarios);
router.get("/:id", usuarioController.obtenerUsuarioPorId);
router.post("/", usuarioController.crearUsuario);
router.put("/:id", usuarioController.actualizarUsuario);
router.delete("/:id", usuarioController.eliminarUsuario);

module.exports = router;

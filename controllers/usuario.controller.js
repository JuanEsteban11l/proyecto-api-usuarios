const usuarioModel = require("../models/usuario.model");

// Middleware de autenticación básica
exports.authBasic = (req, res, next) => {
  const auth = req.headers['authorization'];
  if (!auth || !auth.startsWith('Basic ')) {
    return res.status(401).json({ mensaje: 'Falta autenticación' });
  }
  const base64 = auth.split(' ')[1];
  const [email, password] = Buffer.from(base64, 'base64').toString().split(':');
  const usuario = usuarioModel.getAll().find(u => u.email === email && u.password === password);
  if (!usuario) {
    return res.status(401).json({ mensaje: 'Credenciales inválidas' });
  }
  req.usuario = usuario;
  next();
};

// Ruta de login
exports.login = (req, res) => {
  const { email, password } = req.body;
  const usuario = usuarioModel.getAll().find(u => u.email === email && u.password === password);
  if (!usuario) {
    return res.status(401).json({ mensaje: 'Credenciales inválidas' });
  }
  res.json({ mensaje: 'Login exitoso', usuario });
};

// Obtener todos los usuarios
exports.obtenerUsuarios = (req, res) => {
  res.json(usuarioModel.getAll());
};

// Obtener un usuario por ID
exports.obtenerUsuarioPorId = (req, res) => {
  const id = parseInt(req.params.id);
  const usuario = usuarioModel.getById(id);

  if (!usuario) {
    return res.status(404).json({ mensaje: "Usuario no encontrado" });
  }
  res.json(usuario);
};

// Crear un nuevo usuario
exports.crearUsuario = (req, res) => {
  try {
    const nuevoUsuario = usuarioModel.create(req.body);
    res.status(201).json({ mensaje: "Usuario agregado correctamente", usuario: nuevoUsuario });
  } catch (err) {
    res.status(400).json({ mensaje: err.message });
  }
};

// Actualizar un usuario
exports.actualizarUsuario = (req, res) => {
  const id = parseInt(req.params.id);
  const { nombre, email } = req.body;
  const usuario = usuarioModel.update(id, { nombre, email });

  if (!usuario) {
    return res.status(404).json({ mensaje: "Usuario no encontrado" });
  }

  res.json({ mensaje: "Usuario actualizado correctamente", usuario });
};

// Eliminar un usuario
exports.eliminarUsuario = (req, res) => {
  const id = parseInt(req.params.id);
  const usuarios = usuarioModel.getAll();

  if (usuarios.length === 1) {
    return res.status(400).json({ mensaje: "No se puede eliminar el último usuario" });
  }

  const eliminado = usuarioModel.remove(id);

  if (!eliminado) {
    return res.status(404).json({ mensaje: "Usuario no encontrado" });
  }

  res.json({ mensaje: "Usuario eliminado correctamente" });
};

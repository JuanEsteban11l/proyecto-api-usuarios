const usuarioModel = require("../models/usuario.model");

// Los errores previstos traen su código (400, 409). Cualquier otro lo gestiona Express como error 500.
function responderError(err, res) {
  if (!err.estado) throw err;
  res.status(err.estado).json({ mensaje: err.message });
}

// Middleware de autenticación básica
exports.authBasic = async (req, res, next) => {
  const auth = req.headers['authorization'];
  if (!auth || !auth.startsWith('Basic ')) {
    return res.status(401).json({ mensaje: 'Falta autenticación' });
  }
  const credenciales = Buffer.from(auth.slice('Basic '.length), 'base64').toString();
  // Se separa solo en el primer ":", porque la contraseña puede contener otros
  const corte = credenciales.indexOf(':');
  const usuario = await usuarioModel.verificarCredenciales(credenciales.slice(0, corte), credenciales.slice(corte + 1));
  if (!usuario) {
    return res.status(401).json({ mensaje: 'Credenciales inválidas' });
  }
  req.usuario = usuario;
  next();
};

// Ruta de login
exports.login = async (req, res) => {
  const { email, password } = req.body ?? {};
  const usuario = await usuarioModel.verificarCredenciales(email, password);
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
exports.crearUsuario = async (req, res) => {
  try {
    const nuevoUsuario = await usuarioModel.create(req.body ?? {});
    res.status(201).json({ mensaje: "Usuario agregado correctamente", usuario: nuevoUsuario });
  } catch (err) {
    responderError(err, res);
  }
};

// Actualizar un usuario
exports.actualizarUsuario = (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const usuario = usuarioModel.update(id, req.body ?? {});
    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }
    res.json({ mensaje: "Usuario actualizado correctamente", usuario });
  } catch (err) {
    responderError(err, res);
  }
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

// Simulamos una base de datos en memoria con un array y funciones de acceso
const bcrypt = require("bcryptjs");

const RONDAS = 10; // Cuánto trabajo cuesta calcular cada hash: más rondas, más difícil de adivinar

// Usuarios de demostración. Se guarda el hash, nunca la contraseña original.
const usuarios = [
  { id: 1, nombre: "Juan", email: "juan@gmail.com", passwordHash: bcrypt.hashSync("1234", RONDAS) },
  { id: 2, nombre: "Ana", email: "ana@gmail.com", passwordHash: bcrypt.hashSync("abcd", RONDAS) }
];

let nextId = Math.max(...usuarios.map(u => u.id)) + 1;

// Lo único que sale del modelo: una copia sin el hash
function publico({ id, nombre, email }) {
  return { id, nombre, email };
}

function errorConEstado(mensaje, estado) {
  return Object.assign(new Error(mensaje), { estado });
}

function esTexto(valor) {
  return typeof valor === "string" && valor.trim() !== "";
}

function comprobarEmailLibre(email, idActual) {
  if (usuarios.some(u => u.email === email && u.id !== idActual)) {
    throw errorConEstado("El email ya está registrado", 409);
  }
}

function getAll() {
  return usuarios.map(publico);
}

function getById(id) {
  const usuario = usuarios.find(u => u.id === id);
  return usuario ? publico(usuario) : null;
}

// Devuelve el usuario si el email y la contraseña coinciden, o null si no
async function verificarCredenciales(email, password) {
  const usuario = usuarios.find(u => u.email === email);
  if (!usuario || !esTexto(password)) return null;
  return (await bcrypt.compare(password, usuario.passwordHash)) ? publico(usuario) : null;
}

async function create({ nombre, email, password }) {
  if (![nombre, email, password].every(esTexto)) throw errorConEstado("Faltan datos", 400);
  const passwordHash = await bcrypt.hash(password, RONDAS);
  comprobarEmailLibre(email);
  const nuevo = { id: nextId++, nombre, email, passwordHash };
  usuarios.push(nuevo);
  return publico(nuevo);
}

function update(id, { nombre, email }) {
  const usuario = usuarios.find(u => u.id === id);
  if (!usuario) return null;
  if ([nombre, email].some(v => v !== undefined && !esTexto(v))) throw errorConEstado("Datos inválidos", 400);
  if (email !== undefined) comprobarEmailLibre(email, id);
  if (nombre !== undefined) usuario.nombre = nombre;
  if (email !== undefined) usuario.email = email;
  return publico(usuario);
}

function remove(id) {
  const index = usuarios.findIndex(u => u.id === id);
  if (index === -1) return false;
  usuarios.splice(index, 1);
  return true;
}

module.exports = { getAll, getById, verificarCredenciales, create, update, remove };

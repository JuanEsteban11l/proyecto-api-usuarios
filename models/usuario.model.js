// Simulamos una base de datos en memoria con un array y funciones de acceso

const usuarios = [
  { id: 1, nombre: "Juan", email: "juan@gmail.com", password: "1234" },
  { id: 2, nombre: "Ana", email: "ana@gmail.com", password: "abcd" }
];

let nextId = usuarios.length ? Math.max(...usuarios.map(u => u.id)) + 1 : 1;

function getAll() {
  // Devolver copia para evitar mutaciones externas
  return usuarios.slice();
}

function getById(id) {
  if (typeof id !== 'number') return null;
  return usuarios.find(u => u.id === id) || null;
}


function create({ nombre, email, password }) {
  if (!nombre || !email || !password) throw new Error('Faltan datos');
  const nuevo = { id: nextId++, nombre, email, password };
  usuarios.push(nuevo);
  return nuevo;
}

function update(id, data) {
  const usuario = getById(id);
  if (!usuario) return null;
  if (data.nombre !== undefined) usuario.nombre = data.nombre;
  if (data.email !== undefined) usuario.email = data.email;
  return usuario;
}

function remove(id) {
  const index = usuarios.findIndex(u => u.id === id);
  if (index === -1) return false;
  usuarios.splice(index, 1);
  return true;
}

module.exports = { getAll, getById, create, update, remove };
  
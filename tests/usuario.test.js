const request = require("supertest");
const express = require("express");

let app;
const authHeader = "Basic " + Buffer.from("juan@gmail.com:1234").toString("base64");

describe("Pruebas de API de usuarios", () => {
  beforeEach(() => {
    jest.resetModules();
    const usuarioRoutes = require("../routes/usuario.routes");
    app = express();
    app.use(express.json());
    app.use("/api/usuarios", usuarioRoutes);
  });

  test("POST /api/usuarios/login debe permitir login con credenciales correctas", async () => {
    const res = await request(app)
      .post("/api/usuarios/login")
      .send({ email: "juan@gmail.com", password: "1234" });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("mensaje", "Login exitoso");
  });

  test("GET /api/usuarios debe devolver una lista de usuarios", async () => {
    const res = await request(app)
      .get("/api/usuarios")
      .set("Authorization", authHeader);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
  
  test("GET /api/usuarios/:id debe devolver un usuario por su ID", async () => {
  const res = await request(app)
      .get("/api/usuarios/1")
      .set("Authorization", authHeader);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("id", 1);
    expect(res.body).toHaveProperty("nombre");
    expect(res.body).toHaveProperty("email");
  });

  test("POST /api/usuarios debe crear un nuevo usuario", async () => {
    const res = await request(app)
      .post("/api/usuarios")
      .set("Authorization", authHeader)
      .send({ nombre: "Carlos", email: "carlos@gmail.com", password: "1234" });
    
    expect(res.statusCode).toBe(201);
    expect(res.body.usuario).toHaveProperty("nombre", "Carlos");
  });

  test("PUT /api/usuarios/:id debe actualizar un usuario existente", async () => {
    const res = await request(app)
      .put("/api/usuarios/1")
      .set("Authorization", authHeader)
      .send({ nombre: "Juan Actualizado" });

    expect(res.statusCode).toBe(200);
    expect(res.body.usuario).toHaveProperty("nombre", "Juan Actualizado");
  });

  test("DELETE /api/usuarios/:id debe eliminar un usuario existente", async () => {
    const res = await request(app)
      .delete("/api/usuarios/2")
      .set("Authorization", authHeader);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("mensaje", "Usuario eliminado correctamente");
  });
});

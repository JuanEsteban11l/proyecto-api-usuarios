const request = require("supertest");

let app;
const authHeader = "Basic " + Buffer.from("juan@gmail.com:1234").toString("base64");

describe("Pruebas de API de usuarios", () => {
  beforeEach(() => {
    jest.resetModules();
    app = require("../app");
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

  test("Ninguna respuesta incluye la contraseña ni su hash", async () => {
    const respuestas = [
      await request(app).post("/api/usuarios/login").send({ email: "juan@gmail.com", password: "1234" }),
      await request(app).get("/api/usuarios").set("Authorization", authHeader),
      await request(app).get("/api/usuarios/1").set("Authorization", authHeader),
      await request(app).post("/api/usuarios").set("Authorization", authHeader)
        .send({ nombre: "Carlos", email: "carlos@gmail.com", password: "4321" }),
      await request(app).put("/api/usuarios/1").set("Authorization", authHeader).send({ nombre: "Juan" })
    ];

    for (const res of respuestas) {
      expect(res.statusCode).toBeLessThan(300);
      expect(JSON.stringify(res.body)).not.toMatch(/password|\$2[aby]\$/);
    }
  });

  test("Rechaza credenciales incorrectas o ausentes", async () => {
    const incorrecta = await request(app).post("/api/usuarios/login").send({ email: "juan@gmail.com", password: "mala" });
    const vacia = await request(app).post("/api/usuarios/login");
    const sinCabecera = await request(app).get("/api/usuarios");

    expect([incorrecta.statusCode, vacia.statusCode, sinCabecera.statusCode]).toEqual([401, 401, 401]);
  });

  test("Un usuario nuevo puede entrar aunque su contraseña tenga dos puntos", async () => {
    await request(app).post("/api/usuarios").set("Authorization", authHeader)
      .send({ nombre: "Luz", email: "luz@gmail.com", password: "a:b:c" });
    const cabecera = "Basic " + Buffer.from("luz@gmail.com:a:b:c").toString("base64");

    const res = await request(app).get("/api/usuarios").set("Authorization", cabecera);
    expect(res.statusCode).toBe(200);
  });

  test("No permite emails repetidos ni datos incompletos", async () => {
    const enviar = datos => request(app).post("/api/usuarios").set("Authorization", authHeader).send(datos);
    const repetido = await enviar({ nombre: "Otra", email: "ana@gmail.com", password: "1234" });
    const incompleto = await enviar({ nombre: "Otra" });
    const cambio = await request(app).put("/api/usuarios/1").set("Authorization", authHeader).send({ email: "ana@gmail.com" });

    expect([repetido.statusCode, incompleto.statusCode, cambio.statusCode]).toEqual([409, 400, 409]);
  });
});

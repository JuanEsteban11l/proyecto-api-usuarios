# API de Usuarios

API RESTful desarrollada con Node.js y Express para gestionar usuarios en memoria. Incluye autenticación básica, operaciones CRUD y pruebas automatizadas con Jest y Supertest.

## Tecnologías
- Node.js + Express para el servidor
- Jest + Supertest para pruebas automatizadas
- Autenticación básica HTTP
- Contraseñas guardadas como hash con bcrypt; ninguna respuesta las devuelve
- Datos almacenados en un array: se reinician al apagar el servidor
- El patrón de arquitectura usado es MVC, principalmente por su orden y separación de responsabilidades

## Instalación

1. Clona el repositorio o descarga los archivos.
2. Instala las dependencias:
	 ```powershell
	 npm install
	 ```

## Uso

1. Inicia el servidor:
	 ```powershell
	 node app.js
	 ```
2. El servidor estará disponible en `http://localhost:3000`.

## Autenticación

Todas las rutas (excepto `/login`) requieren autenticación básica. Se debe enviar el header `Authorization: Basic <base64>` donde `<base64>` es la codificación en base64 de `email:password`.

Ejemplo para el usuario de demostración:
- Email: `juan@gmail.com`
- Password: `1234`
- Base64: `amFuQGdtYWlsLmNvbToxMjM0`

En Thunder Client, se puede usar la pestaña Auth > Basic y poner el email y password directamente.

## Endpoints

### Login
- **POST /api/usuarios/login**
	- Body:
		```json
		{
			"email": "juan@gmail.com",
			"password": "1234"
		}
		```
	- No requiere autenticación. Verifica credenciales y devuelve el usuario, sin la contraseña, si son correctas.

### Usuarios (requiere autenticación básica)
- **GET /api/usuarios**
	- Devuelve la lista de usuarios.
- **GET /api/usuarios/:id**
	- Devuelve un usuario por su ID.
- **POST /api/usuarios**
	- Crea un nuevo usuario. Body:
		```json
		{
			"nombre": "Carlos",
			"email": "carlos@gmail.com",
			"password": "4321"
		}
		```
- **PUT /api/usuarios/:id**
	- Actualiza los datos de un usuario existente. Body:
		```json
		{
			"nombre": "Carlos Ruiz"
		}
		```
- **DELETE /api/usuarios/:id**
	- Elimina un usuario por su ID.

### Códigos de error
- **400**: faltan datos o no son válidos
- **401**: faltan las credenciales o son incorrectas
- **404**: el usuario no existe
- **409**: el email ya está registrado

## Ejemplo de uso en Thunder Client

1. Haz login para verificar credenciales:
	 - Método: POST
	 - URL: `http://localhost:3000/api/usuarios/login`
	 - Body: email y password
	 - Sin autenticación

2. Para las demás rutas, se usa Auth > Basic:
	 - Username: `juan@gmail.com`
	 - Password: `1234`

## Pruebas

Para ejecutar las pruebas automatizadas:

```powershell
npm test
```

Las pruebas cubren todos los endpoints y validan el funcionamiento correcto de la API.

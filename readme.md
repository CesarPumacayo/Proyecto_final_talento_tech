# TP Final - API REST de Productos

API REST desarrollada con Node.js, Express y Firestore, con autenticación JWT, para la administración de productos (CRUD).

## Tecnologías

- Node.js + Express
- Firebase Firestore (base de datos en la nube)
- JWT (jsonwebtoken) para autenticación
- CORS, body-parser, dotenv

## Instalación

1. Cloná el repositorio:
```bash
git clone <url-del-repo>
cd tp-final
```

2. Instalá las dependencias:
```bash
npm install
```

3. Creá un archivo `.env` en la raíz con las siguientes variables:

PORT=3000
JWT_SECRET=tu_clave_secreta
FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=


4. Iniciá el servidor:
```bash
npm run start
```

El servidor corre por defecto en `http://localhost:3000`.

## Endpoints

### Auth

| Método | Ruta | Descripción | Body |
|--------|------|-------------|------|
| POST | `/auth/login` | Login y obtención de token JWT | `{ "username": "admin", "password": "1234" }` |

### Productos

| Método | Ruta | Descripción | Protegida |
|--------|------|-------------|-----------|
| GET | `/api/products` | Lista todos los productos | No |
| GET | `/api/products/:id` | Obtiene un producto por ID | No |
| POST | `/api/products/create` | Crea un nuevo producto | Sí (Bearer token) |
| DELETE | `/api/products/:id` | Elimina un producto | Sí (Bearer token) |

### Autenticación en rutas protegidas

Enviar el token obtenido en `/auth/login` en el header:
key            |      value
Authorization: |   Bearer [token ingresado]

## Códigos de error

| Código | Descripción |
|--------|-------------|
| 400 | Datos faltantes o inválidos en la petición |
| 401 | Token no proporcionado o credenciales inválidas |
| 403 | Token inválido o expirado |
| 404 | Ruta o recurso no encontrado |
| 500 | Error interno del servidor |

## Usuario de prueba
```
username: admin
password: 1234
```
# 🎬 Movie listing

Aplicación web full stack para la gestión y visualización de películas.
Permite listar, crear y eliminar películas mediante una interfaz sencilla y moderna conectada a una base de datos MongoDB Atlas.

## 📚 Tabla de Contenidos

## 📝 Introducción

Movies listing es una aplicación que permite visualizar una lista de películas, crear nuevas y eliminarlas desde un panel web.
El backend maneja las operaciones CRUD con Express y Mongoose, mientras que el frontend consume la API usando Axios y renderiza las películas en tarjetas visuales.

## 🌟 Características
```bash
📜 Listado de películas con información detallada (título, director, año, rating, etc.).

🎬 Formulario para agregar nuevas películas con validaciones.

❌ Eliminación de películas por ID.

💾 Conexión con base de datos MongoDB Atlas.

🎨 Interfaz moderna con HTML, CSS y Bootstrap.

🔄 Comunicación entre frontend y backend mediante Axios.
```
## 💻 Tecnologías Utilizadas

### Backend
```bash
Node.js

Express.js

MongoDB + Mongoose

Morgan (logger)

CORS

Dotenv

Nodemon (desarrollo)
```

### Frontend
```bash
HTML5 / CSS3 / JavaScript

Bootstrap

Axios

Webpack

Live Server
```
## 📁 Estructura del Proyecto
```bash
project/
│
├── back/
│   ├── src/
│   │   ├── config/
│   │   │   └── dbCon.js
│   │   ├── controllers/
│   │   │   └── moviesController.js
│   │   ├── models/
│   │   │   └── Movies.js
│   │   ├── routes/
│   │   │   └── index.js
│   │   ├── services/
│   │   │   └── moviesServices.js
│   │   └── server.js
│   ├── index.js
│   └── package.json
│
├── front/
│   ├── public/
│   │   └── bundle.js
│   ├── src/
│   │   ├── form.js
│   │   ├── renderCards.js
│   │   ├── index.js
│   │   └── ...
│   ├── styles/
│   │   ├── styles.css
│   │   ├── form.css
│   │   ├── reset.css
│   │   └── ...
│   ├── index.html
│   ├── form.html
│   ├── Contacto.html
│   ├── Historia del cine.html
│   └── package.json
```

## ⚙️ Instalación y Ejecución
```bash
1️⃣ Clona el repositorio
git clone https://github.com/usuario/Movie-listing.git
cd Movie-listing

2️⃣ Instala dependencias del backend
cd back
npm install

3️⃣ Instala dependencias del frontend
cd ../front
npm install

4️⃣ Inicia el backend
cd ../back
npm start


Por defecto se ejecuta en http://localhost:3000

5️⃣ Inicia el frontend
cd ../front
npm start


Esto abrirá automáticamente la aplicación en el navegador.
```
## 🔐 Configuración
```bash
Crea un archivo .env dentro del directorio back/ con la siguiente variable:

MONGO_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/Movies
```
## 🔁 Rutas del Backend
### Método	Ruta	    Descripción
```bash
GET	        /movies	    Obtiene todas las películas.
POST	    /movies	    Crea una nueva película.
DELETE	    /movies/:id	Elimina una película por su ID.
```

## 🖥️ Uso del Frontend
### Página principal
```bash
Muestra todas las películas obtenidas desde el backend.
```

### Página de formulario
```bash
Permite crear nuevas películas completando todos los campos requeridos.

Se valida que:

El año tenga 4 dígitos.

Se seleccione al menos un género.

Todos los campos estén completos.
```

### Otras páginas
```bash
Historia del cine: información general sobre la evolución del cine.

Contacto: información de contacto y sucursales.
```
## 📦 Ejemplo de Peticiones
```bash
Crear película (POST)
{
  "title": "Inception",
  "year": 2010,
  "director": "Christopher Nolan",
  "duration": "148 min",
  "genre": ["Ciencia ficción", "Acción"],
  "rate": 8.8,
  "poster": "https://image.url/inception.jpg"
}
```

## 🧩 Problemas Comunes
```bash
Error	Causa posible	Solución
MongooseError: connection failed	URI de MongoDB incorrecta o sin conexión	Verifica MONGO_URI en .env
CORS error	Backend sin permisos de origen cruzado	Asegúrate de usar app.use(cors())
400 Faltan datos obligatorios	Campos vacíos en el formulario	Completa todos los campos antes de enviar
👨‍💻 Autor
```

## 🪶 Licencia

Este proyecto está bajo la licencia ISC.

Agustín Franco Galvez
📧 agustingalvez0901@gmail.com

📍 Santa Fe (Capital), Argentina


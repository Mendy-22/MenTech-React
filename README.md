# MenTech - Celulares Gamer

Tienda online de celulares gamer desarrollada en React como proyecto final del curso de React JS de Talento Tech.

**Sitio publicado:** https://mentech-react.netlify.app

## Funcionalidades

- Catálogo de productos leído desde Firebase Firestore: ofertas en Inicio y catálogo completo en Productos.
- Carrito de compras con Context API: agregar, sumar, restar, eliminar y vaciar, con tope según el stock.
- Login y registro con Firebase Authentication, manejado con AuthContext.
- Rutas protegidas: el panel de Gestión solo es accesible para usuarios autenticados.
- Gestión de productos (CRUD): crear, editar y eliminar, con validaciones.
- Gestión de cupones: crear y eliminar.
- Página Nosotros con el equipo leído desde Firestore.
- Indicadores de carga y mensajes de error en todas las lecturas.
- Diseño responsivo con flexbox.

## Tecnologías

React, Vite, React Router, Firebase (Firestore y Authentication) y Netlify.

## Instalación y ejecución local

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/Mendy-22/mentech-react.git
   cd mentech-react
   ```
2. Instalar las dependencias:
   ```bash
   npm install
   ```
3. Crear un archivo `.env.local` en la raíz del proyecto con los datos de un proyecto de Firebase:
   ```
   VITE_FIREBASE_API_KEY=
   VITE_FIREBASE_AUTH_DOMAIN=
   VITE_FIREBASE_PROJECT_ID=
   VITE_FIREBASE_STORAGE_BUCKET=
   VITE_FIREBASE_MESSAGING_SENDER_ID=
   VITE_FIREBASE_APP_ID=
   ```
   En Firebase hay que habilitar Firestore Database y el método de acceso Correo electrónico/contraseña en Authentication.
4. Levantar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
5. Abrir http://localhost:5173 en el navegador.

## Estructura del proyecto

```
src/
├── components/   Componentes reutilizables (Item, Carrito, Nav, formularios, etc.)
├── context/      CarritoContext y AuthContext
├── firebase/     Configuración de Firebase
├── pages/        Páginas: Inicio, Productos, Nosotros, Login y Gestión
├── App.jsx       Rutas de la aplicación
└── main.jsx      Punto de entrada y providers
```

## Autor

Ismael Mendy - [GitHub](https://github.com/Mendy-22)
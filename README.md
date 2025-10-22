# 🔐 Auth Client - Proyecto Laboratorio

Una aplicación de autenticación completa desarrollada con React 18, que permite registrar usuarios, iniciar sesión, mostrar el perfil del usuario autenticado y cerrar sesión.

## 🚀 Características

- ✅ **Registro de usuarios** con formulario completo
- ✅ **Inicio de sesión** con validación
- ✅ **Perfil de usuario** con información detallada
- ✅ **Cierre de sesión** seguro
- ✅ **Rutas protegidas** con autenticación
- ✅ **Manejo de cookies** para tokens JWT
- ✅ **Diseño responsivo** con Tailwind CSS
- ✅ **Context API** para estado global
- ✅ **Hooks personalizados** para reutilización

## 🛠️ Tecnologías Utilizadas

- **React 18** - Framework principal
- **Vite** - Herramienta de construcción
- **React Router DOM** - Navegación entre rutas
- **Axios** - Peticiones HTTP al backend
- **Tailwind CSS** - Framework de estilos
- **Context API** - Manejo de estado global

## 📁 Estructura del Proyecto

```
src/
├── features/
│   ├── auth/
│   │   ├── hooks/
│   │   │   └── useAuth.js
│   │   ├── services/
│   │   │   └── authService.js
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   └── context/
│   │       └── AuthContext.jsx
│   └── profile/
│       ├── hooks/
│       │   └── useProfile.js
│       ├── services/
│       │   └── profileService.js
│       └── pages/
│           └── Profile.jsx
├── components/
│   └── ProtectedRoute.jsx
├── router.jsx
├── App.jsx
└── main.ts
```

## 🚀 Instalación y Uso

### 1. Instalar dependencias
```bash
npm install
```

### 2. Ejecutar en modo desarrollo
```bash
npm run dev
```

### 3. Construir para producción
```bash
npm run build
```

## 🌐 Backend API

La aplicación se conecta con el backend en:
```
https://reflexoperu-v3.marketingmedico.vip/backend/public/api/
```

### Endpoints disponibles:

- **POST** `/register` - Registrar nuevo usuario
- **POST** `/login` - Iniciar sesión
- **GET** `/profile` - Obtener perfil del usuario
- **DELETE** `/logout` - Cerrar sesión

## 🔐 Funcionalidades de Seguridad

- **Cookies seguras** para almacenar tokens JWT
- **Protección de rutas** con componente ProtectedRoute
- **Validación automática** de tokens
- **Limpieza automática** de sesión en caso de error

## 📱 Rutas de la Aplicación

- `/` - Redirige a `/login`
- `/login` - Página de inicio de sesión
- `/register` - Página de registro
- `/profile` - Página de perfil (protegida)

## 🎨 Diseño

La aplicación utiliza **Tailwind CSS** para un diseño moderno y responsivo:

- Formularios elegantes con validación visual
- Componentes reutilizables
- Diseño mobile-first
- Estados de carga y error
- Colores consistentes y accesibles

## 🔧 Configuración

### Variables de entorno
No se requieren variables de entorno adicionales, ya que la URL del backend está configurada directamente en los servicios.

### Cookies
El token JWT se almacena automáticamente en las cookies del navegador con las siguientes características:
- **Segura**: Solo se transmite por HTTPS
- **HttpOnly**: No accesible por JavaScript (mayor seguridad)
- **SameSite**: Protección contra ataques CSRF

## 🧪 Pruebas

Para probar la aplicación:

1. **Registro**: Ve a `/register` y crea una nueva cuenta
2. **Login**: Ve a `/login` e inicia sesión
3. **Perfil**: Una vez autenticado, serás redirigido a `/profile`
4. **Logout**: Usa el botón "Cerrar Sesión" en el perfil

## 📋 Datos de Prueba

Para el registro, puedes usar estos datos de ejemplo:
- **Documento**: 7259991
- **Nombre**: Ciro
- **Apellido Paterno**: Flores
- **Apellido Materno**: Torres
- **Email**: torres13@gmail.com
- **Teléfono**: 9933701
- **Usuario**: TCiroF
- **Contraseña**: 12345678

## 🚀 Despliegue

Para desplegar la aplicación:

```bash
npm run build
```

Los archivos estáticos se generarán en la carpeta `dist/` y pueden ser servidos por cualquier servidor web estático.

---

¡Disfruta usando la aplicación de autenticación! 🎉


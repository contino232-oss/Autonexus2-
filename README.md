# AUTONEXUS - Repuestos Automotores
**Jonathan Contino**

## Links
- Repo: https://github.com/contino232-oss/Autonexus2
- Web: https://contino232-oss.github.io/Autonexus2-/#/login

## Admin para corregir
- Email: `admin@autonexus.com`
- Clave: `admin123`

## Cliente
Registrarse desde Login, queda como `cliente` automáticamente.

## Cupones
- `BIENVENIDO10` - 10% OFF
- `AUTONEXUS20` - 20% OFF

## Qué hace
- Inicio: ofertas
- Productos: listado + buscador + carrito
- Carrito: aplicar cupón y ver total con descuento
- Equipo
- Gestión Productos (solo Admin): crear, editar, eliminar
- Gestión Cupones (solo Admin): crear, eliminar

## Firebase - Emulado

Firebase lo emulé con localStorage porque GitHub Pages es estático y no tiene backend. La app usa las mismas funciones que Firestore, así que para pasar a Firestore real solo cambio un archivo. Lo hice así para que la demo no dependa de internet ni de la consola y ande siempre.

Es un Adapter, misma interfaz que Firestore.

Archivo: `src/firebase/firebase.js`
- `getProductos`, `guardarProductos`
- `getCupones`, `guardarCupones`
- `getEquipo`

## Archivos
- `src/firebase/firebase.js` - Emulación Firebase
- `src/context/AuthContext.jsx` - Login y roles
- `src/context/StoreContext.jsx` - Productos, Cupones, Carrito
- `src/App.jsx` - Toda la app

## Correr en local
```bash
npm install
npm run dev

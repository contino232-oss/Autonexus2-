# AUTONEXUS2 - Jonathan Contino

Tienda de repuestos para autos en Wilde, Avellaneda.

**Web:** https://contino232-oss.github.io/Autonexus2-/#/
**Repo:** https://github.com/contino232-oss/Autonexus2

## Accesos para probar

### ADMIN
- **Email:** admin@autonexus.com
- **Clave:** admin123

El admin puede entrar a Gestión, agregar / eliminar productos y crear / eliminar cupones.

### CLIENTE
Registrarse desde Login, queda como cliente automáticamente.
El cliente puede buscar, filtrar por categoría, agregar al carrito y aplicar cupones.

## Cupones activos

- `DESCUENTO10` - 10% OFF
- `AUTONEXUS20` - 20% OFF
- `ENVIOGRATIS` - 5% OFF

Para probar: agregar un producto al carrito, poner el código en el campo de cupón y tocar Aplicar Cupón. El total con descuento se muestra en verde.

## Funcionalidades

- Home con buscador y filtro por categoría
- Carrito con cantidades y total
- Login / Registro con roles (admin / cliente)
- Gestión de productos solo para admin
- Gestión de cupones solo para admin
- Modo oscuro (Luces ON / OFF)
- Clima según ubicación
- Sección Nosotros y Contacto
- Footer con medios de pago y redes

## Nota sobre Firebase

Firebase lo emulé con localStorage porque GitHub Pages es estático y no tiene backend. La app usa las mismas funciones que Firestore, así que para pasar a Firestore real solo cambio un archivo. Lo hice así para que la demo no dependa de internet ni de la consola y ande siempre. Es un Adapter, misma interfaz que Firestore.

## Tecnologías

- React + Vite
- React Router (HashRouter)
- CSS puro
- localStorage como persistencia

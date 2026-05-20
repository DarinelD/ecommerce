# E-Commerce Backend API

API REST completa de e-commerce con Node.js, Express, MongoDB y WebSockets.

## 🚀 Instalación

```bash
npm install
```

## ⚙️ Configuración (.env)

Crear archivo `.env` en la raíz:

```env
PORT=8080
MONGO_URI=mongodb://localhost:27017/ecommerce
PERSISTENCE=MONGO   # Cambiar a FS para usar FileSystem
```

## ▶️ Ejecución

```bash
# Producción
npm start

# Desarrollo (con nodemon)
npm run dev
```

## 🔀 Cambiar persistencia

En el archivo `.env`:
- `PERSISTENCE=MONGO` → usa MongoDB
- `PERSISTENCE=FS`    → usa archivos JSON locales

## 📡 Endpoints API

### Productos `/api/products`

| Método | Ruta               | Descripción                        |
|--------|--------------------|------------------------------------|
| GET    | /api/products      | Listar con filtros y paginación    |
| GET    | /api/products/:pid | Obtener producto por ID            |
| POST   | /api/products      | Crear producto                     |
| PUT    | /api/products/:pid | Actualizar producto                |
| DELETE | /api/products/:pid | Eliminar producto                  |

**Query params para GET /api/products:**
- `limit` (default: 10)
- `page` (default: 1)
- `query` (categoría o true/false para status)
- `sort` (asc / desc por precio)

### Carritos `/api/carts`

| Método | Ruta                            | Descripción                     |
|--------|---------------------------------|---------------------------------|
| POST   | /api/carts                      | Crear carrito                   |
| GET    | /api/carts/:cid                 | Obtener carrito (con populate)  |
| POST   | /api/carts/:cid/products/:pid   | Agregar producto al carrito     |
| DELETE | /api/carts/:cid/products/:pid   | Eliminar producto del carrito   |
| PUT    | /api/carts/:cid                 | Reemplazar todos los productos  |
| PUT    | /api/carts/:cid/products/:pid   | Actualizar cantidad             |
| DELETE | /api/carts/:cid                 | Vaciar carrito                  |

## 🖥️ Vistas

| Ruta                  | Descripción                         |
|-----------------------|-------------------------------------|
| /products             | Listado con filtros y paginación    |
| /products/:pid        | Detalle del producto + agregar al carrito |
| /carts/:cid           | Vista del carrito                   |
| /realtimeproducts     | Gestión en tiempo real (WebSockets) |

## 🏗️ Estructura del proyecto

```
src/
├── app.js                    ← Entrada principal
├── config/
│   ├── db.js                 ← Conexión MongoDB
│   └── socket.js             ← Configuración WebSockets
├── dao/
│   ├── index.js              ← Factory (FS o Mongo)
│   ├── mongo/
│   │   ├── ProductManagerMongo.js
│   │   └── CartManagerMongo.js
│   └── fs/
│       ├── ProductManagerFS.js
│       └── CartManagerFS.js
├── models/
│   ├── product.model.js
│   └── cart.model.js
├── routes/
│   ├── products.router.js
│   ├── carts.router.js
│   └── views.router.js
├── controllers/
│   ├── products.controller.js
│   └── carts.controller.js
├── views/
│   ├── layouts/main.handlebars
│   ├── products.handlebars
│   ├── productDetail.handlebars
│   ├── cart.handlebars
│   ├── realTimeProducts.handlebars
│   └── error.handlebars
└── public/
    └── css/styles.css
```

## 🧪 Ejemplo con Postman

**Crear producto:**
```json
POST /api/products
{
  "title": "Laptop Gamer",
  "description": "Laptop de alta performance",
  "code": "LAP001",
  "price": 1500,
  "stock": 10,
  "category": "electronica",
  "status": true,
  "thumbnails": ["https://example.com/img.jpg"]
}
```

**Crear carrito y agregar producto:**
```
POST /api/carts
POST /api/carts/{cartId}/products/{productId}
```

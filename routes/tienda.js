const express = require('express');
const controladorTienda = require('../controllers/tienda');

const router = express.Router();

// Registro las rutas que utiliza mi tienda.
router.get('/', controladorTienda.getIndex);
router.get('/productos', controladorTienda.getProductos);
router.get('/productos/:idProducto', controladorTienda.getProducto);
router.get('/carrito', controladorTienda.getCarrito);
router.post('/agregar-al-carrito', controladorTienda.postCarrito);
router.post('/carrito', controladorTienda.postCarrito);
router.post('/eliminar-articulo-carrito', controladorTienda.postBorrarArticuloCarrito);
router.get('/comprar-ahora', controladorTienda.getComprarAhora);
router.get('/ordenes', controladorTienda.getOrdenes);

module.exports = router;

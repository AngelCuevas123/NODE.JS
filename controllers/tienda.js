const express = require('express');
const controladorTienda = require('../controllers/tienda');

const router = express.Router();

// rutas principales de la tienda
router.get('/', controladorTienda.getIndex);
router.get('/productos', controladorTienda.getProductos);
router.get('/carrito', controladorTienda.getCarrito);
router.get('/comprar-ahora', controladorTienda.getComprarAhora);
router.get('/ordenes', controladorTienda.getOrdenes);

module.exports = router;

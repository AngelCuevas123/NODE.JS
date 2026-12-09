const express = require('express');
const controladorTienda = require('../controllers/tienda');
const adminData = require('./admin');
const router = express.Router();

router.get('/', (req, res, next) => {
  // Leo los productos que se compartieron en memoria desde admin.js.
  res.locals.productosEnMemoria = adminData.productos;
  controladorTienda.getIndex(req, res, next);
});
router.get('/productos', controladorTienda.getProductos);
router.get('/productos/:idProducto', controladorTienda.getProducto);
router.get('/carrito', controladorTienda.getCarrito);
router.post('/carrito', controladorTienda.postCarrito);
router.post('/eliminar-articulo-carrito', controladorTienda.postBorrarArticuloCarrito);
router.get('/comprar-ahora', controladorTienda.getComprarAhora);
router.get('/ordenes', controladorTienda.getOrdenes);

module.exports = router;

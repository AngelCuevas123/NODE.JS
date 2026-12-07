const express = require('express');
const controladorAdmin = require('../controllers/admin');

const router = express.Router();

// Rutas para agregar, consultar, editar y borrar productos.
router.get('/agregar-producto', controladorAdmin.getAgregarProducto);
router.get('/productos', controladorAdmin.getProductos);
router.post('/producto', controladorAdmin.postAgregarProducto);
router.get('/editar-producto/:idProducto', controladorAdmin.getEditarProducto);
router.post('/editar-producto', controladorAdmin.postEditarProducto);
router.post('/borrar-producto', controladorAdmin.postBorrarProducto);

module.exports = router;

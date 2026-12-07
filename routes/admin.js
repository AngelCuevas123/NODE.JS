const express = require('express');
const controladorAdmin = require('../controllers/admin');

const router = express.Router();

// conecto las rutas de admin con el controlador
router.get('/agregar-producto', controladorAdmin.getAgregarProducto);
router.get('/productos', controladorAdmin.getProductos);
router.post('/producto', controladorAdmin.postAgregarProducto);

module.exports = router;

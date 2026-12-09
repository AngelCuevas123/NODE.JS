const express = require('express');
const controladorAdmin = require('../controllers/admin');
const router = express.Router();

// Este arreglo sirve para practicar el intercambio de datos en memoria.
const productos = [];

router.get('/agregar-producto', controladorAdmin.getAgregarProducto);
router.post('/agregar-producto', (req, res, next) => {
  productos.push({
    titulo: req.body.titulo,
    urlImagen: req.body.urlImagen,
    descripcion: req.body.descripcion,
    precio: Number(req.body.precio)
  });
  controladorAdmin.postAgregarProducto(req, res, next);
});
router.get('/productos', controladorAdmin.getProductos);
router.get('/editar-producto/:idProducto', controladorAdmin.getEditarProducto);
router.post('/editar-producto', controladorAdmin.postEditarProducto);
router.post('/borrar-producto', controladorAdmin.postBorrarProducto);

// Exporto el router y el arreglo como se explica en la seccion 6.
exports.routes = router;
exports.productos = productos;

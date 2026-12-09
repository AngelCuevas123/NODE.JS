const express = require('express');
const router = express.Router();
const pedidosController = require('../controllers/pedidosController');

// Aqui recibo los pedidos que se hacen desde la tienda.
router.get('/', pedidosController.obtenerPedidos);
router.post('/', pedidosController.crearPedido);

module.exports = router;

const express = require('express');
const controladorProductos = require('../controllers/productos');

const router = express.Router();

//  asi jalan con la 6, leyendo directo de adminData
// const adminData = require('./admin');
// router.get('/', (req, res, next) => {
//   res.render('tienda', {
//     prods: adminData.productos,
//     pageTitle: 'Tienda',
//     path: '/',
//   });
// });

router.get('/', controladorProductos.getProductos);

module.exports = router;

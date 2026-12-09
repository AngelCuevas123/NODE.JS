const Producto = require('../models/producto');
const Carrito = require('../models/carrito');

exports.getIndex = (req, res) => {
  Producto.mostrarTodo((productos) => res.render('tienda/index', { productos, pageTitle: 'Tienda', path: '/' }));
};

exports.getProductos = (req, res) => {
  Producto.mostrarTodo((productos) => res.render('tienda/lista-productos', { productos, pageTitle: 'Productos', path: '/productos' }));
};

exports.getProducto = (req, res) => {
  Producto.encontrarPorId(req.params.idProducto, (producto) => {
    if (!producto) return res.redirect('/productos');
    res.render('tienda/detalle-producto', { producto, pageTitle: producto.titulo, path: '/productos' });
  });
};

exports.getCarrito = (req, res) => {
  Carrito.getCarrito((carrito) => res.render('tienda/carrito', {
    productos: carrito.productos, precioTotal: carrito.precioTotal, pageTitle: 'Carrito', path: '/carrito'
  }));
};

exports.postCarrito = (req, res) => {
  Producto.encontrarPorId(req.body.idProducto, (producto) => {
    if (!producto) return res.redirect('/productos');
    Carrito.agregarProducto(producto.id, producto.precio, (error) => {
      if (error) return res.status(500).send('No se pudo agregar el producto.');
      res.redirect('/carrito');
    });
  });
};

exports.postBorrarArticuloCarrito = (req, res) => {
  Carrito.getCarrito((carrito) => {
    const producto = carrito.productos.find((item) => item.id === req.body.idProducto);
    if (!producto) return res.redirect('/carrito');
    Carrito.borrarProducto(producto.id, producto.precio, () => res.redirect('/carrito'));
  });
};

exports.getComprarAhora = (req, res) => {
  Carrito.getCarrito((carrito) => res.render('tienda/comprar-ahora', {
    productos: carrito.productos, precioTotal: carrito.precioTotal, pageTitle: 'Comprar ahora', path: '/comprar-ahora'
  }));
};

exports.getOrdenes = (req, res) => res.render('tienda/ordenes', { pageTitle: 'Ordenes', path: '/ordenes' });

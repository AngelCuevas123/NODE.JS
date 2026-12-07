const Producto = require('../models/producto');
const Carrito = require('../models/carrito');

// Muestro la página principal con los productos disponibles.
exports.getIndex = (req, res) => {
  Producto.mostrarTodo(productos => res.render('tienda/index', {
    prods: productos, tituloPagina: 'Tienda', ruta: '/'
  }));
};

// Muestro el catálogo completo de productos.
exports.getProductos = (req, res) => {
  Producto.mostrarTodo(productos => res.render('tienda/lista-productos', {
    prods: productos, tituloPagina: 'Todos los productos', ruta: '/productos'
  }));
};

// Busco el producto seleccionado para mostrar sus detalles.
exports.getProducto = (req, res) => {
  Producto.encontrarPorId(req.params.idProducto, producto => {
    if (!producto) return res.status(404).render('404', {
      tituloPagina: 'Producto no encontrado', ruta: ''
    });
    res.render('tienda/detalle-producto', {
      producto, tituloPagina: producto.titulo, ruta: '/productos'
    });
  });
};

// Agrego al carrito el producto que seleccioné.
exports.postCarrito = (req, res) => {
  const idProducto = req.body.idProducto;
  Producto.encontrarPorId(idProducto, producto => {
    if (!producto) return res.redirect('/productos');
    Carrito.agregarProducto(idProducto, producto.precio);
    res.redirect('/carrito');
  });
};

// Muestro los productos, cantidades y precio total de mi carrito.
exports.getCarrito = (req, res) => {
  Carrito.getCarrito(carrito => {
    Producto.mostrarTodo(productos => {
      const productosCarrito = [];
      for (const producto of productos) {
        const datos = carrito.productos.find(elemento => elemento.id === producto.id);
        if (datos) productosCarrito.push({ datosProducto: producto, cant: datos.cant });
      }
      res.render('tienda/carrito', {
        ruta: '/carrito', tituloPagina: 'Su Carrito',
        productos: productosCarrito, precioTotal: carrito.precioTotal
      });
    });
  });
};

// Elimino del carrito el artículo que seleccioné.
exports.postBorrarArticuloCarrito = (req, res) => {
  Producto.encontrarPorId(req.body.idProducto, producto => {
    if (!producto) return res.redirect('/carrito');
    Carrito.borrarProducto(producto.id, producto.precio);
    res.redirect('/carrito');
  });
};

// Muestro la sección de órdenes, tal como se solicita en la práctica.
exports.getOrdenes = (req, res) => res.render('tienda/ordenes', {
  ruta: '/ordenes', tituloPagina: 'Sus Órdenes'
});

// Conservo la vista Comprar Ahora que ya tenía en mi proyecto.
exports.getComprarAhora = (req, res) => res.render('tienda/comprar-ahora', {
  ruta: '/comprar-ahora', tituloPagina: 'Comprar Ahora'
});

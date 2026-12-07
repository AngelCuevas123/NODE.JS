const Producto = require('../models/producto');

// Muestro el formulario para registrar un producto nuevo.
exports.getAgregarProducto = (req, res) => res.render('admin/agregar-producto', {
  tituloPagina: 'Agregar Producto', ruta: '/admin/agregar-producto',
  editando: false, producto: {}
});

// Tomo los datos del formulario y guardo mi producto.
exports.postAgregarProducto = (req, res) => {
  const producto = new Producto(
    req.body.titulo, req.body.urlImagen, req.body.descripcion, req.body.precio
  );
  producto.guardar();
  res.redirect('/admin/productos');
};

// Muestro todos los productos que puedo administrar.
exports.getProductos = (req, res) => Producto.mostrarTodo(productos => {
  res.render('admin/productos', {
    prods: productos, tituloPagina: 'Administrar Productos', ruta: '/admin/productos'
  });
});

// Busco el producto que quiero editar y cargo sus datos en el formulario.
exports.getEditarProducto = (req, res) => {
  Producto.encontrarPorId(req.params.idProducto, producto => {
    if (!producto) return res.redirect('/admin/productos');
    res.render('admin/agregar-producto', {
      tituloPagina: 'Editar Producto', ruta: '/admin/productos',
      editando: true, producto
    });
  });
};

// Guardo los cambios que realicé en el producto.
exports.postEditarProducto = (req, res) => {
  const producto = new Producto(
    req.body.titulo, req.body.urlImagen, req.body.descripcion,
    req.body.precio, req.body.idProducto
  );
  producto.actualizar();
  res.redirect('/admin/productos');
};

// Elimino el producto que seleccioné en la administración.
exports.postBorrarProducto = (req, res) => {
  Producto.borrarPorId(req.body.idProducto);
  res.redirect('/admin/productos');
};

const Producto = require('../models/producto');

exports.getAgregarProducto = (req, res) => {
  res.render('admin/agregar-producto', { pageTitle: 'Agregar producto', path: '/admin/agregar-producto' });
};

exports.postAgregarProducto = (req, res) => {
  const producto = new Producto(null, req.body.titulo, req.body.urlImagen, req.body.descripcion, req.body.precio);
  producto.guardar((error) => {
    if (error) return res.status(500).send('No se pudo guardar el producto.');
    res.redirect('/admin/productos');
  });
};

exports.getProductos = (req, res) => {
  Producto.mostrarTodo((productos) => {
    res.render('admin/productos', { productos, pageTitle: 'Administrar productos', path: '/admin/productos' });
  });
};

exports.getEditarProducto = (req, res) => {
  if (req.query.editar !== 'true') return res.redirect('/admin/productos');
  Producto.encontrarPorId(req.params.idProducto, (producto) => {
    if (!producto) return res.redirect('/admin/productos');
    res.render('admin/editar-producto', { producto, pageTitle: 'Editar producto', path: '/admin/productos' });
  });
};

exports.postEditarProducto = (req, res) => {
  const producto = new Producto(req.body.idProducto, req.body.titulo, req.body.urlImagen, req.body.descripcion, req.body.precio);
  producto.guardar((error) => {
    if (error) return res.status(500).send('No se pudo actualizar el producto.');
    res.redirect('/admin/productos');
  });
};

exports.postBorrarProducto = (req, res) => {
  Producto.borrarPorId(req.body.idProducto, (error) => {
    if (error) return res.status(500).send('No se pudo borrar el producto.');
    res.redirect('/admin/productos');
  });
};

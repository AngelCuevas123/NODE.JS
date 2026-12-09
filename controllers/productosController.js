const Producto = require('../models/producto');

exports.obtenerProductos = async (req, res) => {
  try { res.json(await Producto.obtenerTodos()); }
  catch (error) { res.status(500).json({ mensaje: 'No pude cargar los productos.' }); }
};

exports.agregarProducto = async (req, res) => {
  const { titulo, imagen, descripcion, precio } = req.body;
  if (!titulo || !descripcion || !precio || Number(precio) <= 0) {
    return res.status(400).json({ mensaje: 'Revisa los datos del producto.' });
  }
  try {
    const producto = await Producto.agregar({ titulo, imagen, descripcion, precio });
    res.status(201).json(producto);
  } catch (error) {
    res.status(500).json({ mensaje: 'No pude guardar el producto.' });
  }
};

exports.eliminarProducto = async (req, res) => {
  try {
    const eliminado = await Producto.eliminar(req.params.id);
    if (!eliminado) return res.status(404).json({ mensaje: 'No encontre ese producto.' });
    res.json({ mensaje: 'Producto eliminado.' });
  } catch (error) {
    res.status(500).json({ mensaje: 'No pude eliminar el producto.' });
  }
};

const Pedido = require('../models/pedido');

exports.obtenerPedidos = async (req, res) => {
  try { res.json(await Pedido.obtenerTodos()); }
  catch (error) { res.status(500).json({ mensaje: 'No pude consultar los pedidos.' }); }
};

exports.crearPedido = async (req, res) => {
  const { cliente, direccion, productos, total } = req.body;
  if (!cliente || !direccion || !Array.isArray(productos) || productos.length === 0 || Number(total) <= 0) {
    return res.status(400).json({ mensaje: 'Faltan datos para completar el pedido.' });
  }
  try {
    const pedido = await Pedido.crear({ cliente, direccion, productos, total });
    res.status(201).json(pedido);
  } catch (error) {
    res.status(500).json({ mensaje: 'No pude guardar el pedido.' });
  }
};

const fs = require('fs/promises');
const path = require('path');
const archivo = path.join(__dirname, '..', 'datos', 'pedidos.json');

async function leer() {
  try { return JSON.parse(await fs.readFile(archivo, 'utf8')); }
  catch (error) { if (error.code === 'ENOENT') return []; throw error; }
}
async function escribir(pedidos) {
  await fs.mkdir(path.dirname(archivo), { recursive: true });
  await fs.writeFile(archivo, JSON.stringify(pedidos, null, 2), 'utf8');
}

class Pedido {
  static async obtenerTodos() { return leer(); }
  static async crear(datos) {
    const pedidos = await leer();
    const nuevo = {
      id: Date.now().toString() + Math.random().toString(16).slice(2, 5),
      cliente: datos.cliente,
      direccion: datos.direccion,
      productos: datos.productos,
      total: Number(datos.total),
      fecha: new Date().toISOString()
    };
    pedidos.push(nuevo);
    await escribir(pedidos);
    return nuevo;
  }
}
module.exports = Pedido;

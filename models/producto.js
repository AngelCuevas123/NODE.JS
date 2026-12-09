const fs = require('fs/promises');
const path = require('path');
const archivo = path.join(__dirname, '..', 'datos', 'productos.json');

async function leer() {
  try { return JSON.parse(await fs.readFile(archivo, 'utf8')); }
  catch (error) { if (error.code === 'ENOENT') return []; throw error; }
}
async function escribir(productos) {
  await fs.mkdir(path.dirname(archivo), { recursive: true });
  await fs.writeFile(archivo, JSON.stringify(productos, null, 2), 'utf8');
}

class Producto {
  constructor(titulo, imagen, descripcion, precio) {
    this.id = Date.now().toString() + Math.random().toString(16).slice(2, 6);
    this.titulo = titulo;
    this.imagen = imagen;
    this.descripcion = descripcion;
    this.precio = Number(precio);
  }
  static async obtenerTodos() { return leer(); }
  static async agregar(datos) {
    const productos = await leer();
    const nuevo = new Producto(datos.titulo, datos.imagen, datos.descripcion, datos.precio);
    productos.push(nuevo);
    await escribir(productos);
    return nuevo;
  }
  static async eliminar(id) {
    const productos = await leer();
    const restantes = productos.filter((producto) => producto.id !== id);
    await escribir(restantes);
    return restantes.length !== productos.length;
  }
}
module.exports = Producto;

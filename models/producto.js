const fs = require('fs');
const path = require('path');
const ruta = path.join(path.dirname(process.mainModule.filename), 'datos', 'productos.json');

const getProductosDesdeArchivo = (cb) => {
  fs.readFile(ruta, (error, contenido) => {
    if (error) return cb([]);
    try { cb(JSON.parse(contenido)); } catch (errorLectura) { cb([]); }
  });
};

module.exports = class Producto {
  constructor(id, titulo, urlImagen, descripcion, precio) {
    this.id = id;
    this.titulo = titulo;
    this.urlImagen = urlImagen;
    this.descripcion = descripcion;
    this.precio = Number(precio);
  }

  guardar(cb) {
    getProductosDesdeArchivo((productos) => {
      if (this.id) {
        const indice = productos.findIndex((item) => item.id === this.id);
        if (indice >= 0) productos[indice] = this;
        else productos.push(this);
      } else {
        this.id = Math.random().toString();
        productos.push(this);
      }
      fs.writeFile(ruta, JSON.stringify(productos, null, 2), (error) => { if (cb) cb(error); });
    });
  }

  static mostrarTodo(cb) { getProductosDesdeArchivo(cb); }

  static encontrarPorId(id, cb) {
    getProductosDesdeArchivo((productos) => cb(productos.find((item) => item.id === id)));
  }

  static borrarPorId(id, cb) {
    getProductosDesdeArchivo((productos) => {
      const producto = productos.find((item) => item.id === id);
      if (!producto) return cb(null);
      const actualizados = productos.filter((item) => item.id !== id);
      fs.writeFile(ruta, JSON.stringify(actualizados, null, 2), (error) => {
        if (error) return cb(error);
        const Carrito = require('./carrito');
        Carrito.borrarProducto(id, producto.precio, cb);
      });
    });
  }
};

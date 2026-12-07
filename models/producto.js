const fs = require('fs');
const path = require('path');
const Carrito = require('./carrito');

// Defino dónde guardo los productos de mi tienda.
const ruta = path.join(__dirname, '..', 'datos', 'productos.json');

// Leo los productos guardados; si el archivo no existe, comienzo vacío.
const getProductosDesdeArchivo = cb => {
  fs.readFile(ruta, (err, contenido) => {
    if (err) {
      if (err.code !== 'ENOENT') console.log(err);
      return cb([]);
    }
    try { cb(JSON.parse(contenido)); }
    catch (error) { console.log(error); cb([]); }
  });
};

module.exports = class Producto {
  // Recibo los datos del formulario y asigno un identificador único.
  constructor(titulo, urlImagen, descripcion, precio, id) {
    this.titulo = titulo;
    this.urlImagen = urlImagen;
    this.descripcion = descripcion;
    this.precio = precio;
    this.id = id || Math.random().toString();
  }

  // Guardo un producto nuevo en mi archivo JSON.
  guardar() {
    getProductosDesdeArchivo(productos => {
      productos.push(this);
      fs.writeFile(ruta, JSON.stringify(productos, null, 2), err => {
        if (err) console.log(err);
      });
    });
  }

  // Obtengo todos los productos para mostrarlos en pantalla.
  static mostrarTodo(cb) { getProductosDesdeArchivo(cb); }

  // Busco un producto por su identificador.
  static encontrarPorId(id, cb) {
    getProductosDesdeArchivo(productos => cb(productos.find(p => p.id === id)));
  }

  // Actualizo los datos del producto que seleccioné.
  actualizar() {
    getProductosDesdeArchivo(productos => {
      const indice = productos.findIndex(p => p.id === this.id);
      if (indice === -1) return;
      productos[indice] = this;
      fs.writeFile(ruta, JSON.stringify(productos, null, 2), err => {
        if (err) console.log(err);
      });
    });
  }

  // Borro el producto del catálogo y también lo retiro del carrito.
  static borrarPorId(id) {
    getProductosDesdeArchivo(productos => {
      const producto = productos.find(p => p.id === id);
      if (!producto) return;
      const actualizados = productos.filter(p => p.id !== id);
      fs.writeFile(ruta, JSON.stringify(actualizados, null, 2), err => {
        if (err) return console.log(err);
        Carrito.borrarProducto(id, producto.precio);
      });
    });
  }
};

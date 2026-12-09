const fs = require('fs');
const path = require('path');
const Producto = require('./producto');
const rutaCarrito = path.join(path.dirname(process.mainModule.filename), 'datos', 'carrito.json');

const leerCarrito = (cb) => {
  fs.readFile(rutaCarrito, (error, contenido) => {
    if (error) return cb({ productos: [], precioTotal: 0 });
    try { cb(JSON.parse(contenido)); } catch (errorLectura) { cb({ productos: [], precioTotal: 0 }); }
  });
};

const guardarCarrito = (carrito, cb) => fs.writeFile(rutaCarrito, JSON.stringify(carrito, null, 2), cb);

module.exports = class Carrito {
  static agregarProducto(id, precioProducto, cb) {
    leerCarrito((carrito) => {
      const producto = carrito.productos.find((item) => item.id === id);
      if (producto) producto.cant += 1;
      else carrito.productos.push({ id, cant: 1 });
      carrito.precioTotal += Number(precioProducto);
      guardarCarrito(carrito, cb);
    });
  }

  static borrarProducto(id, precioProducto, cb) {
    leerCarrito((carrito) => {
      const producto = carrito.productos.find((item) => item.id === id);
      if (!producto) { if (cb) cb(null); return; }
      carrito.precioTotal -= Number(precioProducto) * producto.cant;
      if (carrito.precioTotal < 0) carrito.precioTotal = 0;
      carrito.productos = carrito.productos.filter((item) => item.id !== id);
      guardarCarrito(carrito, cb || (() => {}));
    });
  }

  static getCarrito(cb) {
    leerCarrito((carrito) => {
      Producto.mostrarTodo((productos) => {
        const lista = carrito.productos.map((item) => {
          const producto = productos.find((actual) => actual.id === item.id);
          return producto ? { ...producto, cant: item.cant } : null;
        }).filter(Boolean);
        cb({ productos: lista, precioTotal: carrito.precioTotal });
      });
    });
  }
};

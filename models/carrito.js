const fs = require('fs');
const path = require('path');

// Aquí guardo los artículos y el precio total de mi carrito.
const ruta = path.join(__dirname, '..', 'datos', 'carrito.json');
const carritoVacio = () => ({ productos: [], precioTotal: 0 });

// Leo el carrito y, si todavía no existe, utilizo uno vacío.
const leerCarrito = cb => {
  fs.readFile(ruta, (err, contenido) => {
    if (err) {
      if (err.code !== 'ENOENT') console.log(err);
      return cb(carritoVacio());
    }
    try { cb(JSON.parse(contenido)); }
    catch (error) { console.log(error); cb(carritoVacio()); }
  });
};

// Guardo los cambios que voy realizando en el carrito.
const guardarCarrito = (carrito, cb) => fs.writeFile(
  ruta, JSON.stringify(carrito, null, 2), err => {
    if (err) console.log(err);
    if (cb) cb(err);
  }
);

module.exports = class Carrito {
  // Agrego un artículo o aumento su cantidad si ya estaba agregado.
  static agregarProducto(id, precio) {
    leerCarrito(carrito => {
      const indice = carrito.productos.findIndex(p => p.id === id);
      if (indice >= 0) carrito.productos[indice].cant++;
      else carrito.productos.push({ id, cant: 1 });
      carrito.precioTotal += Number(precio);
      guardarCarrito(carrito);
    });
  }

  // Obtengo el contenido completo del carrito.
  static getCarrito(cb) { leerCarrito(cb); }

  // Elimino un artículo y descuento el importe de todas sus unidades.
  static borrarProducto(id, precio) {
    leerCarrito(carrito => {
      const producto = carrito.productos.find(p => p.id === id);
      if (!producto) return;
      carrito.precioTotal -= Number(precio) * producto.cant;
      carrito.productos = carrito.productos.filter(p => p.id !== id);
      if (carrito.precioTotal < 0) carrito.precioTotal = 0;
      guardarCarrito(carrito);
    });
  }

  // Dejo el carrito vacío cuando sea necesario.
  static vaciarCarrito(cb) { guardarCarrito(carritoVacio(), cb); }
};

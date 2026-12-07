const fs = require('fs');
const path = require('path');

// ruta donde se guardan los productos en json
const ruta = path.join(
  path.dirname(require.main.filename),
  'datos',
  'productos.json'
);

// leo el archivo si existe, si no mando arreglo vacio
const getProductosDesdeArchivo = (cb) => {
  fs.readFile(ruta, (err, fileContent) => {
    if (err) {
      cb([]);
    } else {
      cb(JSON.parse(fileContent));
    }
  });
};

module.exports = class Producto {
  //asi jalan con la 7, solo guardaba el titulo
  // constructor(titulo) {
  //   this.titulo = titulo;
  // }

  // ahora ya guardo imagen, descripcion y precio tambien
  constructor(titulo, urlImagen, descripcion, precio) {
    this.titulo = titulo;
    this.urlImagen = urlImagen;
    this.descripcion = descripcion;
    this.precio = precio;
  }

  // agrego el producto nuevo y reescribo el json
  guardar() {
    getProductosDesdeArchivo((productos) => {
      productos.push(this);
      fs.writeFile(ruta, JSON.stringify(productos), (err) => {
        if (err) {
          console.log(err);
        }
      });
    });
  }

  static mostrarTodo(cb) {
    getProductosDesdeArchivo(cb);
  }
};
const path = require('path');
const express = require('express');
const productosRoutes = require('./routes/productosRoutes');
const pedidosRoutes = require('./routes/pedidosRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Uso JSON para comunicar el servidor con los archivos JavaScript del navegador.
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/productos', productosRoutes);
app.use('/api/pedidos', pedidosRoutes);

// Si alguien escribe una direccion que no existe, muestro un mensaje sencillo.
app.use((req, res) => {
  res.status(404).json({ mensaje: 'La ruta que buscas no existe.' });
});

app.listen(PORT, () => {
  console.log(`Servidor listo en http://localhost:${PORT}`);
});

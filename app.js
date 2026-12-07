const path = require('path');
const express = require('express');
const bodyParser = require('body-parser');

const controladorError = require('./controllers/error');
const rutasAdmin = require('./routes/admin');
const rutasTienda = require('./routes/tienda');

const app = express();

// Configuro EJS para utilizar las vistas.
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Permito recibir los datos enviados desde los formularios.
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());

// Comparto la ruta actual con todas las vistas EJS e includes.
// Este middleware debe ejecutarse antes de registrar las rutas.
app.use((req, res, next) => {
  res.locals.ruta = req.path;
  next();
});

// Los archivos de public también son servidos por el CDN de Vercel.
app.use(express.static(path.join(__dirname, 'public')));

// Registro las rutas de administración y de la tienda.
app.use('/admin', rutasAdmin);
app.use(rutasTienda);

// Si ninguna ruta coincide, muestro la página 404.
app.use(controladorError.get404);

// Exporto la aplicación para que Vercel pueda detectarla.
// También permito ejecutarla localmente con npm start.
if (require.main === module) {
  const puerto = process.env.PORT || 3000;
  app.listen(puerto, () => {
    console.log(`Servidor escuchando en el puerto ${puerto}`);
  });
}

module.exports = app;

const path = require('path');
const express = require('express');
const bodyParser = require('body-parser');

const controladorError = require('./controllers/error');
const rutasAdmin = require('./routes/admin');
const rutasTienda = require('./routes/tienda');

const app = express();

// Configuro EJS para poder utilizar mis vistas.
app.set('view engine', 'ejs');
app.set('views', 'views');

// Permito recibir los datos que envío desde mis formularios.
app.use(bodyParser.urlencoded({ extended: false }));

// Hago pública la carpeta donde guardo mis archivos CSS e imágenes.
app.use(express.static(path.join(__dirname, 'public')));

// Registro primero las rutas de administración y después las de la tienda.
app.use('/admin', rutasAdmin);
app.use(rutasTienda);

// Si ninguna ruta coincide, muestro mi página de error 404.
app.use(controladorError.get404);

// Inicio mi servidor en el puerto 3000.
app.listen(3000);
// Le paso la ruta actual a todas mis vistas
app.use((req, res, next) => {
    res.locals.ruta = req.path;
    next();
});
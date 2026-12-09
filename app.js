const path = require('path');
const express = require('express');
const bodyParser = require('body-parser');
const adminData = require('./routes/admin');
const tiendaRoutes = require('./routes/tienda');
const controladorError = require('./controllers/error');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/admin', adminData.routes);
app.use(tiendaRoutes);
app.use(controladorError.get404);

app.listen(PORT, () => {
  console.log(`Servidor listo en http://localhost:${PORT}`);
});

const path = require('path');
const express = require('express');
const bodyParser = require('body-parser');

const controladorError = require('./controllers/error');
const adminRoutes = require('./routes/admin');
const tiendaRoutes = require('./routes/tienda');

const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

//  asi jalan con la 6 antes de usar controladorError y adminRoutes
// const adminData = require('./routes/admin');
// app.use('/admin', adminData.routes);
app.use('/admin', adminRoutes);
app.use(tiendaRoutes);

// app.use((req, res, next) => {
//   res.status(404).render('404', {
//     pageTitle: 'Pagina no encontrada',
//     path: '',
//   });
// });
app.use(controladorError.get404);

app.listen(3000);

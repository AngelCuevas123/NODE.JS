// Muestro esta vista cuando alguien entra a una dirección que no existe.
exports.get404 = (req, res) => {
  res.status(404).render('404', {
    tituloPagina: 'Página no encontrada',
    ruta: ''
  });
};

let productos = [];
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
const catalogo = document.getElementById('catalogo');
const cajaCarrito = document.getElementById('carrito');
const totalTexto = document.getElementById('total');

function dinero(valor) { return Number(valor).toLocaleString('es-MX', { style:'currency', currency:'MXN' }); }
function guardarCarrito() { localStorage.setItem('carrito', JSON.stringify(carrito)); mostrarCarrito(); }
function mostrarProductos() {
  document.getElementById('contador').textContent = productos.length + ' productos';
  if (!productos.length) { catalogo.innerHTML = '<p class="mensaje">Todavia no hay productos. Puedes agregarlos desde Administrar.</p>'; return; }
  catalogo.innerHTML = productos.map((p) => `<article class="producto"><img src="${p.imagen || 'https://placehold.co/600x400?text=Producto'}" alt="${p.titulo}"><div class="producto-contenido"><h3>${p.titulo}</h3><p>${p.descripcion}</p><div class="precio">${dinero(p.precio)}</div><button type="button" data-agregar="${p.id}">Agregar al carrito</button></div></article>`).join('');
  catalogo.querySelectorAll('[data-agregar]').forEach((b) => b.addEventListener('click', () => {
    const p = productos.find((item) => item.id === b.dataset.agregar); if (p) { carrito.push(p); guardarCarrito(); }
  }));
}
function mostrarCarrito() {
  if (!carrito.length) { cajaCarrito.className='carrito-vacio'; cajaCarrito.textContent='Todavia no agregas productos.'; totalTexto.textContent=dinero(0); return; }
  cajaCarrito.className='';
  cajaCarrito.innerHTML = carrito.map((p,i) => `<div class="item-carrito"><span><strong>${p.titulo}</strong><br><small>${dinero(p.precio)}</small></span><button type="button" data-quitar="${i}">Quitar</button></div>`).join('');
  cajaCarrito.querySelectorAll('[data-quitar]').forEach((b) => b.addEventListener('click', () => { carrito.splice(Number(b.dataset.quitar),1); guardarCarrito(); }));
  totalTexto.textContent=dinero(carrito.reduce((s,p)=>s+Number(p.precio),0));
}
async function cargarProductos() {
  try { const r=await fetch('/api/productos'); productos=await r.json(); mostrarProductos(); }
  catch(e) { catalogo.innerHTML='<p class="mensaje">No se pudieron cargar los productos.</p>'; }
}
document.getElementById('form-pedido').addEventListener('submit', async (e) => {
  e.preventDefault(); const aviso=document.getElementById('aviso-pedido');
  if (!carrito.length) { aviso.textContent='Agrega por lo menos un producto antes de confirmar.'; return; }
  const datos=new FormData(e.currentTarget), total=carrito.reduce((s,p)=>s+Number(p.precio),0);
  try {
    const r=await fetch('/api/pedidos',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({cliente:datos.get('cliente'),direccion:datos.get('direccion'),productos:carrito.map(p=>({titulo:p.titulo,precio:p.precio})),total})});
    const resultado=await r.json(); if(!r.ok) throw new Error(resultado.mensaje);
    carrito=[]; guardarCarrito(); e.currentTarget.reset(); aviso.textContent='Tu pedido se guardo correctamente.';
  } catch(error) { aviso.textContent=error.message || 'Ocurrio un error al enviar el pedido.'; }
});
mostrarCarrito(); cargarProductos();

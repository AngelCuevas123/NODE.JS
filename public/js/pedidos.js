const lista=document.getElementById('lista-pedidos');
function dinero(valor){return Number(valor).toLocaleString('es-MX',{style:'currency',currency:'MXN'});}
async function cargarPedidos(){
  try{
    const r=await fetch('/api/pedidos'), pedidos=await r.json();
    if(!pedidos.length){lista.innerHTML='<p class="mensaje">Todavia no hay pedidos registrados.</p>';return;}
    lista.innerHTML=pedidos.slice().reverse().map(p=>`<article class="tarjeta-pedido"><strong>Pedido #${p.id}</strong><p>Cliente: ${p.cliente}</p><p>Direccion: ${p.direccion}</p><p>Productos: ${p.productos.map(x=>x.titulo).join(', ')}</p><p>Total: <strong>${dinero(p.total)}</strong></p><small>${new Date(p.fecha).toLocaleString('es-MX')}</small></article>`).join('');
  }catch(e){lista.textContent='No se pudieron consultar los pedidos.';}
}
cargarPedidos();

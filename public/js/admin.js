const formulario=document.getElementById('form-producto');
const lista=document.getElementById('lista-admin');
const aviso=document.getElementById('aviso');
async function cargarLista() {
  try {
    const r=await fetch('/api/productos'), productos=await r.json();
    if(!productos.length){lista.innerHTML='<p class="mensaje">Aun no hay productos registrados.</p>';return;}
    lista.innerHTML=productos.map(p=>`<div class="fila-admin"><span><strong>${p.titulo}</strong><br><small>$${Number(p.precio).toFixed(2)}</small></span><button type="button" data-eliminar="${p.id}">Eliminar</button></div>`).join('');
    lista.querySelectorAll('[data-eliminar]').forEach(b=>b.addEventListener('click',async()=>{
      const respuesta=await fetch('/api/productos/'+b.dataset.eliminar,{method:'DELETE'}), resultado=await respuesta.json();
      aviso.textContent=resultado.mensaje; cargarLista();
    }));
  } catch(e){lista.textContent='No se pudo cargar la lista.';}
}
formulario.addEventListener('submit',async(e)=>{
  e.preventDefault(); const datos=new FormData(formulario);
  try{
    const r=await fetch('/api/productos',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({titulo:datos.get('titulo'),imagen:datos.get('imagen'),descripcion:datos.get('descripcion'),precio:datos.get('precio')})});
    const resultado=await r.json(); if(!r.ok)throw new Error(resultado.mensaje);
    aviso.textContent='Producto agregado correctamente.'; formulario.reset(); cargarLista();
  }catch(error){aviso.textContent=error.message || 'No se pudo guardar el producto.';}
});
cargarLista();

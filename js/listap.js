
// buscar los datos para mostrar alos usuarios



document.addEventListener('DOMContentLoaded', async () => {
  try {
    const res = await fetch('http://127.0.0.1:3000/productos');
    const productos = await res.json();

    productos.forEach(p => {
      const card = document.createElement('div');
      card.className = 'producto';
      card.innerHTML = `
        <img src="${p.imagen_url}" alt="${p.nombre}" width="90" height="90">
        <p>ID : ${p.id}</p>
        <h4>${p.nombre}</h4>
        <h5>N° categoria : ${p.categoria_id}</h5>
        <p>${p.descripcion}</p>
        <h4>Precio: RD$${p.precio}</h4>
        <button id="selector" class="btn-selector">Seleccionar</button>
        
      `;

     // alert("el trpducto tiene una categoria " +p.imagen +" " + typeof(p.imagen));

     console.log('Productos recibidos:', productos);

    document.getElementById('lista').appendChild(card);

    
    });
  } catch (err) {
    console.error('Error al cargar productos:', err);
  }
});

// -------------------------------------------------------------------

let ncategoria = 0;


//--------------------------------------------------------------------

document.addEventListener('click', e =>{
  
  if (e.target.classList.contains('btn-selector')){
    
    const producto = e.target.closest('.producto');
    
    const id = producto.querySelector('p')?.textContent;
    const nombre = producto.querySelector('h4')?.textContent;
    const img = producto.querySelector('img').src;
    const des = producto.querySelectorAll('p')[1]?.textContent;
    const precio = producto.querySelectorAll('h4')[1]?.textContent;
    const n_cat = producto.querySelector('h5')?.textContent.replace('N° categoria : ' ,'');
    
  let cat_valor = 'nada';

// esto es para cambiar la categoria cuando cambia de producto

  if(n_cat == 1){
    cat_valor = '1'
  }else if (n_cat == 2){
      cat_valor = '2'
  }else if(n_cat == 3){
      cat_valor = '3'
  }else if(n_cat == 4){
      cat_valor = '4'
  }else if(n_cat == 5){
      cat_valor = '5'
  }

  ncategoria = n_cat;

  document.getElementById('id').value = id;
  document.getElementById('nomp').value = nombre;
  document.getElementById('imgp').value = img;
  document.getElementById('desp').value = des;
  document.getElementById('prep').value = precio;
  document.getElementById('categorias').value = cat_valor;
  

}

});


document.getElementById('actializar').addEventListener('click', async () =>{

const res = await fetch('http://127.0.0.1:3000/actualizar', {

  method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({

    id:  document.getElementById('id').value.replace('ID : ',''),
    nom: document.getElementById('nomp').value,
    img: document.getElementById('imgp').value, 
    des:   document.getElementById('desp').value,
    prec:  document.getElementById('prep').value.replace('Precio: RD$',''), 
    catg: document.getElementById('categorias').value

    })
  
   
});

const respuesta = await res.text();
  alert(respuesta);

  location.reload();
});

// boton para eliminar el producto 

document.getElementById('eliminar').addEventListener('click', async () =>{

const res = await fetch('http://127.0.0.1:3000/eliminar', {

  method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body:JSON.stringify({
      id:  document.getElementById('id').value.replace('ID : ','')
    })

  })

  const respuesta = await res.text();
  alert(respuesta);
  location.reload();

});
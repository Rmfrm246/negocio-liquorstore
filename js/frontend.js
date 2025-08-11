document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('formulario').addEventListener('submit', async (e) => {
    e.preventDefault();

    const datos = {
      nombre: document.getElementById('nombre')?.value,
      descripcion: document.getElementById('descripcion')?.value,
      precio: document.getElementById('precio')?.value,
      imagen: document.getElementById('imagen')?.value,
      categoria: document.getElementById('categoria')?.value,
      cantidad: document.getElementById('cantidad')?.value,
    };

    // Validación  para detectar campos nulos
    if (Object.values(datos).includes(undefined)) {
      alert('tienes que llenar todos los campos ');
      return;
    }
    // el fletch debe de tener el puerto correcto

    try {
  const res = await fetch('http://127.0.0.1:3000/producto', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  });

  const resultado = await res.text();
  alert(resultado);
} catch (err) {
  alert('Error al enviar los datos');
  console.error(err);
}

  });
});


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
        <h4>${p.nombre}</h4>
        <p>${p.descripcion}</p>
        <p>Precio: $${p.precio}</p>
  <button class="comprar-btn" data-precio="${p.precio}" data-nombre="${p.nombre}" data-imagen="${p.imagen_url}">Comprar</button>

    
      `;

     console.log('Productos recibidos:', productos);

      // Coloca el producto en la sección correspondiente
      if (p.categoria_id == 1) {
        document.getElementById('ron').appendChild(card);
      } else if (p.categoria_id == 2) {
        document.getElementById('cervesa').appendChild(card);
      } else if (p.categoria_id == 3) {
        document.getElementById('vino').appendChild(card);
      } else if (p.categoria_id == 4) {
        document.getElementById('whiskey').appendChild(card);
      } else if (p.categoria_id == 5){
        document.getElementById('otros').appendChild(card);
      } else if (p.categoria_id == 6){
        document.getElementById('mgastable').appendChild(card);
      }

      
    });
  } catch (err) {
    console.error('Error al cargar productos:', err);
  }


});

// configuracion de enviar productos al carrito 

document.addEventListener('click', e => {
  if (e.target.classList.contains('comprar-btn')) {
    const card = e.target.closest('.producto');

    const nombre = card.querySelector('h4')?.textContent || '';
    const precio = card.querySelector('p:nth-of-type(2)')?.textContent?.replace('Precio: $', '') || '';
    const imagen = card.querySelector('img')?.src || '';

    const modal = document.getElementById('modal-compra');
    const modalImagen = document.getElementById('modal-imagen');
    const modalNombre = document.getElementById('modal-nombre');
    const modalPrecio = document.getElementById('modal-precio');
    const modalCantidad = document.getElementById('modal-cantidad');
    document.getElementById('inttotal').value ='';
      modalPrecio.value = precio;


    modalCantidad.addEventListener('input', () => {
      let modalPrecioValor = parseFloat(document.getElementById('modal-precio').value); // precio es texto lo convertimos a número
    
 
    let cantidad = parseInt(modalCantidad.value);

    if (cantidad > 0) {
      let total = cantidad * modalPrecioValor;

      document.getElementById('inttotal').value = total;
    } else {
      document.getElementById('inttotal').value = '';
  
    }


    document.getElementById('btn-añadir').addEventListener('click', () => {
      const producto = {
        nombre: document.getElementById('modal-nombre').textContent,
        imagen: document.getElementById('modal-imagen').src,
        precio: parseFloat(document.getElementById('modal-precio').value),
        cantidad: parseInt(document.getElementById('modal-cantidad').value),
      };
      
      producto.total = producto.precio * producto.cantidad;
      
      // Obtener carrito actual o crear uno nuevo
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

if (!Array.isArray(carrito)) {
  carrito = []; // Reinicia si hay datos corruptos
}

      
      // Verificar si el producto ya está en el carrito
      const existente = carrito.find(p => p.nombre === producto.nombre);
    
      
      
      if (existente) {
        // Actualiza valores desde cero
        const nuevaCantidad = existente.cantidad + producto.cantidad;
        existente.cantidad = nuevaCantidad;
        existente.total = existente.precio * nuevaCantidad;
      } else {
        carrito.push(producto);
}
document.getElementById('modal-cantidad').value = 0;



  localStorage.setItem('carrito', JSON.stringify(carrito));

 // localStorage.removeItem('carrito');

 document.getElementById('modal-compra').style.display ='none';

});


  });


    modalImagen.src = imagen;
    modalNombre.textContent = nombre;
    modalPrecio.textContent = `Precio: $${precio}`;
    modalCantidad.value = '';

    modal.style.display = 'flex';
  }  
});


// Botón cerrar
document.getElementById('cerrar-modal').addEventListener('click', () => {
  document.getElementById('modal-compra').style.display = 'none';
});


// configuracion de enviar productos al carrito 
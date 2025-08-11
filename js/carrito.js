document.addEventListener('DOMContentLoaded', () => {
  const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  const contenedor = document.getElementById('carrito');

  carrito.forEach((p, index)=> {
   
    const div = document.createElement('div');
    div.className = 'producto-carrito';
    div.innerHTML = `
      <img src="${p.imagen}" width="80">
      <h4>${p.nombre}</h4>
      <p>Precio unitario: $${p.precio}</p>
      <p>Cantidad: ${p.cantidad}</p>
      <p>Total: $${p.total.toFixed(2)}</p>
        <button id="btn-eliminar" class="btn-eliminar" data-index="${index}">Eliminar</button>

    `;
    contenedor.appendChild(div);
  });
});

document.addEventListener('click', (e) => {

  if (e.target.classList.contains('btn-eliminar')) {
    const index = e.target.getAttribute('data-index');



    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    carrito.splice(index, 1); // elimina por índice
    localStorage.setItem('carrito', JSON.stringify(carrito));
    // Al eliminar (después de actualizar el localStorage)


     location.reload(); // recarga para reflejar cambios
  }
});

function actualizarTotalCarrito() {
  const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  const total = carrito.reduce((acc, producto) => acc + producto.total, 0);
  document.getElementById('total').value = total.toFixed(2);
}

// Al añadir
//localStorage.setItem('carrito', JSON.stringify(carrito));
actualizarTotalCarrito();



// cosas del pago por paypal   ------------------------------------------------------------------------------------------


// Cargar SDK de PayPal en tu HTML (en <head> o antes de </body>)
// <script src="https://www.paypal.com/sdk/js?client-id=TU_CLIENT_ID&currency=USD"></script>



// cosas del pago por paypal
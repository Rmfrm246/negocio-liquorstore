document.getElementById('loginform').addEventListener('submit', async e => {
  e.preventDefault();


  const res = await fetch('http://127.0.0.1:3000/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ 

   usuario: document.getElementById('usuario').value,
    clave: document.getElementById('contrasena').value

  })

});

  if(res.ok){
    window.location.href ='panel.html';

  }

  const respuesta = await res.text();
  alert(respuesta);
});
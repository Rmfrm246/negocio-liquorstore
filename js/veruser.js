document.addEventListener('DOMContentLoaded', async () => {

try{

    const res = await fetch('http://127.0.0.1:3000/users');
    const users = await res.json();

    console.log("hola");
     console.log(users);

    users.forEach(u => {
        const user = document.createElement('div');
        user.className = 'usuario';
        user.innerHTML = `
                
        <h3>Usuario: ${u.nombre}</h3>
        <h4>Contraseña: ${u.contrasena}</h4>
        <p>ID: ${u.id}</p>
        <button id="eliminar" class="btn-selector" type="submit">Eliminar</button>
        
        `;
        document.getElementById('caja').appendChild(user);
    });

    console.log(user);
    console.log(user.nombre);

}
catch (err){

console.log("error al cargar los datos " + err);

}

});

// para borrar a los usuarios que tienen permitido entrar al panel de administracion 

document.addEventListener('click', async  e =>{

if (e.target.classList.contains('btn-selector')){

   const user = e.target.closest('.usuario');
    
   const id =  user.querySelector('p')?.textContent.replace('ID: ','');

   const res = await fetch('http://127.0.0.1:3000/eliminaruser' , {

        method:'POST',
         headers: {'Content-Type': 'application/json'},
         body: JSON.stringify({

                iduser: id     
             })
        
    })
    
    location.reload();

    const respuesta = await res.text();
    alert(respuesta);
}
else{

    console.log("ha habido un error al eliminar el usuario ")

}






})
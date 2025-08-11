document.getElementById('crear').addEventListener('click', async () =>{

const usuario = document.getElementById('usuario').value;
const contra1 = document.getElementById('contra').value;
const contra2 = document.getElementById('contra_2').value;

if(contra1 == contra2){

    const res = await fetch('http://127.0.0.1:3000/adduser', {

        method:'POST',
          headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({

               user: document.getElementById('usuario').value, 
               clave1: document.getElementById('contra').value   
        })

    })

    
    const respuesta = await res.text();
    alert(respuesta);

    
}else{

    alert("las contraseñas no son iguales");

}

});
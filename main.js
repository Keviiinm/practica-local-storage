const formulario = document.getElementById("formulario");
const input = document.getElementById("nombre");
const saludo = document.getElementById("saludo");
const btnBorrar = document.getElementById("borrar");
const usuarioCreado = document.getElementById("usuario_creado");


document.addEventListener("DOMContentLoaded", () => {

    const userCreated = localStorage.getItem("usuario")
    if (userCreated) {
        usuarioCreado.textContent ="Bienvenido de nuevo" + userCreated;
    }

});


formulario.addEventListener("submit", (e)=> {
    e.preventDefault();

    const nombre = input.value.trim();

    if (nombre == "") {
        alert("ingrese el nombre en el campo")     
        return;
    }

    localStorage.setItem("usuario", nombre );
    saludo.textContent = "bienvenido " + nombre

    input.value= "";

});



btnBorrar.addEventListener ("click", ()=>{
    localStorage.removeItem("usuario");

    saludo.textContent=("Bienvenido Usuario indefinido");

});

document.addEventListener("DOMContentLoaded", () => {

    const usuario_guardado = localStorage.getItem("usuario")
    if (usuario_guardado) {
        saludo.textContent ="Bienvenido de nuevo " + usuario_guardado
    }

});


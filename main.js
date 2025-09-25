
// *VARIABLES GLOBALES

const formulario = document.getElementById("formulario-curso")

const inputCurso = document.getElementById("curso");
const inputProfesor = document.getElementById("profesor");
const inputPrecio = document.getElementById("precio");
const inputCiudad = document.getElementById("ciudad");
const inputCupo = document.getElementById("cupo");
const mensaje = document.getElementById("mensaje_curso")


// *LISTENER

formulario.addEventListener("submit", (e)=> {
    e.preventDefault();

    const curso = inputCurso.value.trim();
    const profesor = inputProfesor.value.trim();
    const precio = inputPrecio.value.trim();
    const ciudad = inputCiudad.value.trim();
    const cupo = inputCupo.value.trim();
    

    if (curso == "" || profesor == "" || precio == "" || ciudad == "" || cupo == "") {
        
        alert("los campos son obligatorios")
        return;
    }
    // *antes era un solo valor ahora lo estamos alimentando
    const nuevoCurso = {
        curso: curso,
        profesor: profesor,
        precio: precio,
        ciudad: ciudad,
        cupo: cupo
    }
    localStorage.setItem("curso", JSON.stringify(nuevoCurso));
    formulario.reset ();
         
});

document.addEventListener("DOMContentLoaded", () => {
    const cursoCreado = localStorage.getItem("curso")
    if (cursoCreado ) {
        const objetoCurso = JSON.parse(cursoCreado)
        mensaje.style.whiteSpace = "pre-line";
        mensaje.innerHTML = "\n Curso: " + objetoCurso.curso + "\n Profesor: " + objetoCurso.profesor + "\n Precio: " + objetoCurso.precio + "\n Ciudad: " + objetoCurso.ciudad + "\n Cupo: " + objetoCurso.cupo;
    }
   
})








































// document.addEventListener("DOMContentLoaded", () => {

//     const userCreated = localStorage.getItem("usuario")
//     if (userCreated) {
//         usuarioCreado.textContent ="Bienvenido de nuevo" + userCreated;
//     }

// });


// formulario.addEventListener("submit", (e)=> {
//     e.preventDefault();

//     const nombre = input.value.trim();

//     if (nombre == "") {
//         alert("ingrese el nombre en el campo")     
//         return;
//     }

//     localStorage.setItem("usuario", nombre );
//     saludo.textContent = "bienvenido " + nombre

//     input.value= "";

// });



// btnBorrar.addEventListener ("click", ()=>{
//     localStorage.removeItem("usuario");

//     saludo.textContent=("Bienvenido Usuario indefinido");

// });

// document.addEventListener("DOMContentLoaded", () => {

//     const usuario_guardado = localStorage.getItem("usuario")
//     if (usuario_guardado) {
//         saludo.textContent ="Bienvenido de nuevo " + usuario_guardado
//     }

// });


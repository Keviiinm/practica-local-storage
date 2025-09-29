const table_body = document.querySelector("#tabla-cursos tbody");


document.addEventListener("DOMContentLoaded", ()=> {
    const cursosGuardados = JSON.parse(localStorage.getItem("cursos")) || [];
    cursosGuardados.forEach((curso) => {

        const fila = document.createElement("tr")

        const tdNombre = document.createElement("td");
        tdNombre.textContent = curso.curso
        const tdprofesor = document.createElement("td");
        tdprofesor.textContent = curso.profesor
        const tdPrecio = document.createElement("td");
        tdPrecio.textContent = curso.precio
        const tdCiudad = document.createElement("td");
        tdCiudad.textContent = curso.ciudad
        const tdCupo = document.createElement("td");
        tdCupo.textContent = curso.cupo

        fila.appendChild(tdNombre)
        fila.appendChild(tdprofesor)
        fila.appendChild(tdPrecio)
        fila.appendChild(tdCiudad)
        fila.appendChild(tdCupo)        

        table_body.appendChild(fila)
    });
});


function registrarEstudiante() {
   
    const cod = document.getElementById("codigoId").value;
    const nom = document.getElementById("nombreId").value;
    const pro = document.getElementById("programaId").value;
    const nota = document.getElementById("notaId").value;
    const mod = document.getElementById("modalidadId").value;
    const extra = document.getElementById("datoExtraId").value;

    let nuevo;

    if (mod === 'P') {
        nuevo = new Presencial(cod, nom, pro, nota, extra);
    } else {
        nuevo = new Virtual(cod, nom, pro, nota, extra);
    }

    
    let estudiantes = JSON.parse(localStorage.getItem("campus_net")) || [];
    estudiantes.push(nuevo);
    localStorage.setItem("campus_net", JSON.stringify(estudiantes));

    
    listar();
    document.getElementById("formCampus").reset();
    
    
    document.getElementById("codigoId").focus();
}

/**
 * Función para mostrar los estudiantes y el promedio (R de CR)
 */
function listar() {
    const lista = JSON.parse(localStorage.getItem("campus_net")) || [];
    const tbody = document.getElementById("tablaBody");
    
    if (!tbody) return; 
    
    tbody.innerHTML = "";

   
    lista.forEach(est => {
        
        tbody.innerHTML += `
            <tr>
                <td>${est.codigoEstudiante}</td>
                <td>${est.nombresApellidos}</td>
                <td>${est.programa}</td>
                <td>${est.modalidadPrograma === 'P' ? 'Presencial' : 'Virtual'}</td>
                <td class="fw-bold text-success">${parseFloat(est.notaDefinitiva).toFixed(2)}</td>
                <td>${est.salon || est.plataforma}</td>
            </tr>
        `;
    });

    
    const promedio = Estudiante.hallarPromedioGrupo(lista);
    const labelPromedio = document.getElementById("promedioTotal");
    
    if (labelPromedio) {
        labelPromedio.innerText = promedio.toFixed(2);
    }
}
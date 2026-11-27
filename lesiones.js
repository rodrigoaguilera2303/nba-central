
const formulario = document.getElementById("form-lesion");
const tabla = document.querySelector(".tabla-lesiones tbody");

let lesiones = JSON.parse(localStorage.getItem("lesionesNBA")) || [];

// Calcular duración de la lesión
function calcularDuracion(inicio, regreso) {
    const fechaInicio = new Date(inicio + "T00:00:00");
    const fechaRegreso = new Date(regreso + "T00:00:00");

    return Math.round(
        (fechaRegreso - fechaInicio) / (1000 * 60 * 60 * 24)
    );
}

// Guardar los datos
function guardarLesiones() {
    localStorage.setItem("lesionesNBA", JSON.stringify(lesiones));
}

// Mostrar las lesiones
function mostrarLesiones() {
    tabla.innerHTML = "";

    lesiones.sort(function(a, b) {
        return a.inicio.localeCompare(b.inicio);
    });

    lesiones.forEach(function(lesion, indice) {
        const fila = document.createElement("tr");

        const datos = [
            lesion.jugador,
            lesion.equipo,
            lesion.tipo,
            lesion.inicio,
            lesion.regreso || "Por definir",
            lesion.regreso ? "Recuperado" : "Fuera",
            lesion.regreso
                ? calcularDuracion(lesion.inicio, lesion.regreso) + " días"
                : "En curso"
        ];

        datos.forEach(function(dato) {
            const celda = document.createElement("td");
            celda.textContent = dato;
            fila.appendChild(celda);
        });

        // Columna de acciones
        const acciones = document.createElement("td");

        const botonEditar = document.createElement("button");
        botonEditar.textContent = "Editar";
        botonEditar.addEventListener("click", function() {
            editarLesion(indice);
        });

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.addEventListener("click", function() {
            eliminarLesion(indice);
        });

        acciones.appendChild(botonEditar);
        acciones.appendChild(botonEliminar);

        if (!lesion.regreso) {
            const botonRegreso = document.createElement("button");
            botonRegreso.textContent = "Registrar regreso";

            botonRegreso.addEventListener("click", function() {
                registrarRegreso(indice);
            });

            acciones.appendChild(botonRegreso);
        }

        fila.appendChild(acciones);
        tabla.appendChild(fila);
    });
}

// Editar una lesión
function editarLesion(indice) {
    const lesion = lesiones[indice];

    const jugador = prompt("Nombre del jugador:", lesion.jugador);
    if (jugador === null || !jugador.trim()) return;

    const equipo = prompt("Equipo:", lesion.equipo);
    if (equipo === null || !equipo.trim()) return;

    const tipo = prompt("Tipo de lesión:", lesion.tipo);
    if (tipo === null || !tipo.trim()) return;

    lesiones[indice].jugador = jugador.trim();
    lesiones[indice].equipo = equipo.trim();
    lesiones[indice].tipo = tipo.trim();

    guardarLesiones();
    mostrarLesiones();
}

// Eliminar una lesión
function eliminarLesion(indice) {
    const confirmar = confirm(
        "¿Estás seguro de que querés eliminar este registro?"
    );

    if (confirmar) {
        lesiones.splice(indice, 1);
        guardarLesiones();
        mostrarLesiones();
    }
}

// Registrar el regreso
function registrarRegreso(indice) {
    const fecha = prompt("Fecha de regreso (AAAA-MM-DD):");

    if (!fecha) return;

    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
        alert("Formato incorrecto. Usá AAAA-MM-DD.");
        return;
    }

    const fechaRegreso = new Date(fecha + "T00:00:00");
    const fechaInicio = new Date(lesiones[indice].inicio + "T00:00:00");

    if (isNaN(fechaRegreso.getTime()) ||
        fechaRegreso.toISOString().slice(0, 10) !== fecha) {
        alert("La fecha no es válida.");
        return;
    }

    if (fechaRegreso < fechaInicio) {
        alert("El regreso no puede ser anterior al inicio.");
        return;
    }

    lesiones[indice].regreso = fecha;

    guardarLesiones();
    mostrarLesiones();
}

// Agregar una nueva lesión
formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const nuevaLesion = {
        jugador: document.getElementById("jugador").value.trim(),
        equipo: document.getElementById("equipo").value.trim(),
        tipo: document.getElementById("lesion").value.trim(),
        inicio: document.getElementById("fecha-inicio").value,
        regreso: null
    };

    lesiones.push(nuevaLesion);

    guardarLesiones();
    mostrarLesiones();

    formulario.reset();
});

// Mostrar registros al abrir la página
mostrarLesiones();

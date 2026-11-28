
const formulario = document.getElementById("form-lesion");
const tabla = document.querySelector(".tabla-lesiones tbody");

let lesiones = [];
let esAdministrador = false;

// Calcular duración de la lesión
function calcularDuracion(inicio, regreso) {
    const fechaInicio = new Date(inicio + "T00:00:00");
    const fechaRegreso = new Date(regreso + "T00:00:00");

    return Math.round(
        (fechaRegreso - fechaInicio) / (1000 * 60 * 60 * 24)
    );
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
        if (esAdministrador) {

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
    }
        tabla.appendChild(fila);
    });
}

// Editar una lesión
async function editarLesion(indice) {
    const lesion = lesiones[indice];

    const jugador = prompt("Nombre del jugador:", lesion.jugador);
    if (jugador === null || !jugador.trim()) return;

    const equipo = prompt("Equipo:", lesion.equipo);
    if (equipo === null || !equipo.trim()) return;

    const tipo = prompt("Tipo de lesión:", lesion.tipo);
    if (tipo === null || !tipo.trim()) return;

    const { error } = await supabaseClient
        .from("lesiones")
        .update({
            jugador: jugador.trim(),
            equipo: equipo.trim(),
            lesion: tipo.trim()
        })
        .eq("id", lesion.id);

    if (error) {
        alert("Error al editar: " + error.message);
        return;
    }

    lesiones[indice].jugador = jugador.trim();
    lesiones[indice].equipo = equipo.trim();
    lesiones[indice].tipo = tipo.trim();

    mostrarLesiones();
}

// Eliminar una lesión
async function eliminarLesion(indice) {
    const confirmar = confirm(
        "¿Estás seguro de que querés eliminar este registro?"
    );

    if (!confirmar) return;

    const lesion = lesiones[indice];

    const { error } = await supabaseClient
        .from("lesiones")
        .delete()
        .eq("id", lesion.id);

    if (error) {
        alert("Error al eliminar: " + error.message);
        return;
    }

    lesiones.splice(indice, 1);
    mostrarLesiones();
}

// Registrar el regreso
async function registrarRegreso(indice) {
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

    const { error } = await supabaseClient
        .from("lesiones")
        .update({ regreso: fecha })
        .eq("id", lesiones[indice].id);

    if (error) {
        alert("Error al registrar el regreso: " + error.message);
        return;
    }

    lesiones[indice].regreso = fecha;
    mostrarLesiones();
}

// Agregar una nueva lesión
formulario.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    const nuevaLesion = {
        jugador: document.getElementById("jugador").value.trim(),
        equipo: document.getElementById("equipo").value.trim(),
        lesion: document.getElementById("lesion").value.trim(),
        fecha_inicio: document.getElementById("fecha-inicio").value,
        regreso: null
    };

    const { error } = await supabaseClient
        .from("lesiones")
        .insert(nuevaLesion);

    if (error) {
        alert("Error al guardar: " + error.message);
        return;
    }

    alert("Lesión guardada correctamente.");

    formulario.reset();
    await cargarLesiones();
}); 
    


// Cargar lesiones desde Supabase
async function cargarLesiones() {
    const { data, error } = await supabaseClient
        .from("lesiones")
        .select("*");

    if (error) {
        alert("Error al cargar lesiones: " + error.message);
        return;
    }

    lesiones = data.map(function(registro) {
        return {
            id: registro.id,
            jugador: registro.jugador,
            equipo: registro.equipo,
            tipo: registro.lesion,
            inicio: registro.fecha_inicio,
            regreso: registro.regreso
        };
    });

    mostrarLesiones();
}
// Mostrar registros al abrir la página
mostrarLesiones();

const formularioLogin = document.getElementById("form-login");
const botonCerrarSesion = document.getElementById("cerrarSesion");
const seccionLogin = document.getElementById("loginAdmin");
const formularioLesiones = document.querySelector(".formulario-lesiones");

async function actualizarAcceso() {
    const { data } = await supabaseClient.auth.getSession();
    const haySesion = !!data.session;
    esAdministrador = haySesion;

    formularioLogin.style.display = haySesion ? "none" : "block";
    botonCerrarSesion.style.display = haySesion ? "block" : "none";
    formularioLesiones.style.display = haySesion ? "block" : "none";

    await cargarLesiones();
}

formularioLogin.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    const email = document.getElementById("emailAdmin").value;
    const password = document.getElementById("passwordAdmin").value;

    const { error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        alert("Error al iniciar sesión: " + error.message);
        return;
    }

    alert("¡Sesión iniciada correctamente!");
    actualizarAcceso();
});

botonCerrarSesion.addEventListener("click", async function() {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        alert("Error al cerrar sesión: " + error.message);
        return;
    }

    actualizarAcceso();
    mostrarLesiones();
});

actualizarAcceso();

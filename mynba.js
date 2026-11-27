const equiposNBA = [
    "Atlanta Hawks",
    "Boston Celtics",
    "Brooklyn Nets",
    "Charlotte Hornets",
    "Chicago Bulls",
    "Cleveland Cavaliers",
    "Dallas Mavericks",
    "Denver Nuggets",
    "Detroit Pistons",
    "Golden State Warriors",
    "Houston Rockets",
    "Indiana Pacers",
    "Los Angeles Clippers",
    "Los Angeles Lakers",
    "Memphis Grizzlies",
    "Miami Heat",
    "Milwaukee Bucks",
    "Minnesota Timberwolves",
    "New Orleans Pelicans",
    "New York Knicks",
    "Oklahoma City Thunder",
    "Orlando Magic",
    "Philadelphia 76ers",
    "Phoenix Suns",
    "Portland Trail Blazers",
    "Sacramento Kings",
    "San Antonio Spurs",
    "Toronto Raptors",
    "Utah Jazz",
    "Washington Wizards"
];

const tabla = document.getElementById("tablaEquipos");
let datosEquipos = JSON.parse(localStorage.getItem("datosEquiposNBA")) || {};
const conferenciaEste = [
    "Atlanta Hawks",
    "Boston Celtics",
    "Brooklyn Nets",
    "Charlotte Hornets",
    "Chicago Bulls",
    "Cleveland Cavaliers",
    "Detroit Pistons",
    "Indiana Pacers",
    "Miami Heat",
    "Milwaukee Bucks",
    "New York Knicks",
    "Orlando Magic",
    "Philadelphia 76ers",
    "Toronto Raptors",
    "Washington Wizards"
];

const conferenciaOeste = [
    "Dallas Mavericks",
    "Denver Nuggets",
    "Golden State Warriors",
    "Houston Rockets",
    "Los Angeles Clippers",
    "Los Angeles Lakers",
    "Memphis Grizzlies",
    "Minnesota Timberwolves",
    "New Orleans Pelicans",
    "Oklahoma City Thunder",
    "Phoenix Suns",
    "Portland Trail Blazers",
    "Sacramento Kings",
    "San Antonio Spurs",
    "Utah Jazz"
];

function mostrarEquipos(equipos) {
    equipos.sort(function(a, b) {
    const datosA = datosEquipos[a] || { victorias: 0, derrotas: 0 };
    const datosB = datosEquipos[b] || { victorias: 0, derrotas: 0 };

    const partidosA = datosA.victorias + datosA.derrotas;
    const partidosB = datosB.victorias + datosB.derrotas;

    const porcentajeA = partidosA === 0 ? 0 : datosA.victorias / partidosA;
    const porcentajeB = partidosB === 0 ? 0 : datosB.victorias / partidosB;

    return porcentajeB - porcentajeA;
});
    equipos.forEach(function(equipo, indice) {
        const fila = document.createElement("tr");

        const datos = datosEquipos[equipo] || {
    victorias: 0,
    derrotas: 0
};

const partidos = datos.victorias + datos.derrotas;

const porcentaje = partidos === 0
    ? 0
    : (datos.victorias / partidos) * 100;

fila.innerHTML = `
    <td>${indice + 1}°</td>
    <td>${equipo}</td>
    <td>${datos.victorias}</td>
    <td>${datos.derrotas}</td>
    <td>${porcentaje.toFixed(1)}%</td>
    <td>
        <button onclick="editarEquipo('${equipo}')">Editar</button>
    </td>
`;

        tabla.appendChild(fila);
    });
}
function editarEquipo(equipo) {
    const filas = tabla.querySelectorAll("tr");

    filas.forEach(function(fila) {
        if (fila.cells.length > 1 && fila.cells[1].textContent === equipo) {

            let victorias = prompt("¿Cuántas victorias tiene " + equipo + "?");

            if (victorias === null) return;

            let derrotas = prompt("¿Cuántas derrotas tiene " + equipo + "?");

            if (derrotas === null) return;

            victorias = Number(victorias);
            derrotas = Number(derrotas);

            if (
                !Number.isInteger(victorias) ||
                !Number.isInteger(derrotas) ||
                victorias < 0 ||
                derrotas < 0
            ) {
                alert("Ingresá números enteros válidos.");
                return;
            }

            const partidos = victorias + derrotas;
            const porcentaje = partidos === 0
                ? 0
                : (victorias / partidos) * 100;

            datosEquipos[equipo] = {
    victorias: victorias,
    derrotas: derrotas
};

localStorage.setItem("datosEquiposNBA", JSON.stringify(datosEquipos));
actualizarResumenPortland();


fila.cells[2].textContent = victorias;
fila.cells[3].textContent = derrotas;
fila.cells[4].textContent = porcentaje.toFixed(1) + "%";
        }
    });
}

tabla.innerHTML = `
    <tr class="titulo-conferencia">
        <td colspan="5">CONFERENCIA ESTE</td>
    </tr>
`;

mostrarEquipos(conferenciaEste);

tabla.innerHTML += `
    <tr class="titulo-conferencia">
        <td colspan="5">CONFERENCIA OESTE</td>
    </tr>
`;

mostrarEquipos(conferenciaOeste);

function actualizarResumenPortland() {
    const datos = datosEquipos["Portland Trail Blazers"] || {
        victorias: 0,
        derrotas: 0
    };

    const partidos = datos.victorias + datos.derrotas;

    const porcentaje = partidos === 0
        ? 0
        : (datos.victorias / partidos) * 100;

    document.getElementById("victoriasPortland").textContent = datos.victorias;

    document.getElementById("derrotasPortland").textContent = datos.derrotas;

    document.getElementById("porcentajePortland").textContent =
        porcentaje.toFixed(1) + "%";

        const equiposOesteOrdenados = [...conferenciaOeste];

equiposOesteOrdenados.sort(function(a, b) {
    const datosA = datosEquipos[a] || { victorias: 0, derrotas: 0 };
    const datosB = datosEquipos[b] || { victorias: 0, derrotas: 0 };

    const partidosA = datosA.victorias + datosA.derrotas;
    const partidosB = datosB.victorias + datosB.derrotas;

    const porcentajeA = partidosA === 0 ? 0 : datosA.victorias / partidosA;
    const porcentajeB = partidosB === 0 ? 0 : datosB.victorias / partidosB;

    return porcentajeB - porcentajeA;
});

const posicion = equiposOesteOrdenados.indexOf("Portland Trail Blazers") + 1;

document.getElementById("posicionPortland").textContent =
    posicion + "° del Oeste";
}
actualizarResumenPortland();

let jugadoresNBA = JSON.parse(localStorage.getItem("jugadoresNBA")) || [];

function agregarJugador() {
    const nombre = document.getElementById("nombreJugador").value.trim();
    const equipo = document.getElementById("equipoJugador").value.trim();

    const puntos = Number(document.getElementById("puntosJugador").value);
    const rebotes = Number(document.getElementById("rebotesJugador").value);
    const asistencias = Number(document.getElementById("asistenciasJugador").value);

    if (
        !nombre ||
        !equipo ||
        document.getElementById("puntosJugador").value === "" ||
        document.getElementById("rebotesJugador").value === "" ||
        document.getElementById("asistenciasJugador").value === ""
    ) {
        alert("Completá todos los campos.");
        return;
    }

    if (
        ![puntos, rebotes, asistencias].every(Number.isFinite) ||
        puntos < 0 || rebotes < 0 || asistencias < 0
    ) {
        alert("Ingresá estadísticas válidas.");
        return;
    }

    jugadoresNBA.push({
        nombre: nombre,
        equipo: equipo,
        puntos: puntos,
        rebotes: rebotes,
        asistencias: asistencias
    });

    localStorage.setItem("jugadoresNBA", JSON.stringify(jugadoresNBA));
    mostrarTopPuntos();

    alert("Jugador agregado correctamente.");

    document.getElementById("nombreJugador").value = "";
    document.getElementById("equipoJugador").value = "";
    document.getElementById("puntosJugador").value = "";
    document.getElementById("rebotesJugador").value = "";
    document.getElementById("asistenciasJugador").value = "";
}
function mostrarTopPuntos() {
    const tabla = document.getElementById("tablaTopPuntos");

    const jugadoresOrdenados = [...jugadoresNBA].sort(function(a, b) {
        return b.puntos - a.puntos;
    });

    tabla.innerHTML = "";

    jugadoresOrdenados.slice(0, 15).forEach(function(jugador, indice) {
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${indice + 1}°</td>
            <td>${jugador.nombre}</td>
            <td>${jugador.equipo}</td>
            <td>${jugador.puntos}</td>
            <td>${jugador.rebotes}</td>
            <td>${jugador.asistencias}</td>
            <td>
    <button onclick="editarJugador(${indice})">Editar</button>
    <button onclick="eliminarJugador(${indice})">Eliminar</button>
</td>
        `;

        tabla.appendChild(fila);
    });
}

mostrarTopPuntos();

function editarJugador(indice) {
    const jugador = jugadoresNBA[indice];

    const nuevoPuntos = prompt("Puntos por partido:", jugador.puntos);

    if (nuevoPuntos === null || nuevoPuntos.trim() === "") return;

    const nuevosRebotes = prompt("Rebotes por partido:", jugador.rebotes);

    if (nuevosRebotes === null || nuevosRebotes.trim() === "") return;

    const nuevasAsistencias = prompt("Asistencias por partido:", jugador.asistencias);

    if (nuevasAsistencias === null || nuevasAsistencias.trim() === "") return;

    const puntos = Number(nuevoPuntos);
    const rebotes = Number(nuevosRebotes);
    const asistencias = Number(nuevasAsistencias);

    if (![puntos, rebotes, asistencias].every(Number.isFinite) ||
        puntos < 0 || rebotes < 0 || asistencias < 0) {
        alert("Ingresá estadísticas válidas.");
        return;
    }

    jugador.puntos = puntos;
    jugador.rebotes = rebotes;
    jugador.asistencias = asistencias;

    localStorage.setItem("jugadoresNBA", JSON.stringify(jugadoresNBA));

    mostrarTopPuntos();
}

function eliminarJugador(indice) {
    const confirmar = confirm("¿Querés eliminar a este jugador?");

    if (!confirmar) return;

    jugadoresNBA.splice(indice, 1);

    localStorage.setItem("jugadoresNBA", JSON.stringify(jugadoresNBA));

    mostrarTopPuntos();
}
// --- LISTA DONDE SE GUARDAN LAS CITAS (simulación de BD) ---
let citas = [];

// --- CAPTURA DE ELEMENTOS ---
const tabla = document.getElementById("tabla-citas");
const btnConfirmar = document.getElementById("btn-confirmar");
const btnCancelar = document.getElementById("btn-cancelar");
const email= localStorage.getItem("email");
document.getElementById("emailText").textContent = email;
// --- CONFIRMAR CITA ---
btnConfirmar.addEventListener("click", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const identificacion = document.getElementById("identificacion").value.trim();
    const email = document.getElementById("email").value.trim();
    const especialidad = document.getElementById("especialidad").value;
    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;

    // Validaciones básicas
    if (!nombre || !identificacion || !email || !especialidad || !fecha || !hora) {
        alert("Por favor completa todos los campos.");
        return;
    }

    // Crear objeto de cita
    const cita = {
        id: Date.now(),
        nombre,
        identificacion,
        email,
        especialidad,
        fecha,
        hora,
        estado: "Programada"
    };

    // Guardar en la lista
    citas.push(cita);

    // Actualizar tabla
    renderCitas();

    // Limpiar formulario
    limpiarCampos();

    alert("¡Cita agendada con éxito!");
});

// --- CANCELAR / LIMPIAR ---
btnCancelar.addEventListener("click", (e) => {
    e.preventDefault();
    limpiarCampos();
    alert("Datos reseteados.");
});

// --- FUNCIÓN PARA LIMPIAR FORMULARIO ---
function limpiarCampos() {
    document.getElementById("nombre").value = "";
    document.getElementById("identificacion").value = "";
    document.getElementById("email").value = "";
    document.getElementById("especialidad").selectedIndex = 0;
    document.getElementById("fecha").value = "";
    document.getElementById("hora").value = "";
}

// --- MOSTRAR CITAS EN LA TABLA ---
function renderCitas() {
    tabla.innerHTML = "";

    citas.forEach(c => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${c.nombre}</td>
            <td>${c.especialidad}</td>
            <td>
                <input type="datetime-local" 
                    value="${convertirAFechaHora(c.fecha, c.hora)}" 
                    data-id="${c.id}" 
                    class="edit-fecha">
            </td>
            <td>${c.estado}</td>
            <td>
                <button class="btn-eliminar" data-id="${c.id}">Eliminar</button>
                <button class="btn-guardar" data-id="${c.id}">Guardar</button>
            </td>
        `;

        tabla.appendChild(row);
    });

    activarBotones();
}

// --- CONVERTIR FECHA + HORA A DATETIME-LOCAL ---
function convertirAFechaHora(fecha, hora) {
    return `${fecha}T${hora}`;
}

// --- ACTIVAR BOTONES DE ELIMINAR Y GUARDAR ---
function activarBotones() {
    document.querySelectorAll(".btn-eliminar").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            citas = citas.filter(c => c.id != id);
            renderCitas();
        });
    });

    document.querySelectorAll(".btn-guardar").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            const input = document.querySelector(`input[data-id="${id}"]`);
            const valor = input.value;

            const [newFecha, newHora] = valor.split("T");

            // Buscar cita y actualizar
            const cita = citas.find(c => c.id == id);
            if (cita) {
                cita.fecha = newFecha;
                cita.hora = newHora;
            }

            alert("Cita actualizada.");
            renderCitas();
        });
    });
}

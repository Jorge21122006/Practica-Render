// =========================
// ¿Qué es una promesa?
// =========================
// Una promesa es un objeto que representa una operación
// que se completará en el futuro (éxito o error).

// =========================
// ¿Qué hace fetch()?
// =========================
// fetch() permite hacer solicitudes a una API.
// Devuelve una promesa con la respuesta.

// =========================
// Elementos del DOM
// =========================
const btn = document.getElementById("btnCargar");
const contenedor = document.getElementById("contenedor");
const buscador = document.getElementById("buscador");
const loader = document.getElementById("loader");

let usuarios = [];

// =========================
// Evento botón
// =========================
btn.addEventListener("click", cargarUsuarios);

// =========================
// Función para consumir API
// =========================
function cargarUsuarios() {
    loader.classList.remove("oculto");

    fetch("https://jsonplaceholder.typicode.com/users")
        .then(respuesta => {
            if (!respuesta.ok) {
                throw new Error("Error al obtener datos");
            }
            return respuesta.json();
        })
        .then(datos => {
            usuarios = datos;
            mostrarUsuarios(datos);
            loader.classList.add("oculto");
        })
        .catch(error => {
            // =========================
            // Manejo de errores
            // =========================
            console.error("Error:", error);
            loader.classList.add("oculto");
        });
}

// =========================
// Mostrar usuarios
// =========================
function mostrarUsuarios(lista) {
    contenedor.innerHTML = "";

    lista.forEach(user => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${user.name}</h3>
            <p><b>Email:</b> ${user.email}</p>
            <p><b>Ciudad:</b> ${user.address.city}</p>
            <p><b>Empresa:</b> ${user.company.name}</p>
            <p><b>Teléfono:</b> ${user.phone}</p>
            <p><b>Web:</b> ${user.website}</p>
        `;

        contenedor.appendChild(card);
    });
}

// =========================
// Buscador
// =========================
buscador.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase();

    const filtrados = usuarios.filter(u =>
        u.name.toLowerCase().includes(texto)
    );

    mostrarUsuarios(filtrados);
});
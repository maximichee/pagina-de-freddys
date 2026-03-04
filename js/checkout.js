const pedido = JSON.parse(localStorage.getItem("pedidoPendiente"));

const checkoutSummary = document.getElementById("checkoutSummary");
const subtotalEl = document.getElementById("checkoutSubtotal");
const envioEl = document.getElementById("checkoutEnvio");
const totalEl = document.getElementById("checkoutTotal");
const form = document.getElementById("checkoutForm");

let costoEnvio = 0;

// 🚨 Si no hay pedido, volver al carrito
if (!pedido) {
    window.location.href = "carrito.html";
}

// 🔥 Mostrar resumen del pedido
function renderResumen() {

    checkoutSummary.innerHTML = "";

    pedido.items.forEach(item => {

        const div = document.createElement("div");
        div.classList.add("checkout-item");

        div.innerHTML = `
            <div>
                <strong>${item.nombre}</strong> (${item.tipo}) x${item.cantidad}
            </div>
            <div>$${item.precio * item.cantidad}</div>
        `;

        checkoutSummary.appendChild(div);
    });

    subtotalEl.textContent = "$" + pedido.total;
    envioEl.textContent = "$0";
    totalEl.textContent = "$" + pedido.total;
}

renderResumen();


// 🔥 Calcular envío dinámicamente
const radiosEnvio = document.querySelectorAll('input[name="envio"]');

radiosEnvio.forEach(radio => {
    radio.addEventListener("change", () => {

        switch (radio.value) {
            case "retiro":
                costoEnvio = 0;
                break;
            case "1km":
                costoEnvio = 2000;
                break;
            case "3km":
                costoEnvio = 2500;
                break;
            case "4km":
                costoEnvio = 3500;
                break;
            case "6km":
                costoEnvio = 4500;
                break;
        }

        envioEl.textContent = "$" + costoEnvio;
        totalEl.textContent = "$" + (pedido.total + costoEnvio);
    });
});


// 🔥 Confirmar pedido
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;
    const direccion = document.getElementById("direccion").value;
    const envioSeleccionado = document.querySelector('input[name="envio"]:checked');
    const pagoSeleccionado = document.querySelector('input[name="pago"]:checked');
    const observaciones = document.getElementById("observaciones").value;

    if (!envioSeleccionado) {
        alert("Selecciona una forma de envío");
        return;
    }

    if (!pagoSeleccionado) {
        alert("Selecciona un medio de pago");
        return;
    }

    if (envioSeleccionado.value !== "retiro" && direccion.trim() === "") {
        alert("Debes ingresar tu dirección para envío");
        return;
    }

    const pedidoFinal = {
        ...pedido,
        envio: costoEnvio,
        totalFinal: pedido.total + costoEnvio,
        cliente: {
            nombre,
            telefono,
            direccion: envioSeleccionado.value === "retiro" ? "Retiro en local" : direccion,
            metodoEnvio: envioSeleccionado.value,
            metodoPago: pagoSeleccionado.value,
            observaciones
        },
        estado: "pendiente",
        fechaConfirmacion: new Date().toLocaleString()
    };

    localStorage.setItem("pedidoFinal", JSON.stringify(pedidoFinal));

    localStorage.removeItem("carrito");
    localStorage.removeItem("pedidoPendiente");

// Mostrar notificación
const noti = document.getElementById("pedidoNotificacion");
const numeroPedido = document.getElementById("numeroPedido");

numeroPedido.textContent = "📦 Número de pedido: " + pedidoFinal.id;

// Mostrar
noti.classList.remove("hidden");

setTimeout(() => {
    noti.classList.add("show");
}, 50);

// Después de 12 segundos ocultar
setTimeout(() => {
    noti.classList.remove("show");
}, 12000);

// Después de 13 segundos redirigir
setTimeout(() => {
    window.location.href = "index.html";
}, 13000);
});
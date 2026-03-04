const cartItemsContainer = document.getElementById("cartItems");
const subtotalEl = document.getElementById("subtotal");
const totalEl = document.getElementById("total");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function renderCarrito() {

    cartItemsContainer.innerHTML = "";

    if (carrito.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <h3>Tu carrito está vacío 🛒</h3>
                <a href="index.html" class="btn-primary">Ver menú</a>
            </div>
        `;
        subtotalEl.textContent = "$0";
        totalEl.textContent = "$0";
        return;
    }

    let subtotal = 0;

    carrito.forEach((item, index) => {

        subtotal += item.precio * item.cantidad;

        const div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            <button class="remove-item" onclick="eliminar(${index})">✕</button>

            <img src="${item.imagen}" class="cart-img">

            <div class="cart-info">
                <h4>${item.nombre}</h4>
                <p class="cart-size">(${item.tipo})</p>

                <div class="quantity-control">
                    <button onclick="cambiarCantidad(${index}, -1)">−</button>
                    <span>${item.cantidad}</span>
                    <button onclick="cambiarCantidad(${index}, 1)">+</button>
                </div>

                <button class="comment-btn" onclick="agregarComentario(${index})">
                    + Agregar comentario
                </button>
            </div>

            <div class="cart-price">
                $${item.precio * item.cantidad}
            </div>
        `;

        cartItemsContainer.appendChild(div);
    });

    subtotalEl.textContent = "$" + subtotal;
    totalEl.textContent = "$" + subtotal;
}

function cambiarCantidad(index, cambio) {
    carrito[index].cantidad += cambio;

    if (carrito[index].cantidad <= 0) {
        carrito.splice(index, 1);
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    renderCarrito();
}

function eliminar(index) {
    carrito.splice(index, 1);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    renderCarrito();
}

function agregarComentario(index) {
    const comentario = prompt("Escribe tu comentario para este producto:");

    if (comentario) {
        carrito[index].comentario = comentario;
        localStorage.setItem("carrito", JSON.stringify(carrito));
        renderCarrito();
    }
}

renderCarrito();

// 🔥 Botón continuar
const continuarBtn = document.querySelector(".continue-btn");

if (continuarBtn) {
    continuarBtn.addEventListener("click", () => {

        if (carrito.length === 0) {
            alert("Tu carrito está vacío");
            return;
        }

        const pedido = {
            id: "PED" + Date.now(),
            fecha: new Date().toLocaleString(),
            estado: "pendiente",
            items: carrito,
            total: carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0)
        };

        localStorage.setItem("pedidoPendiente", JSON.stringify(pedido));

        window.location.href = "checkout.html";
    });
}
const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const producto = productos[id];

if (producto) {

    const mainImage = document.getElementById("mainImage");
    const thumbnails = document.getElementById("thumbnails");
    const name = document.getElementById("productName");
    const description = document.getElementById("productDescription");
    const options = document.getElementById("productOptions");

    name.textContent = producto.nombre;
    description.textContent = producto.descripcion;

    // Imagen principal
    mainImage.src = producto.imagenes[0];

    // Miniaturas
    producto.imagenes.forEach(img => {
        const thumb = document.createElement("img");
        thumb.src = img;

        thumb.addEventListener("click", () => {
        mainImage.src = img;
        });

        thumbnails.appendChild(thumb);
    });

    Object.entries(producto.precios).forEach(([tipo, precio], i) => {

    const label = document.createElement("label");

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "size";
    input.value = tipo;

    if (i === 0) {
        input.checked = true;
        label.classList.add("selected");
    }

    label.appendChild(input);
    label.append(` ${tipo.toUpperCase()} - $${precio}`);

    label.addEventListener("click", () => {

        document.querySelectorAll(".product-options label")
            .forEach(l => l.classList.remove("selected"));

        label.classList.add("selected");
        input.checked = true;
    });

    options.appendChild(label);
});

document.querySelector(".add-cart").addEventListener("click", () => {

    const selected = document.querySelector('input[name="size"]:checked');

    if (!selected) {
        alert("Seleccioná una opción");
        return;
    }

    const tipoSeleccionado = selected.value;
    const precio = producto.precios[tipoSeleccionado];

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    carrito.push({
        nombre: producto.nombre,
        precio: precio,
        imagen: producto.imagenes[0],
        cantidad: 1,
        tipo: tipoSeleccionado
    });

    localStorage.setItem("carrito", JSON.stringify(carrito));

    window.location.href = "carrito.html";
});

} 
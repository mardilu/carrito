let carrito = [];
const listaCarrito = document.getElementById("listaCarrito");
const totalHTML = document.getElementById("total");
const contador = document.getElementById("contador");

const modalCarrito = document.getElementById("modalCarrito");
const btnCarrito = document.getElementById("btnCarrito");
const cerrarModal = document.getElementById("cerrarModal");

/* AGREGAR AL CARRITO */
document.querySelectorAll(".agregar-carrito").forEach(boton => {
    boton.addEventListener("click", () => {
        const nombre = boton.dataset.nombre;
        const precio = parseInt(boton.dataset.precio);

        carrito.push({ nombre, precio });
        actualizarCarrito();
    });
});

/* MOSTRAR MODAL DEL CARRITO */
btnCarrito.addEventListener("click", () => {
    modalCarrito.classList.remove("oculto");
});

/* CERRAR MODAL */
cerrarModal.addEventListener("click", () => {
    modalCarrito.classList.add("oculto");
});

/* CERRAR MODAL AL HACER CLICK AFUERA */
window.addEventListener("click", (e) => {
    if (e.target === modalCarrito) {
        modalCarrito.classList.add("oculto");
    }
});

/* ACTUALIZAR CARRITO */
function actualizarCarrito() {
    listaCarrito.innerHTML = "";
    let total = 0;

    carrito.forEach((item, index) => {
        total += item.precio;

        const li = document.createElement("li");
        li.textContent = `${item.nombre} - $${item.precio}`;

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Quitar";
        btnEliminar.classList.add("eliminar");
        btnEliminar.onclick = () => {
            carrito.splice(index, 1);
            actualizarCarrito();
        };

        li.appendChild(btnEliminar);
        listaCarrito.appendChild(li);
    });

    totalHTML.textContent = total;
    contador.textContent = carrito.length;
}

/* BUSCADOR */
const btnBuscar = document.getElementById("btnBuscar");
const buscador = document.getElementById("buscador");
const productos = document.querySelectorAll(".producto");

btnBuscar.addEventListener("click", () => {
    const texto = buscador.value.toLowerCase();

    productos.forEach(producto => {
        const nombre = producto.querySelector("h3").textContent.toLowerCase();

        producto.style.display = nombre.includes(texto) ? "block" : "none";
    });
});

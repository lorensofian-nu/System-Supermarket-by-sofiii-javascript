const productos = [
    { id: 1, nombre: "Manzanas", precio: 2.50, categoria: "Frutas" },
    { id: 2, nombre: "Leche", precio: 3.20, categoria: "Lácteos" },
    { id: 3, nombre: "Pan", precio: 1.80, categoria: "Panadería" },
    { id: 4, nombre: "Queso", precio: 5.00, categoria: "Lácteos" },
    { id: 5, nombre: "Tomates", precio: 2.00, categoria: "Verduras" },
    { id: 6, nombre: "Huevos", precio: 4.50, categoria: "Lácteos" },
    { id: 7, nombre: "Arroz", precio: 3.00, categoria: "Granos" },
    { id: 8, nombre: "Aceite", precio: 6.00, categoria: "Aceites" },
    { id: 9, nombre: "Arandanos", precio: 9.00, categoria: "fruta" },
    { id: 10, nombre: "shampoo", precio: 12.00, categoria: "aseo-personal" },
    { id: 11, nombre: "Acondicionador", precio: 15.00, categoria: "aseo-personal" },
    { id: 12, nombre: "jabon liquido", precio: 5.00, categoria: "aseo-personal" }
];

let carrito = [];

function mostrarproductos() {
    const productosListaprduct = document.getElementById("productosLista");
    productosListaprduct.innerHTML = "";

    productos.forEach(({ id, nombre, precio }) => {
        const div = document.createElement("div");
        const nombreproduc = document.createElement("span");
        const precioproduc = document.createElement("span");
        const btnAggproduc = document.createElement("button");

        div.classList.add("producto-card");
        nombreproduc.textContent = nombre;
        precioproduc.textContent = precio;
        btnAggproduc.textContent = "Agregar";
        btnAggproduc.setAttribute("onclick", `agregarAlCarrito(${id})`);

        div.appendChild(nombreproduc);
        div.appendChild(precioproduc);
        div.appendChild(btnAggproduc);
        productosListaprduct.appendChild(div);
    });
}

const agregarAlCarrito = (idBuscar) => {
    const { id, nombre, precio } = productos.find(product => product.id === idBuscar);
    const itemEnCarrito = carrito.find(item => id === item.id);

    if (itemEnCarrito) {
        itemEnCarrito.cantidad += 1;
    } else {
        carrito.push({
            id,
            nombre,
            precio,
            cantidad: 1
        });
    }

    actualizarCarrito();
};

const actualizarCarrito = () => {
    const carritoListaproduc = document.getElementById("carritoLista");
    carritoListaproduc.innerHTML = "";

    if (carrito.length === 0) {
        const avisoproduc = document.createElement("span");
        avisoproduc.textContent = "power rangerel carrito está vacío";
        carritoListaproduc.appendChild(avisoproduc);
    } else {
        carrito.forEach(({ id, nombre, precio, cantidad }) => {
            const itemproduct = document.createElement("div");
            const nombreproduct = document.createElement("span");
            const precioproduc = document.createElement("span");
            const cantidadproduct = document.createElement("span");
            const btnproduc = document.createElement("button");

            itemproduct.classList.add("carrito-item");
            nombreproduct.textContent = nombre;
            precioproduc.textContent = precio;
            cantidadproduct.textContent = cantidad;
            btnproduc.textContent = "Eliminar";
            btnproduc.setAttribute("onclick", `eliminarDelCarrito(${id})`);

            itemproduct.appendChild(nombreproduct);
            itemproduct.appendChild(precioproduc);
            itemproduct.appendChild(cantidadproduct);
            itemproduct.appendChild(btnproduc);
            carritoListaproduc.appendChild(itemproduct);
        });
    }

    actualizarTotales();
};

function actualizarTotales() {
    const totalCantidad = carrito.reduce((total, item) => total + item.cantidad, 0);
    const totalPrecio = carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);

    document.getElementById("totalCantidad").textContent = totalCantidad;
    document.getElementById("totalPrecio").textContent = totalPrecio.toFixed(2);
}

document.getElementById("limpiarCarrito").addEventListener("click", () => {
    carrito = [];
    actualizarCarrito();
    actualizarTotales();
});

function eliminarDelCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    actualizarCarrito();
}

mostrarproductos();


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
    const productosLista = document.getElementById("productoLista");
    productosLista.innerHTML = ""
    productos.forEach( producto => {
        const card = document.createElement("div");
        card.classList.add("producto-card");
        card.textContent("nombre");
        card.textContent("precio");
        
        <h3> </h3>

    })
};
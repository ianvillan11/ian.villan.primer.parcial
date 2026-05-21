window.onload = () => {
    cargarProductosCarrito();
};

function obtenerCarrito() {
    return JSON.parse(localStorage.getItem("carritoBurgers")) || [];
}

function cargarProductosCarrito() {
    let tabla = document.getElementById("tabla-carrito");
    const contenedorTotal = document.getElementById("monto-total");
    let carrito = obtenerCarrito();

    if (tabla) {
        tabla.innerHTML = `
            <tr class="fila-header-carrito">
                <td class="celda-header-tabla-carrito">Nombre del producto</td>
                <td class="celda-header-tabla-carrito">Cantidad</td>
                <td class="celda-header-tabla-carrito">Precio unitario</td>
            </tr>
        `;
    }

    let totalGeneral = 0;

    carrito = carrito.filter(item => item.cantidad > 0);

    if (carrito.length === 0) {
        if (contenedorTotal) contenedorTotal.innerText = "0";
        return;
    }

    carrito.forEach(prod => {
        const subtotalProducto = prod.precio * prod.cantidad;
        totalGeneral += subtotalProducto;

        if (tabla) {
            tabla.innerHTML += `
                <tr>
                    <td>${prod.nombre}</td>
                    <td>${prod.cantidad}</td>
                    <td>$${prod.precio}</td>
                </tr>
            `;
        }
    });

    if (contenedorTotal) {
        contenedorTotal.innerText = totalGeneral;
    }
}

function limpiarCarrito() {
    localStorage.removeItem("carritoBurgers");
    alert("Carrito limpiado correctamente");
    cargarProductosCarrito();
}
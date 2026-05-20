
// ==========================================================================
// 1. ESTRUCTURA DE DATOS PRINCIPAL (BASE DE DATOS EN MEMORIA)
// ==========================================================================

// Array de objetos que representa el catálogo fijo de productos.
// Los nombres e imágenes están en minúsculas para sincronizarse con los archivos del sistema.
const productosFrutas = [
  { id: 1, nombre: "arandano", precio: 5000, imagen: "img/arandano.jpg" },
  { id: 2, nombre: "banana", precio: 1000, imagen: "img/banana.jpg" },
  { id: 3, nombre: "frambuesa", precio: 4000, imagen: "img/frambuesa.png" },
  { id: 4, nombre: "frutilla", precio: 3000, imagen: "img/frutilla.jpg" },
  { id: 5, nombre: "kiwi", precio: 2000, imagen: "img/kiwi.jpg" },
  { id: 6, nombre: "mandarina", precio: 800, imagen: "img/mandarina.jpg" },
  { id: 7, nombre: "manzana", precio: 1500, imagen: "img/manzana.jpg" },
  { id: 8, nombre: "naranja", precio: 9000, imagen: "img/naranja.jpg" },
  { id: 9, nombre: "pera", precio: 2500, imagen: "img/pera.jpg" },
  { id: 10, nombre: "anana", precio: 3000, imagen: "img/anana.jpg" },
  { id: 11, nombre: "pomelo-amarillo", precio: 2000, imagen: "img/pomelo-amarillo.jpg" },
  { id: 12, nombre: "pomelo-rojo", precio: 2000, imagen: "img/pomelo-rojo.jpg" },
  { id: 13, nombre: "sandia", precio: 3500, imagen: "img/sandia.jpg" }
];

// Variables de estado globales de la aplicación
let frutasFiltradasYOrdenadas = [...productosFrutas]; // Copia de trabajo para no alterar el catálogo original al filtrar u ordenar
let carrito = [];          
let contadorProductosGlobal = 0;                          // Array dinámico que almacenará los productos seleccionados por el usuario

// ==========================================================================
// 2. RENDERIZADO Y PRESENTACIÓN DE DATOS (INTERFAZ DE USUARIO)
// ==========================================================================

/**
 * Inserta el nombre del alumno dinámicamente en el elemento HTML correspondiente del header.
 */
function imprimirDatosAlumno() {
    const alumno = { dni: "46.413.950", nombre: "Ian", apellido: "Villan" };
    console.log(`Alumno: ${alumno.nombre} ${alumno.apellido} - DNI: ${alumno.dni}`);
    const contenedorNombre = document.querySelector(".nombreAlumno");
    if (contenedorNombre) contenedorNombre.textContent = `${alumno.nombre} ${alumno.apellido}`;
}

/**
 * Recorre un array de frutas y genera la estructura de tarjetas HTML dentro de la cuadrícula.
 * @param {Array} frutasAMostrar - Lista de productos que se van a renderizar (por defecto el catálogo completo)
 */
function imprimirProductos(frutasAMostrar = productosFrutas) {
    const contenedor = document.querySelector(".contenedor-productos");
    if (contenedor) {
        contenedor.innerHTML = ""; // Limpia el contenedor para evitar duplicaciones al actualizar
        
        // Renderizado del mensaje de contingencia si no hay coincidencias en la búsqueda
        if (frutasAMostrar.length === 0) {
            contenedor.innerHTML = `<p class="sin-resultados">No se encontraron frutas que coincidan con la búsqueda.</p>`;
            return;
        }
        
        // Construcción dinámica de cada tarjeta de producto
        frutasAMostrar.forEach(fruta => {
            const tarjeta = document.createElement("div");
            tarjeta.classList.add("tarjeta-fruta");
            tarjeta.innerHTML = `
                <img src="${fruta.imagen}" alt="${fruta.nombre}">
                <h3>${fruta.nombre}</h3>
                <p class="precio">$${fruta.precio}</p>
                <button class="btn-agregar" data-id="${fruta.id}">Agregar al carrito</button>
            `;
            contenedor.appendChild(tarjeta);
        });
        
        // Asignación de listeners a los nuevos botones creados para capturar el click de agregado
        contenedor.querySelectorAll(".btn-agregar").forEach(boton => {
            boton.addEventListener("click", agregarAlCarrito);
        });
    }
}

/**
 * Maneja la lógica de renderizado del panel del carrito evaluando si contiene elementos o está vacío.
 */
function mostrarCarrito() {
    const contenedorCarrito = document.getElementById("items-carrito");
    const contadorCarrito = document.getElementById("contador-carrito");
    const precioTotal = document.getElementById("precio-total");

    if (!contenedorCarrito) return;

    // REQUISITO EJ 9: Estado vacío con texto E IMAGEN/GIF
    if (carrito.length === 0) {
        contenedorCarrito.innerHTML = `
            <div class="carrito-vacio-contenedor" style="text-align: center; padding: 20px;">
                <span style="font-size: 50px; display: block; margin-bottom: 10px;">🛒</span>
                <p>No hay productos en el carrito.</p>
            </div>
        `;
        if (contadorCarrito) contadorCarrito.textContent = "0 productos";
        if (precioTotal) precioTotal.textContent = "$0";
        contadorProductosGlobal = 0;
        return;
    }

    contenedorCarrito.innerHTML = ""; 
    let totalPrecio = 0;
    contadorProductosGlobal = 0; // Se resetea para recalcular

    // REQUISITO EJ 5 y 7: Generar estructura exacta y controles + / -
    carrito.forEach(producto => {
        const item = document.createElement("div");
        item.classList.add("item-carrito");
        
        // Estructura Ej 5: nombreProducto - precioProducto
        // Estructura Ej 7: Botones + cantidad -
        item.innerHTML = `
            <p class="txt-producto">${producto.nombre} - $${producto.precio}</p>
            <div class="controles-cantidad">
                <button class="btn-sumar" data-id="${producto.id}">+</button>
                <span class="cantidad-item">${producto.cantidad}</span>
                <button class="btn-restar" data-id="${producto.id}">-</button>
            </div>
            <button class="btn-eliminar" data-id="${producto.id}">Eliminar</button>
        `;
        contenedorCarrito.appendChild(item);
        
        totalPrecio += producto.precio * producto.cantidad;
        contadorProductosGlobal += producto.cantidad;
    });

    // REQUISITO EJ 7: Actualizar elementos cuantitativos
    if (contadorCarrito) contadorCarrito.textContent = `${contadorProductosGlobal} productos`;
    if (precioTotal) precioTotal.textContent = `$${totalPrecio}`;

    // Vinculación de todos los listeners del carrito
    contenedorCarrito.querySelectorAll(".btn-eliminar").forEach(boton => {
        boton.addEventListener("click", eliminarProducto); // Nombre corregido Ej 5
    });
    contenedorCarrito.querySelectorAll(".btn-sumar").forEach(boton => {
        boton.addEventListener("click", sumarCantidad);
    });
    contenedorCarrito.querySelectorAll(".btn-restar").forEach(boton => {
        boton.addEventListener("click", restarCantidad);
    });
}

// ==========================================================================
// 3. LÓGICA DE NEGOCIO Y MANIPULACIÓN DEL ESTADO (CARRITO Y FILTROS)
// ==========================================================================

/**
 * Ordena la lista de productos según diferentes criterios alfabéticos o de precio.
 * @param {string} criterio - Identificador del método de ordenamiento ('az', 'za', 'precio-menor', 'precio-mayor')
 */
function ordenarProductos(criterio) {
    switch (criterio) {
        case 'az': 
            frutasFiltradasYOrdenadas.sort((a, b) => a.nombre.localeCompare(b.nombre)); 
            break;
        case 'za': 
            frutasFiltradasYOrdenadas.sort((a, b) => b.nombre.localeCompare(a.nombre)); 
            break;
        case 'precio-menor': 
            frutasFiltradasYOrdenadas.sort((a, b) => a.precio - b.precio); 
            break;
        case 'precio-mayor': 
            frutasFiltradasYOrdenadas.sort((a, b) => b.precio - a.precio); 
            break;
    }
    imprimirProductos(frutasFiltradasYOrdenadas); // Vuelve a dibujar el catálogo ordenado
}

/**
 * Agrega un elemento seleccionado al carrito de compras o incrementa su cantidad si ya existe.
 * @param {Event} evento - Evento originado por el click del botón "Agregar a carrito"
 */
function agregarAlCarrito(evento) {
    const idProducto = parseInt(evento.target.getAttribute("data-id"));
    const productoExistente = carrito.find(item => item.id === idProducto);

    if (productoExistente) {
        productoExistente.cantidad += 1;
    } else {
        const productoOriginal = productosFrutas.find(fruta => fruta.id === idProducto);
        if (productoOriginal) {
            carrito.push({ ...productoOriginal, cantidad: 1 });
        }
    }
    
    // REQUISITO EJ 5: Mostrar el carrito por console.log()
    console.log("Carrito actual:", carrito);
    
    guardarYActualizar();
}

/**
 * Remueve por completo un grupo de productos específicos del carrito sin importar su cantidad.
 * @param {Event} evento - Evento originado por el click del botón rojo "Eliminar"
 */
function eliminarDelCarrito(evento) {
    const idProducto = parseInt(evento.target.getAttribute("data-id"));
    // Filtra el array excluyendo al elemento cuyo ID coincide con el seleccionado
    carrito = carrito.filter(item => item.id !== idProducto);
    guardarYActualizar();
}

function eliminarProducto(evento) {
    const idProducto = parseInt(evento.target.getAttribute("data-id"));
    carrito = carrito.filter(item => item.id !== idProducto);
    guardarYActualizar();
}

/**
 * Vacía la totalidad del array del carrito de compras.
 */
function vaciarCarrito() {
    carrito = []; // Restablece el array a cero elementos
    guardarYActualizar();
    console.log("Se ha vaciado todo el carrito.");
}

/**
 * Filtra los productos visibles en base al texto introducido en el input de búsqueda.
 * @param {Event} evento - Evento de tipo input de la barra de búsqueda
 */
function filtrarProductos(evento) {
    const textoBusqueda = evento.target.value.toLowerCase(); // Normaliza el texto a minúsculas
    
    // Evalúa si el nombre de la fruta contiene la cadena de texto buscada
    frutasFiltradasYOrdenadas = productosFrutas.filter(fruta => {
        return fruta.nombre.toLowerCase().includes(textoBusqueda);
    });
    imprimirProductos(frutasFiltradasYOrdenadas); // Vuelve a dibujar los productos filtrados
}

// REQUISITO EJ 7: Incrementar cantidad desde el botón "+"
function sumarCantidad(evento) {
    const idProducto = parseInt(evento.target.getAttribute("data-id"));
    const producto = carrito.find(item => item.id === idProducto);
    if (producto) {
        producto.cantidad += 1;
        guardarYActualizar();
    }
}

function restarCantidad(evento) {
    const idProducto = parseInt(evento.target.getAttribute("data-id"));
    const producto = carrito.find(item => item.id === idProducto);
    if (producto) {
        producto.cantidad -= 1;
        if (producto.cantidad <= 0) {
            carrito = carrito.filter(item => item.id !== idProducto);
        }
        guardarYActualizar();
    }
}



// ==========================================================================
// 4. PERSISTENCIA DE DATOS (LOCALSTORAGE)
// ==========================================================================

/**
 * Almacena el estado actual del carrito en el almacenamiento del navegador en formato JSON 
 * y dispara la actualización visual de la interfaz.
 */
function guardarYActualizar() {
    localStorage.setItem("carritoFrutas", JSON.stringify(carrito));
    mostrarCarrito();
}

/**
 * Recupera el carrito guardado previamente en LocalStorage para mantener los datos al recargar la pestaña.
 */
function cargarCarritoDesdeLocalStorage() {
    const datosGuardados = localStorage.getItem("carritoFrutas");
    if (datosGuardados) {
        carrito = JSON.parse(datosGuardados); // Transforma la cadena JSON de vuelta a un array de objetos
    } else {
        carrito = []; // Inicialización en limpio por defecto
    }
}

// ==========================================================================
// 5. INICIALIZACIÓN DE LA APLICACIÓN
// ==========================================================================

/**
 * Función encargada de preparar el estado inicial y enlazar los manejadores de eventos estáticos.
 */
function init() {
    cargarCarritoDesdeLocalStorage(); // Recupera datos persistidos
    frutasFiltradasYOrdenadas = [...productosFrutas]; // Inicializa la lista de renderizado
    
    // Ejecución de renderizado inicial de componentes
    imprimirProductos(frutasFiltradasYOrdenadas);
    mostrarCarrito();
    imprimirDatosAlumno();

    // Vinculación del evento input para la barra de búsqueda en tiempo real
    const barraBusqueda = document.querySelector(".barra-busqueda");
    if (barraBusqueda) {
        barraBusqueda.addEventListener("input", filtrarProductos);
    }

    // Vinculación de listeners para los 4 botones de ordenamiento de la barra superior
    document.getElementById("btn-orden-az").addEventListener("click", () => ordenarProductos('az'));
    document.getElementById("btn-orden-za").addEventListener("click", () => ordenarProductos('za'));
    document.getElementById("btn-orden-precio-menor").addEventListener("click", () => ordenarProductos('precio-menor'));
    document.getElementById("btn-orden-precio-mayor").addEventListener("click", () => ordenarProductos('precio-mayor'));

    // Vinculación del evento de vaciado completo del panel del carrito
    const botonVaciar = document.getElementById("btn-vaciar-carrito");
    if (botonVaciar) {
        botonVaciar.addEventListener("click", vaciarCarrito);
    }
}

// Lanza el proceso de inicialización una vez que la ventana del navegador ha cargado por completo
window.onload = init;
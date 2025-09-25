// --- 1. Definición de Productos ---
const productos = [
    { id: 1, nombre: "Smartphone Pro X", precio: 899.99, categoria: "Móviles" },
    { id: 2, nombre: "Auriculares Bluetooth", precio: 49.50, categoria: "Accesorios" },
    { id: 3, nombre: "Portátil Ultraligero", precio: 1250.00, categoria: "Computadoras" },
    { id: 4, nombre: "Smartwatch Deportivo", precio: 199.99, categoria: "Wearables" },
    { id: 5, nombre: "Power Bank 20000mAh", precio: 35.00, categoria: "Accesorios" }
];

// --- 2. Variables de Estado ---
let carrito = [];
const contenedorProductos = document.getElementById('productos');
const listaCarrito = document.getElementById('lista-carrito');
const totalElemento = document.getElementById('total-carrito');

// --- 3. Función para Mostrar Productos en el HTML ---
function mostrarProductos() {
    productos.forEach(producto => {
        const divProducto = document.createElement('div');
        divProducto.classList.add('producto-card'); // Clase para CSS

        divProducto.innerHTML = `
            <h3>${producto.nombre}</h3>
            <p>Categoría: ${producto.categoria}</p>
            <p><strong>Precio: $${producto.precio.toFixed(2)}</strong></p>
            <button onclick="agregarAlCarrito(${producto.id})">Añadir al Carrito</button>
        `;

        contenedorProductos.appendChild(divProducto);
    });
}

// --- 4. Función para Agregar Producto al Carrito ---
function agregarAlCarrito(productoId) {
    const productoAñadir = productos.find(p => p.id === productoId);

    if (productoAñadir) {
        const itemExistente = carrito.find(item => item.id === productoId);

        if (itemExistente) {
            itemExistente.cantidad++;
        } else {
            carrito.push({ ...productoAñadir, cantidad: 1 });
        }
        
        actualizarCarrito();
        console.log(`Producto ${productoAñadir.nombre} añadido. Carrito actual:`, carrito);
    }
}

// --- 5. Función para Actualizar la Vista del Carrito y el Total ---
function actualizarCarrito() {
    listaCarrito.innerHTML = '';
    let total = 0;

    carrito.forEach(item => {
        const li = document.createElement('li');
        const subtotal = item.precio * item.cantidad;
        
        li.textContent = `${item.nombre} x${item.cantidad} - $${subtotal.toFixed(2)}`;
        listaCarrito.appendChild(li);

        total += subtotal;
    });

    totalElemento.textContent = total.toFixed(2);
}

// --- 6. Función para Vaciar el Carrito ---
function vaciarCarrito() {
    carrito = [];
    actualizarCarrito();
    console.log("El carrito ha sido vaciado.");
}

// --- 7. Inicialización de la Tienda ---
document.addEventListener('DOMContentLoaded', mostrarProductos);
import { conexionAPI } from "./conexionAPI.js";

const formulario = document.querySelector("[data-formulario]");
const listaProductos = document.querySelector("[data-lista]");

function crearCard(nombre, precio, imagen, id) {
    const card = document.createElement("li");
    card.classList.add("producto__card");
    card.innerHTML = `
        <img class="producto__imagen" src="${imagen}" alt="${nombre}">
        <p class="producto__nombre">${nombre}</p>
        <div class="producto__footer">
            <p class="producto__precio">$ ${precio}</p>
            <button class="btn__eliminar" data-id="${id}">
                <img src="./Imagenes/eliminar.png" alt="Eliminar" class="producto__eliminar">
            </button>
        </div>
    `;
    return card;
}
async function render() {
    try {
        const listaApi = await conexionAPI.listaProductos();
        listaApi.forEach(elemento => listaProductos.appendChild(
            crearCard(elemento.nombre, elemento.precio, elemento.imagen, elemento.id)
        ));
    } catch (error) {
        console.error("Error al cargar productos:", error);
    }
}

render();

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const inputNombre = document.querySelector("[data-nombre]");
    const inputPrecio = document.querySelector("[data-precio]");
    const inputImagen = document.querySelector("[data-imagen]");

    const nombre = inputNombre.value;
    const precio = inputPrecio.value;
    const imagen = inputImagen.value;
  
    console.log("Valores capturados ->", { nombre, precio, imagen });

    if (!nombre || !precio || !imagen) {
        alert("Por favor, completa todos los campos.");
        return;
    }

    try {
        
        const nuevoProducto = await conexionAPI.enviarProducto(nombre, precio, imagen);
        
        // 2. En lugar de recargar, creamos la card con los datos que nos devolvió la API
        // (La API nos devuelve el objeto con el ID ya creado)
        const nuevaCard = crearCard(nuevoProducto.nombre, nuevoProducto.precio, nuevoProducto.imagen, nuevoProducto.id);
        listaProductos.appendChild(nuevaCard);

        // 3. Limpiamos el formulario sin refrescar
        formulario.reset();
        
        console.log("Producto agregado sin recargar la página");

    } catch (error) {
        alert("No se pudo enviar el producto.");
        console.error(error);
    }
});
listaProductos.addEventListener("click", async (evento) => {
    // Buscamos si el clic fue en el botón de eliminar
    const botonEliminar = evento.target.closest(".btn__eliminar");
    
    if (botonEliminar) {
        const id = botonEliminar.dataset.id; // Obtenemos el ID que guardamos en la card
        
        try {
            // 1. Le decimos a la API que lo borre de db.json
            await conexionAPI.eliminarProducto(id);
            
            // 2. Lo quitamos de la pantalla
            const tarjeta = botonEliminar.closest(".producto__card");
            tarjeta.remove();
            
            alert("Producto eliminado con éxito");
        } catch (error) {
            console.error("Error al eliminar:", error);
            alert("No se pudo eliminar el producto del servidor");
        }
    }
});
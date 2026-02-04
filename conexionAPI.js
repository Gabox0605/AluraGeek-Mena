const urlBase = "http://localhost:3001/productos";

async function listaProductos() {
    const conexion = await fetch(urlBase);
    const conexionConvertida = await conexion.json();
    return conexionConvertida;
}

async function enviarProducto(nombre, precio, imagen) {
    const conexion = await fetch(urlBase, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            nombre: nombre,
            precio: precio,
            imagen: imagen,
        })
    
    });

    if (!conexion.ok) {
        throw new Error("No fue posible enviar el producto");
    }
    const conexionConvertida = await conexion.json();
    return conexionConvertida;
}
async function eliminarProducto(id) {
    const conexion = await fetch(`http://localhost:3001/productos/${id}`, {
        method: "DELETE"
    });
    
    if (!conexion.ok) {
        throw new Error("No se pudo eliminar el producto");
    }

    return await conexion.json();
}

export const conexionAPI = {
    listaProductos,
    enviarProducto,
    eliminarProducto,
};

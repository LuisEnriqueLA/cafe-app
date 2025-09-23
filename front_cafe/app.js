URL = "http://localhost:5000/api/productos";

async function pedirDatos (URL){
    try {
        const respuesta = await fetch(URL);
        const data = await respuesta.json();

        const lista = document.getElementById("lista");
        lista.innerHTML = data.map(producto => `<p>${producto.nombre} -- $${producto.precio}</p>`).join("");
    } catch (error) {
        console.log("error encontrado: ", error);
    }
}

pedirDatos(URL);

async function mandarDatos(nombre, precio, categoria) {
    try {
     const enviar = await fetch(URL, {
        method: "POST",
        body: JSON.stringify({
            nombre: nombre,
            precio: precio,
            categoria: categoria,
        }),
        headers: {
            "Content-Type": "application/json",
        },
    });
    
    const data = await enviar.json();
    console.log("Datos enviados: ", data);
    pedirDatos(URL)
    } catch (error) {
        console.log('erro: ', error)
    }
}

const formulario = document.getElementById("forms");

formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const precio = document.getElementById("precio").value;
    const categoria = document.getElementById("categoria").value;

    mandarDatos(nombre, precio, categoria);
});
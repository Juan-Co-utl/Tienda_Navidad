document.getElementById("btnCargar").addEventListener("click",cargarProductos)

function cargarProductos() {
fetch("datos.json")
.then(res => res.json())
.then(data => mostrarProductos(data))
.catch(err => console.error("Error leyendo JSON:", err));
}

function mostrarProductos(lista) {
const cont = document.getElementById("contenedor"); cont.innerHTML = "";

lista.forEach(producto => { cont.innerHTML += `
<div class="card">
<img src="${producto.imagen}">
<h2>${producto.nombre}</h2>
<p><strong>Descripción:</strong> ${producto.descripción}</p>
<p><strong>Precio:</strong> $${producto.precio}</p>
</div>

<button class="btn-compra">Comprar</button>
<button class="btn-ver">Ver más</button>
`;
});
}
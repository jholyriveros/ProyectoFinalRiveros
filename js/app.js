let carrito = [];

// Mostrar catálogo con Bootstrap
function mostrarCatalogo(productos) {
  const catalogo = document.getElementById("catalogo");
  catalogo.innerHTML = "<h2 class='mb-4'><i class='bi bi-bag-heart-fill text-success'></i> Catálogo</h2>";

  const row = document.createElement("div");
  row.classList.add("row", "g-3");

  productos.forEach(prod => {
    const col = document.createElement("div");
    col.classList.add("col-md-4", "d-flex");

    col.innerHTML = `
      <div class="card h-100 shadow-sm border-0">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${prod.nombre}</h5>
          <p class="card-text text-muted">Categoría: ${prod.categoria}</p>
          <p class="card-text fw-bold">Precio: $${prod.precio}</p>
          <button class="btn btn-success mt-auto w-100" 
            onclick="agregarAlCarrito(${prod.id}, '${prod.nombre}', ${prod.precio})">
            🛒 Agregar
          </button>
        </div>
      </div>
    `;
    row.appendChild(col);
  });

  catalogo.appendChild(row);
}

function agregarAlCarrito(id, nombre, precio) {
  carrito.push({id, nombre, precio});
  actualizarCarrito();
  Swal.fire("Agregado!", `${nombre} fue añadido al carrito.`, "success");
}

function eliminarDelCarrito(index) {
  carrito.splice(index, 1);
  actualizarCarrito();
}

function actualizarCarrito() {
  const lista = document.getElementById("lista-carrito");
  lista.innerHTML = "";

  carrito.forEach((item, i) => {
    let li = document.createElement("li");
    li.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center");
    li.innerHTML = `
      ${item.nombre} - $${item.precio}
      <button class="btn btn-sm btn-outline-danger" onclick="eliminarDelCarrito(${i})">
        ❌
      </button>
    `;
    lista.appendChild(li);
  });

  let total = carrito.reduce((acc, item) => acc + item.precio, 0);
  document.getElementById("total").textContent = `Total: $${total}`;
}

document.getElementById("checkout").addEventListener("click", () => {
  if (carrito.length === 0) {
    Swal.fire("Oops!", "El carrito está vacío.", "error");
    return;
  }

  Swal.fire({
    title: "Finalizar compra",
    html: `
      <input type="text" id="nombre" class="swal2-input" placeholder="Tu nombre">
      <input type="text" id="mascota" class="swal2-input" placeholder="Nombre de tu mascota">
      <input type="email" id="email" class="swal2-input" placeholder="Tu correo">
    `,
    confirmButtonText: "Confirmar",
    preConfirm: () => {
      const nombre = Swal.getPopup().querySelector('#nombre').value;
      const mascota = Swal.getPopup().querySelector('#mascota').value;
      const email = Swal.getPopup().querySelector('#email').value;
      if (!nombre || !mascota || !email) {
        Swal.showValidationMessage("Por favor completa todos los campos");
      }
      return { nombre, mascota, email };
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire("Compra realizada!", `Gracias ${result.value.nombre}, prepararemos el pedido para ${result.value.mascota}.`, "success");
      carrito = [];
      actualizarCarrito();
    }
  });
});

// inicializar
mostrarCatalogo(productos);
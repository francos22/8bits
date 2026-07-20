console.log("JavaScript cargado correctamente");

const formulario = document.getElementById("formularioContacto");

const mensajeFormulario = document.getElementById("mensajeFormulario");


formulario.addEventListener("submit", function(event) {

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();


    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (nombre === "" || email === "" || mensaje === "") {

        event.preventDefault();

        mensajeFormulario.textContent = "⚠️ Por favor complete todos los campos.";

    } 
    else if (!formatoEmail.test(email)) {

        event.preventDefault();

        mensajeFormulario.textContent = "⚠️ Ingrese un correo válido.";

    } 
    else {

        mensajeFormulario.textContent = "✅ Formulario enviado correctamente.";

    }

});
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const listaProductos = document.getElementById("listaProductos");

const contadorCarrito = document.getElementById("contadorCarrito");

const totalCarrito = document.getElementById("totalCarrito");

const listaCarrito = document.getElementById("listaCarrito");

function actualizarContador(){

    contadorCarrito.textContent = `🛒 Carrito: ${carrito.length}`;

}

function guardarCarrito(){

    localStorage.setItem("carrito", JSON.stringify(carrito));

    actualizarContador();

    mostrarCarrito();
    
    calcularTotal();

}

function calcularTotal(){

    let total = 0;

    carrito.forEach(producto => {

        total += producto.salePrice * producto.cantidad;

    });


    totalCarrito.textContent = `Total: $${total.toFixed(2)}`;

}

function mostrarCarrito(){

    listaCarrito.innerHTML = "";

    carrito.forEach(producto => {

        const item = document.createElement("div");

        item.classList.add("card");

        item.innerHTML = `

            <img src="${producto.thumb}" alt="${producto.title}">

            <h3>${producto.title}</h3>

            <p>Precio: $${producto.salePrice}</p>

            <p>Cantidad: ${producto.cantidad}</p>

            <button class="sumar">
                 ➕
            </button>

            <button class="restar">
                 ➖
            </button>

            <button class="eliminar">
                 ❌ Eliminar
            </button>
        `;

    const sumar = item.querySelector(".sumar");
const restar = item.querySelector(".restar");
const eliminar = item.querySelector(".eliminar");


sumar.addEventListener("click", function(){

    producto.cantidad++;

    guardarCarrito();

});


restar.addEventListener("click", function(){

    if(producto.cantidad > 1){

        producto.cantidad--;

    }

    guardarCarrito();

});


eliminar.addEventListener("click", function(){

    carrito = carrito.filter(item => item.title !== producto.title);

    guardarCarrito();

});

        

        listaCarrito.appendChild(item);

    });

}

fetch("https://www.cheapshark.com/api/1.0/deals?pageSize=8")

.then(respuesta => respuesta.json())

.then(productos => {

    productos.forEach(producto => {

        const tarjeta = document.createElement("div");

        tarjeta.classList.add("card");


        tarjeta.innerHTML = `

            <img src="${producto.thumb}" alt="${producto.title}">

            <h3>${producto.title}</h3>

            <p>$${producto.salePrice}</p>

            <button class="btn-carrito">
                Agregar al carrito
            </button>

        `;


        const boton = tarjeta.querySelector(".btn-carrito");


        boton.addEventListener("click", function(){

          const productoExistente = carrito.find(item => item.title === producto.title);


          if(productoExistente){

           productoExistente.cantidad++;

          } else {

            carrito.push({
              ...producto,
              cantidad: 1
            });

        }


        localStorage.setItem("carrito", JSON.stringify(carrito));

        actualizarContador();

        mostrarCarrito();

        });


        listaProductos.appendChild(tarjeta);


    });

})

.catch(error => console.log("Error:", error));

actualizarContador();
mostrarCarrito();
calcularTotal();
// import { arrayAutos } from "./productos.js";
import { agregarAlCarrito } from "./funcionesCarrito.js";
import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById("contenedor-tarjetas")

    const carrito = obtenerCarrito()
    actualizarContador(carrito)

    fetch("./data/productos.json")
    .then((res) => {
        if (!res.ok) {
            throw new Error(`Error HTTP Status: ${res.status}`);
        }
        return res.json()
    })


    .then((data) => {

        data.forEach((producto) => {
        const tarjetas = document.createElement("article")
        tarjetas.classList.add("tarjeta-producto")
        const img = document.createElement("img")
        img.src = producto.img
        img.alt = producto.nombre

        const titulo = document.createElement("h3")
        titulo.textContent = producto.nombre

        const precio = document.createElement("p")
        precio.textContent = `$${producto.precio}`

        const boton = document.createElement("button");
        boton.classList.add("btn");
        boton.textContent = "Agregar al carrito";
        boton.addEventListener("click" , () => {
            agregarAlCarrito(producto)
        })

        tarjetas.appendChild(img)
        tarjetas.appendChild(titulo)
        tarjetas.appendChild(precio)
        tarjetas.appendChild(boton)

        contenedor.appendChild(tarjetas)


    })     

    })

    .catch((err) => {console.log(err)}) ;
 
})
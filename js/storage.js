const KEY = "carrito"

export const guardarCarrito = (carrito) => {
    localStorage.setItem(KEY , JSON.stringify(carrito));
    // console.log("KEY", carrito);
}

export const obtenerCarrito = () => {
    return JSON.parse(localStorage.getItem(KEY)) || []
}

export const vaciarCarritoStorage = () => {
    localStorage.removeItem(KEY)
}


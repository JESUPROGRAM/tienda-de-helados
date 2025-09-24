import {
crearUsuario,
crearProducto,
resumenUsuarioYProductos,
simularCompra,
} from "./Parcial";

const usuario1 = crearUsuario("Ana", 28, "ana@example.com", "cliente");
const producto1 = crearProducto("Laptop", 1200, "Electrónica", 5, 10);
const producto2 = crearProducto("Mouse", 25, "Accesorios", 0);

console.log(resumenUsuarioYProductos(usuario1, [producto1, producto2]));

simularCompra(usuario1, [producto1, producto2])
.then((recibo) => console.log("Recibo:", recibo))
.catch(console.error);
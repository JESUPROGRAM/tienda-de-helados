"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Parcial_1 = require("./Parcial");
var usuario1 = (0, Parcial_1.crearUsuario)("Ana", 28, "ana@example.com", "cliente");
var producto1 = (0, Parcial_1.crearProducto)("Laptop", 1200, "Electrónica", 5, 10);
var producto2 = (0, Parcial_1.crearProducto)("Mouse", 25, "Accesorios", 0);
console.log((0, Parcial_1.resumenUsuarioYProductos)(usuario1, [producto1, producto2]));
(0, Parcial_1.simularCompra)(usuario1, [producto1, producto2])
    .then(function (recibo) { return console.log("Recibo:", recibo); })
    .catch(console.error);

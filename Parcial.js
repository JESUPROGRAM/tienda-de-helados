"use strict";
// =========== 1) TIPOS E INTERFACES ===========
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcularValorInventario = exports.ordenarProductosPorPrecio = exports.filtrarProductosPorCategoria = exports.simularCompra = exports.resumenUsuarioYProductos = exports.crearProducto = exports.crearUsuario = exports.Producto = void 0;
// =========== 2) CLASE PRODUCTO ===========
var Producto = /** @class */ (function () {
    function Producto(_a) {
        var nombre = _a.nombre, precio = _a.precio, descuento = _a.descuento, stock = _a.stock, categoria = _a.categoria;
        var _this = this;
        // precio con descuento redondeado a 2 decimales
        this.calcularPrecioFinal = function () {
            return parseFloat((_this.precio * (1 - _this.descuento / 100)).toFixed(2));
        };
        this.nombre = nombre;
        this.precio = precio;
        this.descuento = descuento;
        this.stock = stock;
        this.categoria = categoria;
    }
    // descuenta stock (sin negativos) y retorna stock restante
    Producto.prototype.actualizarStock = function (cantidad) {
        this.stock = Math.max(0, this.stock - cantidad);
        return this.stock;
    };
    return Producto;
}());
exports.Producto = Producto;
// =========== 3) FUNCIONES PRINCIPALES ===========
var crearUsuario = function (nombre, edad, email, rol, activo) {
    if (edad <= 0)
        throw new Error("La edad debe ser mayor a 0");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        throw new Error("Email inválido");
    return {
        nombre: nombre,
        edad: edad,
        email: email,
        rol: rol,
        activo: activo !== undefined ? activo : Math.random() < 0.8,
    };
};
exports.crearUsuario = crearUsuario;
var crearProducto = function (nombre, precio, categoria, stock, descuento) {
    if (precio < 0)
        throw new Error("El precio no puede ser negativo");
    if (stock < 0)
        throw new Error("El stock no puede ser negativo");
    var descuentoFinal = descuento !== undefined ? descuento : Math.floor(Math.random() * 21);
    return new Producto({ nombre: nombre, precio: precio, categoria: categoria, stock: stock, descuento: descuentoFinal });
};
exports.crearProducto = crearProducto;
var resumenUsuarioYProductos = function (usuario, productos) {
    var nombre = usuario.nombre, email = usuario.email, rol = usuario.rol;
    var listaProductos = productos
        .map(function (p) { return "- ".concat(p.nombre, ": $").concat(p.calcularPrecioFinal(), " (stock: ").concat(p.stock, ")"); })
        .join("\n");
    return " Usuario: ".concat(nombre, " (").concat(rol, ")\n Email: ").concat(email, "\n Productos:\n").concat(listaProductos);
};
exports.resumenUsuarioYProductos = resumenUsuarioYProductos;
// =========== 4) PROMESA: SIMULAR COMPRA ===========
var simularCompra = function (usuario, productos) { return __awaiter(void 0, void 0, void 0, function () {
    var esperar, items, agotados, _loop_1, _i, productos_1, _a, nombre, stock, total;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                esperar = function (ms) { return new Promise(function (res) { return setTimeout(res, ms); }); };
                return [4 /*yield*/, esperar(2000)];
            case 1:
                _b.sent();
                if (!usuario.activo) {
                    throw new Error("\u274C Usuario ".concat(usuario.nombre, " no est\u00E1 activo, compra rechazada."));
                }
                items = [];
                agotados = [];
                _loop_1 = function (nombre, stock) {
                    if (stock > 0) {
                        var precioUnitario = productos
                            .find(function (p) { return p.nombre === nombre; })
                            .calcularPrecioFinal();
                        productos.find(function (p) { return p.nombre === nombre; }).actualizarStock(1);
                        items.push({ producto: nombre, precioUnitario: precioUnitario });
                    }
                    else {
                        agotados.push(nombre);
                    }
                };
                for (_i = 0, productos_1 = productos; _i < productos_1.length; _i++) {
                    _a = productos_1[_i], nombre = _a.nombre, stock = _a.stock;
                    _loop_1(nombre, stock);
                }
                total = parseFloat(items.reduce(function (acc, item) { return acc + item.precioUnitario; }, 0).toFixed(2));
                return [2 /*return*/, {
                        usuario: { nombre: usuario.nombre, email: usuario.email, rol: usuario.rol },
                        items: items,
                        total: total,
                        agotados: agotados,
                    }];
        }
    });
}); };
exports.simularCompra = simularCompra;
// =========== 5) EXTENSIONES ===========
var filtrarProductosPorCategoria = function (productos, categoria) {
    return productos.filter(function (p) { return p.categoria === categoria; });
};
exports.filtrarProductosPorCategoria = filtrarProductosPorCategoria;
var ordenarProductosPorPrecio = function (productos, asc) {
    if (asc === void 0) { asc = true; }
    return __spreadArray([], productos, true).sort(function (a, b) {
        return asc
            ? a.calcularPrecioFinal() - b.calcularPrecioFinal()
            : b.calcularPrecioFinal() - a.calcularPrecioFinal();
    });
};
exports.ordenarProductosPorPrecio = ordenarProductosPorPrecio;
var calcularValorInventario = function (productos) {
    var total = productos.reduce(function (acc, p) { return acc + p.calcularPrecioFinal() * p.stock; }, 0);
    return parseFloat(total.toFixed(2));
};
exports.calcularValorInventario = calcularValorInventario;

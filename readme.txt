 PARCIAL 40% - EXPLICACIÓN DEL CÓDIGO 

Este proyecto implementa un sistema básico de usuarios y productos, simulando compras y gestión de inventario usando TypeScript.

1) TIPOS E INTERFACES

- Se definen tipos e interfaces para representar usuarios, productos, recibos y roles.
- Ejemplo: Un usuario tiene nombre, edad, email, rol y si está activo.

2) CLASE PRODUCTO 

- La clase Producto implementa la interfaz ProductoInterface.
- Métodos:
  - calcularPrecioFinal(): calcula el precio con descuento.
  - actualizarStock(cantidad): descuenta stock sin permitir valores negativos.

3) FUNCIONES PRINCIPALES

- crearUsuario(...): crea un usuario validando edad y formato de email.
- crearProducto(...): crea un producto validando precio y stock.
- resumenUsuarioYProductos(usuario, productos): devuelve un resumen en texto.

4) PROMESA: SIMULAR COMPRA

- simularCompra(usuario, productos): simula una compra con espera de 2 segundos.
- Verifica si el usuario está activo.
- Descuenta stock y genera un recibo con los productos comprados y agotados.

5) EXTENSIONES

- filtrarProductosPorCategoria(productos, categoria): filtra productos por categoría.
- ordenarProductosPorPrecio(productos, asc): ordena productos por precio.
- calcularValorInventario(productos): suma el valor total del inventario.



POLITECNICO DE LA COSTA ATLANTICA
JESUS MIGUEL SUAREZ ORTIZ 
ING DE SOFTWARE

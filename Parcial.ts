// =========== 1) TIPOS E INTERFACES ===========

export type Rol = "cliente" | "administrador";

export interface Usuario {
  nombre: string;
  edad: number;
  email: string;
  activo: boolean;
  rol: Rol;
}

export interface ProductoInterface {
  nombre: string;
  precio: number;
  descuento: number; // porcentaje [0..100]
  stock: number;
  categoria: string;
}

export interface ItemRecibo {
  producto: string;
  precioUnitario: number;
}

export interface Recibo {
  usuario: Pick<Usuario, "nombre" | "email" | "rol">;
  items: ItemRecibo[];
  total: number;
  agotados: string[];
}


// =========== 2) CLASE PRODUCTO ===========

export class Producto implements ProductoInterface {
  nombre: string;
  precio: number;
  descuento: number;
  stock: number;
  categoria: string;

  constructor({ nombre, precio, descuento, stock, categoria }: ProductoInterface) {
    this.nombre = nombre;
    this.precio = precio;
    this.descuento = descuento;
    this.stock = stock;
    this.categoria = categoria;
  }

  // precio con descuento redondeado a 2 decimales
  calcularPrecioFinal = (): number =>
    parseFloat((this.precio * (1 - this.descuento / 100)).toFixed(2));

  // descuenta stock (sin negativos) y retorna stock restante
  actualizarStock(cantidad: number): number {
    this.stock = Math.max(0, this.stock - cantidad);
    return this.stock;
  }
}


// =========== 3) FUNCIONES PRINCIPALES ===========

export const crearUsuario = (
  nombre: string,
  edad: number,
  email: string,
  rol: Rol,
  activo?: boolean
): Usuario => {
  if (edad <= 0) throw new Error("La edad debe ser mayor a 0");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Email inválido");

  return {
    nombre,
    edad,
    email,
    rol,
    activo: activo !== undefined ? activo : Math.random() < 0.8,
  };
};

export const crearProducto = (
  nombre: string,
  precio: number,
  categoria: string,
  stock: number,
  descuento?: number
): Producto => {
  if (precio < 0) throw new Error("El precio no puede ser negativo");
  if (stock < 0) throw new Error("El stock no puede ser negativo");

  const descuentoFinal =
    descuento !== undefined ? descuento : Math.floor(Math.random() * 21);

  return new Producto({ nombre, precio, categoria, stock, descuento: descuentoFinal });
};

export const resumenUsuarioYProductos = (
  usuario: Usuario,
  productos: Producto[]
): string => {
  const { nombre, email, rol } = usuario;

  const listaProductos = productos
    .map(
      (p) => `- ${p.nombre}: $${p.calcularPrecioFinal()} (stock: ${p.stock})`
    )
    .join("\n");

  return ` Usuario: ${nombre} (${rol})\n Email: ${email}\n Productos:\n${listaProductos}`;
};


// =========== 4) PROMESA: SIMULAR COMPRA ===========

export const simularCompra = async (
  usuario: Usuario,
  productos: Producto[]
): Promise<Recibo> => {
  const esperar = (ms: number) => new Promise((res) => setTimeout(res, ms));
  await esperar(2000);

  if (!usuario.activo) {
    throw new Error(`❌ Usuario ${usuario.nombre} no está activo, compra rechazada.`);
  }

  const items: ItemRecibo[] = [];
  const agotados: string[] = [];

  for (const { nombre, stock } of productos) {
    if (stock > 0) {
      const precioUnitario = productos
        .find((p) => p.nombre === nombre)!
        .calcularPrecioFinal();

      productos.find((p) => p.nombre === nombre)!.actualizarStock(1);

      items.push({ producto: nombre, precioUnitario });
    } else {
      agotados.push(nombre);
    }
  }

  const total = parseFloat(
    items.reduce((acc, item) => acc + item.precioUnitario, 0).toFixed(2)
  );

  return {
    usuario: { nombre: usuario.nombre, email: usuario.email, rol: usuario.rol },
    items,
    total,
    agotados,
  };
};


// =========== 5) EXTENSIONES ===========

export const filtrarProductosPorCategoria = (
  productos: Producto[],
  categoria: string
): Producto[] => {
  return productos.filter((p) => p.categoria === categoria);
};

export const ordenarProductosPorPrecio = (
  productos: Producto[],
  asc: boolean = true
): Producto[] => {
  return [...productos].sort((a, b) =>
    asc
      ? a.calcularPrecioFinal() - b.calcularPrecioFinal()
      : b.calcularPrecioFinal() - a.calcularPrecioFinal()
  );
};

export const calcularValorInventario = (productos: Producto[]): number => {
  const total = productos.reduce(
    (acc, p) => acc + p.calcularPrecioFinal() * p.stock,
    0
  );
  return parseFloat(total.toFixed(2));
};



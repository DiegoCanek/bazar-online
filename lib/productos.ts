import productosData from "@/data/productos.json";
import { slugMarca } from "@/lib/formato";
import type { Producto } from "@/lib/tipos";

/**
 * Capa de datos del catálogo.
 *
 * Todas las funciones son async a propósito: hoy leen un JSON local y
 * mañana pueden consultar una API o una base de datos sin cambiar ni las
 * páginas ni los componentes.
 */
const productos = productosData as Producto[];

export async function getProductos(): Promise<Producto[]> {
  return productos;
}

export async function getProductoPorId(
  id: string,
): Promise<Producto | undefined> {
  return productos.find((producto) => producto.id === id);
}

/** Categorías existentes, derivadas de los productos (sin listas manuales). */
export async function getCategorias(): Promise<string[]> {
  return [...new Set(productos.map((producto) => producto.categoria))];
}

export async function getProductosPorCategoria(
  categoria: string,
): Promise<Producto[]> {
  return productos.filter((producto) => producto.categoria === categoria);
}

export async function getProductosDestacados(): Promise<Producto[]> {
  return productos.filter((producto) => producto.destacado);
}

/** Marcas existentes, derivadas de los productos. */
export async function getMarcas(): Promise<string[]> {
  return [...new Set(productos.map((producto) => producto.marca))];
}

/** Marcas que tienen al menos una pieza en la categoría dada. */
export async function getMarcasPorCategoria(
  categoria: string,
): Promise<string[]> {
  return [
    ...new Set(
      productos
        .filter((producto) => producto.categoria === categoria)
        .map((producto) => producto.marca),
    ),
  ];
}

export async function getProductosPorMarca(
  marca: string,
): Promise<Producto[]> {
  return productos.filter((producto) => slugMarca(producto.marca) === marca);
}

export type MarcaConConteo = {
  nombre: string;
  slug: string;
  total: number;
};

/** Todas las marcas con cuántas piezas tiene cada una, ordenadas alfabéticamente. */
export async function getMarcasConConteo(): Promise<MarcaConConteo[]> {
  const conteo = new Map<string, number>();

  for (const producto of productos) {
    conteo.set(producto.marca, (conteo.get(producto.marca) ?? 0) + 1);
  }

  return [...conteo.entries()]
    .map(([nombre, total]) => ({ nombre, slug: slugMarca(nombre), total }))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
}

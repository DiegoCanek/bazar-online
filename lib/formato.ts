import type { Producto } from "@/lib/tipos";

const formatoPrecio = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/** 520 -> "$520" */
export function precio(valor: number): string {
  return formatoPrecio.format(valor);
}

/** Nombres con acentos o mayúsculas especiales para mostrar. */
const ETIQUETAS: Record<string, string> = {
  joyeria: "Joyería",
  cosmeticos: "Cosméticos",
};

/** "carteras" -> "Carteras", "joyeria" -> "Joyería" */
export function etiquetaCategoria(categoria: string): string {
  if (ETIQUETAS[categoria]) return ETIQUETAS[categoria];
  const texto = categoria.replace(/-/g, " ");
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

/** Minúsculas y sin acentos, para buscar sin pelearse con tildes. */
export function normalizarTexto(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/** "L'Oréal" -> "loreal", "Michael Kors" -> "michael-kors" */
export function slugMarca(marca: string): string {
  return normalizarTexto(marca)
    .replace(/['’]/g, "")
    .replace(/\s+/g, "-");
}

/** True si el producto tiene precio rebajado (`precioAnterior` > `precio`). */
export function tieneOferta(
  producto: Pick<Producto, "precio" | "precioAnterior">,
): boolean {
  return (
    typeof producto.precioAnterior === "number" &&
    Number.isFinite(producto.precioAnterior) &&
    producto.precioAnterior > producto.precio
  );
}

/** Porcentaje de descuento redondeado, ej. 20 para $500 antes / $400 ahora. */
export function porcentajeDescuento(
  producto: Pick<Producto, "precio" | "precioAnterior">,
): number {
  if (!tieneOferta(producto)) return 0;
  return Math.round(
    ((producto.precioAnterior! - producto.precio) / producto.precioAnterior!) * 100,
  );
}

/** Tallas estándar del bazar, en orden. */
export const TALLAS_ESTANDAR = ["CH", "M", "G", "XG"] as const;

/** Colores estándar usados en el catálogo (para mantener nombres consistentes). */
export const COLORES_ESTANDAR = [
  "Arena",
  "Azul cielo",
  "Blanco",
  "Café",
  "Crema",
  "Crudo",
  "Gris",
  "Oliva",
  "Perla",
  "Rosa",
  "Terracota",
] as const;

/** Clave de una variante para `stockVariantes`: "Talla|Color". */
export function claveVariante(talla?: string, color?: string): string {
  return `${talla ?? ""}|${color ?? ""}`;
}

/** Existencias de un producto sin variantes: por defecto 1 pieza única. */
export function stockDeProducto(producto: Pick<Producto, "stock">): number {
  return producto.stock ?? 1;
}

/** Existencias de una combinación concreta: por defecto 1 pieza única. */
export function stockDeVariante(
  producto: Pick<Producto, "stockVariantes">,
  talla?: string,
  color?: string,
): number {
  return producto.stockVariantes?.[claveVariante(talla, color)] ?? 1;
}

/** Máximas existencias de la combinación elegida (o del producto si no hay variantes). */
export function stockMaximo(
  producto: Pick<Producto, "stock" | "stockVariantes" | "tallas" | "colores">,
  talla?: string,
  color?: string,
): number {
  return tieneVariantes(producto)
    ? stockDeVariante(producto, talla, color)
    : stockDeProducto(producto);
}

/** Etiqueta legible para las existencias disponibles. */
export function etiquetaStock(cantidad: number): string {
  if (cantidad <= 0) return "Agotado";
  if (cantidad === 1) return "Pieza única";
  if (cantidad <= 3) return `Últimas piezas · Quedan ${cantidad}`;
  return `Quedan ${cantidad} piezas`;
}

/** Un producto está disponible salvo que tenga `disponible: false` o todo su stock en 0. */
export function esProductoDisponible(
  producto: Pick<Producto, "disponible" | "stock" | "stockVariantes">,
): boolean {
  if (producto.disponible === false) return false;
  if (producto.stockVariantes) {
    return Object.values(producto.stockVariantes).some((cantidad) => cantidad > 0);
  }
  return stockDeProducto(producto) > 0;
}

/** True si una combinación concreta talla/color se puede agregar. */
export function esVarianteDisponible(
  producto: Pick<Producto, "disponible" | "stock" | "stockVariantes">,
  talla?: string,
  color?: string,
): boolean {
  if (producto.disponible === false) return false;
  if (producto.stockVariantes) return stockDeVariante(producto, talla, color) > 0;
  return stockDeProducto(producto) > 0;
}

/** True si el producto pide elegir talla y/o color antes de agregar. */
export function tieneVariantes(
  producto: Pick<Producto, "tallas" | "colores">,
): boolean {
  return (producto.tallas?.length ?? 0) > 0 || (producto.colores?.length ?? 0) > 0;
}

/** "Talla M · Arena" a partir de las partes elegidas; "" si no hay variante. */
export function etiquetaVariante(talla?: string, color?: string): string {
  const partes: string[] = [];
  if (talla) partes.push(`Talla ${talla}`);
  if (color) partes.push(color);
  return partes.join(" · ");
}

// Sinónimos frecuentes: si el cliente busca "bolso", también encuentra "bolsa".
const SINONIMOS: string[][] = [
  ["bolsa", "bolsas", "bolso", "bolsos"],
  ["cartera", "carteras", "billetera", "billeteras"],
  ["monedero", "monederos", "portamonedas"],
  ["mochila", "mochilas", "morral", "morrales"],
  ["joyeria", "joya", "joyas", "alhaja", "alhajas"],
  ["collar", "collares", "cadena", "cadenita"],
  ["arete", "aretes", "pendiente", "pendientes", "arracada", "arracadas"],
  ["anillo", "anillos", "sortija"],
  ["pulsera", "pulseras", "brazalete", "brazaletes"],
  ["cosmetico", "cosmeticos", "cosmetica", "crema", "cremas"],
  ["perfume", "fragancia", "locion", "colonia"],
  ["ropa", "prenda", "prendas"],
  ["tenis", "zapatos", "zapato", "calzado"],
  ["reloj", "relojes"],
  ["lentes", "gafas", "anteojos"],
];

/**
 * True si el producto coincide con la búsqueda: por frase completa o palabra
 * por palabra, aceptando sinónimos (busca "bolso" y encuentra "bolsa").
 */
export function coincideConBusqueda(
  producto: Pick<
    Producto,
    "nombre" | "descripcion" | "categoria" | "marca" | "codigo" | "tallas" | "colores"
  >,
  consulta: string,
): boolean {
  const busqueda = normalizarTexto(consulta);
  if (busqueda === "") return true;

  const texto = normalizarTexto(
    [
      producto.nombre,
      producto.descripcion,
      producto.categoria,
      producto.marca,
      producto.codigo ?? "",
      ...(producto.tallas ?? []),
      ...(producto.colores ?? []),
    ].join(" "),
  );

  if (texto.includes(busqueda)) return true;

  const palabras = busqueda.split(/[^a-z0-9]+/).filter(Boolean);
  return palabras.every((palabra) => {
    const grupo = SINONIMOS.find((sinonimos) => sinonimos.includes(palabra));
    const candidatos = grupo ?? [palabra];
    return candidatos.some((candidato) => texto.includes(candidato));
  });
}

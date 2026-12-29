/**
 * Forma de cada producto del catálogo.
 *
 * `categoria` es string a propósito: así puedes agregar nuevas categorías
 * solo agregando productos al JSON, sin tocar el código.
 */
export interface Producto {
  id: string;
  nombre: string;
  categoria: string;
  marca: string;
  precio: number;
  /** Precio original para mostrar oferta (debe ser mayor que `precio`). */
  precioAnterior?: number;
  imagen: string;
  /** Fotos adicionales del producto (la principal es `imagen`). */
  imagenes?: string[];
  descripcion: string;
  destacado?: boolean;
  /** false = agotado (sin botón de compra). Si se omite, se entiende disponible. */
  disponible?: boolean;
  /** Código interno corto (ej. "RO-001"); se muestra en el pedido de WhatsApp. */
  codigo?: string;
  /**
   * Existencias del producto. Por defecto 1 (pieza única, casi siempre).
   * 0 = agotada; 2 o más solo si hay repetidas.
   */
  stock?: number;
  /** Tallas estándar disponibles para elegir en el detalle: CH, M, G, XG. */
  tallas?: string[];
  /** Colores disponibles para elegir en el detalle (en español, con mayúscula). */
  colores?: string[];
  /**
   * Existencias por variante, con clave "Talla|Color" (ej. "M|Arena", "M|", "|Arena").
   * 0 = agotada; 1 = pieza única; 2–3 = últimas piezas.
   * Las combinaciones no listadas se entienden con 1 pieza.
   */
  stockVariantes?: Record<string, number>;
}

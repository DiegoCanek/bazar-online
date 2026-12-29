import { precio } from "@/lib/formato";
import { urlAbsoluta } from "@/lib/seo";
import type { CartItem } from "@/context/CartContext";

/** Datos opcionales del mini-formulario del carrito (solo viajan en el mensaje). */
export type DatosPedidoWhatsApp = {
  nombre?: string;
  entrega: "recoger" | "envio";
  ciudad?: string;
  notas?: string;
};

/**
 * Texto del pedido para WhatsApp (o para copiar): piezas con su enlace,
 * cantidades, subtotales, total y, si se capturaron, nombre y entrega.
 */
export function mensajePedidoWhatsApp(
  cart: CartItem[],
  datos?: DatosPedidoWhatsApp,
): string {
  const lineas = cart.flatMap((item) => {
    const detalle = [item.variante, item.codigo ? `Cód. ${item.codigo}` : ""]
      .filter(Boolean)
      .join(" · ");
    const enlace = urlAbsoluta(`/producto/${item.id}`);
    return [
      `${item.quantity} × ${item.name}${detalle ? ` (${detalle})` : ""} — ${precio(item.price)} c/u = ${precio(
        item.price * item.quantity,
      )}`,
      `  ${enlace}`,
    ];
  });

  const total = cart.reduce(
    (suma, item) => suma + item.price * item.quantity,
    0,
  );

  const mensaje = [
    "Hola, quiero hacer este pedido:",
    "",
    ...lineas,
    "",
    `Total: ${precio(total)}`,
  ];

  if (datos) {
    const detalle: string[] = [];

    if (datos.nombre?.trim()) detalle.push(`Nombre: ${datos.nombre.trim()}`);
    detalle.push(
      `Entrega: ${datos.entrega === "envio" ? "Envío a domicilio" : "Recoger en tienda"}`,
    );
    if (datos.entrega === "envio" && datos.ciudad?.trim()) {
      detalle.push(`Ciudad o zona: ${datos.ciudad.trim()}`);
    }
    if (datos.notas?.trim()) detalle.push(`Notas: ${datos.notas.trim()}`);

    mensaje.push("", ...detalle);
  }

  mensaje.push("", "El envío y la disponibilidad se confirman por WhatsApp.");
  return mensaje.join("\n");
}

/**
 * Arma el enlace de WhatsApp con el resumen del carrito ya escrito.
 * Abre una conversación con el número del negocio y el mensaje prellenado.
 */
export function generateWhatsAppLink(
  cart: CartItem[],
  telefono: string,
  datos?: DatosPedidoWhatsApp,
): string {
  return `https://wa.me/${telefono}?text=${encodeURIComponent(
    mensajePedidoWhatsApp(cart, datos),
  )}`;
}

export type OrigenClicWhatsApp =
  | "detalle"
  | "tarjeta"
  | "reposicion"
  | "carrito"
  | "general";

export type ClicWhatsApp = {
  origen: OrigenClicWhatsApp;
  productoId?: string;
  codigo?: string;
  productoIds?: string[];
  codigos?: string[];
};

/**
 * Registra (sin esperar) el clic en un botón de WhatsApp para medir interés.
 * No envía datos personales: solo origen y pieza(s). Si el servidor no tiene
 * WHATSAPP_METRICS_URL configurada, el endpoint no guarda nada.
 */
export function registrarClicWhatsApp(clic: ClicWhatsApp): void {
  try {
    void fetch("/api/whatsapp-click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(clic),
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // La medición nunca debe bloquear abrir WhatsApp.
  }
}

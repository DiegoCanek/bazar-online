/**
 * Datos del negocio en un solo lugar.
 * Cambia aquí el nombre, el WhatsApp o el correo y se actualiza todo el sitio.
 */
export const config = {
  nombre: "Bazar Online",
  descripcion:
    "Un bazar de cosas lindas para el día a día: ropa, bolsas, mochilas, monederos, joyería y cosméticos de diferentes marcas, todos de buena calidad.",
  // Número de WhatsApp con código de país, solo dígitos (ej. 5215512345678).
  whatsapp: "5215512345678",
  correo: "hola@bazar-online.mx",
  ciudad: "México",
  direccion:
    "Av. Victoria Ote. 128, Col. Estrella, Gustavo A. Madero, 07810 Ciudad de México, CDMX",
  horario: "Lunes a sábado · 10:00 a 18:00",
  // Envío gratis desde este monto en MXN (ejemplo; pon 0 para ocultar el aviso).
  // Siempre se confirma por WhatsApp según el destino y las piezas.
  envioGratisDesde: 1200,
  // Panel de administración (paso 7): creado pero NO activo.
  // Mientras sea false, la ruta /admin responde 404 y no aparece en ningún menú.
  panelAdminActivo: false,
};

/** URL del mapa embebido (iframe de Google Maps, sin API key). */
export function urlMapa(): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(config.direccion)}&z=16&output=embed`;
}

/** Abre la dirección directamente en Google Maps. */
export function urlComoLlegar(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.direccion)}`;
}

/** Arma un enlace de WhatsApp con un mensaje ya escrito. */
export function urlWhatsApp(mensaje: string): string {
  return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

/** Aviso de envío gratis para un total; null si está desactivado. */
export function avisoEnvioGratis(total: number): {
  minimo: number;
  faltante: number;
  alcanzado: boolean;
} | null {
  const minimo = config.envioGratisDesde;
  if (!minimo || minimo <= 0) return null;
  return {
    minimo,
    faltante: Math.max(0, minimo - total),
    alcanzado: total >= minimo,
  };
}

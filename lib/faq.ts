import { config } from "@/lib/config";
import { precio } from "@/lib/formato";

export type PreguntaFrecuente = {
  pregunta: string;
  respuesta: string;
  /** Si es true, también se muestra en el bloque breve de la home. */
  clave?: boolean;
};

/**
 * Preguntas frecuentes del bazar.
 * Fuente única: la usan la página /preguntas-frecuentes y el bloque breve de la home.
 */
export const preguntasFrecuentes: PreguntaFrecuente[] = [
  {
    pregunta: "¿Cómo hago un pedido?",
    respuesta:
      "Agrega las piezas que te gusten al carrito, pulsa «Continuar con la entrega» y, en la página de tu carrito, escribe tu nombre y cómo recibirás tu pedido (recoger en tienda o envío a domicilio; si es envío, tu ciudad o zona). Luego pulsa «Enviar pedido por WhatsApp»: se abrirá una conversación con el resumen y esos datos ya escritos; solo envíalo y te confirmamos disponibilidad y total. Esos datos solo viajan en tu mensaje: el sitio no los guarda.",
    clave: true,
  },
  {
    pregunta: "¿Puedo preguntar por una pieza sin agregarla al carrito?",
    respuesta:
      "Sí. En cada página de producto y en el encabezado tienes el botón de WhatsApp para consultar directamente por esa pieza o por el catálogo completo.",
  },
  {
    pregunta: "¿Los precios están en pesos mexicanos?",
    respuesta:
      "Sí, todos los precios están en MXN. El envío y cualquier ajuste del pedido se confirman contigo por WhatsApp antes de finalizar.",
  },
  {
    pregunta: "¿Hacen envíos a todo México?",
    respuesta:
      config.envioGratisDesde > 0
        ? `Sí. El costo y el tiempo de entrega se cotizan por WhatsApp según tu ubicación y las piezas que elijas. Desde ${precio(config.envioGratisDesde)} en piezas ofrecemos envío gratis, sujeto a confirmación por WhatsApp según el destino.`
        : "Sí. El costo y el tiempo de entrega se cotizan por WhatsApp según tu ubicación y las piezas que elijas.",
    clave: true,
  },
  {
    pregunta: "¿Puedo recoger mi pedido en el bazar?",
    respuesta: `Sí, puedes recogerlo en tienda durante el horario de atención. Estamos en ${config.direccion} (${config.horario}).`,
  },
  {
    pregunta: "¿Cómo se paga?",
    respuesta:
      "No hay pago en línea. Las formas de pago y el momento del pago se acuerdan directamente por WhatsApp al confirmar tu pedido.",
    clave: true,
  },
  {
    pregunta: "¿Puedo cambiar o devolver una pieza?",
    respuesta:
      "Consúltanos por WhatsApp antes de comprar si tienes dudas de talla, color o estado de una pieza. Las condiciones de cambio se revisan caso por caso al confirmar el pedido.",
    clave: true,
  },
  {
    pregunta: "¿Qué datos necesitan para atenderme?",
    respuesta:
      "Únicamente tu número de WhatsApp, los mensajes que nos envíes para coordinar tu pedido y, si decides escribirlos en el carrito, tu nombre, forma de entrega, ciudad o zona y notas. Esos datos solo llegan si tú envías el mensaje de WhatsApp: el sitio no los guarda en ninguna base de datos. No te pedimos correo, cuenta ni datos de tarjeta. Puedes leer el detalle en nuestro aviso de privacidad.",
  },
];

/** Las preguntas clave que se muestran en el bloque breve de la home. */
export const preguntasClave = preguntasFrecuentes.filter((item) => item.clave);

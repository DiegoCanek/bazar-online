import type { Metadata } from "next";
import Link from "next/link";
import { config, urlWhatsApp } from "@/lib/config";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description:
    "Solo recibimos tu número de teléfono de WhatsApp para atender tu pedido. No pedimos correo, cuenta ni datos de pago.",
};

export default function PrivacidadPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <header className="border-b border-arena-oscura pb-8">
        <h1 className="text-3xl font-light tracking-tight text-carbon sm:text-4xl">
          Aviso de privacidad
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-piedra">
          En {config.nombre} mantenemos la atención lo más simple y directa
          posible: solo tenemos acceso al número de teléfono de WhatsApp desde
          el que nos escribes.
        </p>
      </header>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-piedra">
        <div>
          <h2 className="text-lg font-medium text-carbon">
            1. Datos que recibimos
          </h2>
          <p className="mt-2">
            Tu número de teléfono asociado a tu cuenta de WhatsApp, el contenido
            de los mensajes que nos envías para consultar piezas, confirmar
            disponibilidad y coordinar tu pedido o entrega y, si decides
            escribirlos en el carrito, tu nombre, forma de entrega, ciudad o zona
            y notas. Esos datos del carrito solo llegan si tú envías el mensaje
            de WhatsApp; este sitio no los guarda.
          </p>
          <p className="mt-2">
            No solicitamos ni almacenamos correo electrónico, dirección fiscal,
            datos de tarjeta, contraseñas ni información de pago.
          </p>
          <p className="mt-2">
            Si en producción se activa la medición de clics, al tocar un botón
            de WhatsApp solo se registra un evento anónimo con la pieza y el
            origen del clic (detalle, tarjeta, reposición o carrito). Ese
            evento no incluye tu nombre, tu teléfono, dirección IP ni datos
            de tu navegador.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-medium text-carbon">
            2. Para qué los usamos
          </h2>
          <p className="mt-2">
            Solo para responder tus consultas, confirmar disponibilidad y
            precio, coordinar el envío o la recolección y dar seguimiento a tu
            pedido. No usamos tu número para enviarte publicidad masiva sin tu
            consentimiento.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-medium text-carbon">
            3. Dónde quedan guardados
          </h2>
          <p className="mt-2">
            La conversación permanece en WhatsApp. Este sitio no guarda tus
            datos personales en una base de datos propia, incluidos el nombre,
            la entrega, la ciudad o las notas del carrito: solo se incluyen en
            el mensaje si tú decides enviarlo. El carrito se conserva únicamente
            en el navegador de tu dispositivo y tú puedes vaciarlo cuando
            quieras.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-medium text-carbon">
            4. Compartición
          </h2>
          <p className="mt-2">
            No vendemos, rentamos ni compartimos tu número ni tus mensajes con
            terceros, salvo lo estrictamente necesario para coordinar la entrega
            del pedido que tú mismo solicitaste.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-medium text-carbon">
            5. Tus opciones
          </h2>
          <p className="mt-2">
            Puedes eliminar la conversación en WhatsApp o escribirnos para que
            dejemos de contactarte en cualquier momento. Si lo deseas, también
            puedes solicitar información sobre tus datos al mismo número de
            WhatsApp.
          </p>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-6">
        <a
          href={urlWhatsApp("Hola, tengo una consulta sobre privacidad.")}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-carbon px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-marfil transition hover:bg-piedra"
        >
          Escribir por WhatsApp
        </a>
        <Link
          href="/politicas"
          className="border-b border-piedra pb-0.5 text-[11px] uppercase tracking-[0.14em] text-piedra transition hover:border-carbon hover:text-carbon"
        >
          Políticas
        </Link>
      </div>
    </section>
  );
}

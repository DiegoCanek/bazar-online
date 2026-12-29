import type { Metadata } from "next";
import Link from "next/link";
import { config, urlWhatsApp } from "@/lib/config";
import { precio } from "@/lib/formato";

export const metadata: Metadata = {
  title: "Políticas",
  description:
    "Condiciones de pedidos, precios, envíos y cambios en el bazar: todo se confirma directamente por WhatsApp.",
};

export default function PoliticasPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <header className="border-b border-arena-oscura pb-8">
        <h1 className="text-3xl font-light tracking-tight text-carbon sm:text-4xl">
          Políticas
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-piedra">
          Este es un catálogo de exposición. La atención, confirmación y cierre
          de cada pedido se hacen de forma personal por WhatsApp.
        </p>
      </header>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-piedra">
        <div>
          <h2 className="text-lg font-medium text-carbon">
            1. Pedidos
          </h2>
          <p className="mt-2">
            El carrito y el envío del resumen por WhatsApp son una solicitud de
            compra, no un pedido confirmado ni un pago. Tu pedido queda
            confirmado únicamente cuando te respondemos por WhatsApp con la
            disponibilidad y el total definitivo.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-medium text-carbon">
            2. Precios y disponibilidad
          </h2>
          <p className="mt-2">
            Los precios se muestran en pesos mexicanos (MXN). Las piezas son
            seleccionadas de diferentes marcas y pueden agotarse; la disponibilidad se
            confirma al momento de escribirnos. El envío se cotiza por separado
            según tu ubicación.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-medium text-carbon">
            3. Pagos
          </h2>
          <p className="mt-2">
            No se procesan pagos en este sitio. Las formas de pago y los pasos
            para completar la compra se acuerdan directamente por WhatsApp con
            {config.nombre}.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-medium text-carbon">
            4. Envíos y entregas
          </h2>
          <p className="mt-2">
            Hacemos envíos a todo México y también puedes recoger en tienda
            ({config.direccion}, {config.horario}). Los tiempos y costos se
            confirman antes de finalizar el pedido.
            {config.envioGratisDesde > 0 &&
              ` Desde ${precio(config.envioGratisDesde)} en piezas ofrecemos envío gratis, sujeto a confirmación por WhatsApp según el destino.`}
          </p>
        </div>

        <div>
          <h2 className="text-lg font-medium text-carbon">
            5. Cambios y devoluciones
          </h2>
          <p className="mt-2">
            Si una pieza no cumple con lo esperado, escríbenos por WhatsApp para
            revisar el caso. Te recomendamos consultar talla, medidas y estado
            antes de confirmar la compra; las condiciones de cambio se definen
            contigo en la conversación.
          </p>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-6">
        <a
          href={urlWhatsApp("Hola, tengo una duda sobre una compra.")}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-carbon px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-marfil transition hover:bg-piedra"
        >
          Consultar por WhatsApp
        </a>
        <Link
          href="/preguntas-frecuentes"
          className="border-b border-piedra pb-0.5 text-[11px] uppercase tracking-[0.14em] text-piedra transition hover:border-carbon hover:text-carbon"
        >
          Preguntas frecuentes
        </Link>
      </div>
    </section>
  );
}

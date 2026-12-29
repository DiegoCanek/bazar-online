import type { Metadata } from "next";
import Link from "next/link";
import { config, urlComoLlegar, urlWhatsApp } from "@/lib/config";
import { compartir } from "@/lib/seo";

const descripcionContacto =
  "Atención personal por WhatsApp: consulta piezas, disponibilidad, envíos y recolección en el bazar.";

export const metadata: Metadata = {
  title: "Contacto",
  description: descripcionContacto,
  alternates: { canonical: "/contacto" },
  ...compartir({ titulo: "Contacto", descripcion: descripcionContacto }),
};

export default function ContactoPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <header className="border-b border-arena-oscura pb-8">
        <h1 className="text-3xl font-light tracking-tight text-carbon sm:text-4xl">
          Contacto
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-piedra">
          Atendemos personalmente por WhatsApp. Escríbenos para consultar una
          pieza, confirmar disponibilidad, cotizar un envío o coordinar tu
          recolección.
        </p>
      </header>

      <div className="mt-8 border border-arena-oscura p-6 sm:p-8">
        <p className="max-w-lg text-sm leading-relaxed text-piedra">
          Es el único canal de atención: no pedimos correo electrónico ni datos
          de pago por este sitio. Respondemos directamente sobre las piezas, el
          total y la entrega.
        </p>
        <a
          href={urlWhatsApp("Hola, tengo una consulta sobre el catálogo.")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block bg-carbon px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-marfil transition hover:bg-piedra"
        >
          Escribir por WhatsApp
        </a>
      </div>

      <div className="mt-10 grid gap-10 border-t border-arena-oscura pt-8 sm:grid-cols-2">
        <div>
          <h2 className="text-xl font-light tracking-tight text-carbon">
            Visítanos
          </h2>
          <address className="mt-3 flex flex-col gap-2 text-sm not-italic leading-relaxed text-piedra">
            <p>{config.direccion}</p>
            <p>{config.horario}</p>
            <p>{config.ciudad}</p>
          </address>
          <a
            href={urlComoLlegar()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block border-b border-carbon pb-0.5 text-[11px] uppercase tracking-[0.14em] text-carbon transition hover:text-piedra"
          >
            Cómo llegar
          </a>
        </div>

        <div>
          <h2 className="text-xl font-light tracking-tight text-carbon">
            Antes de escribir
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-piedra">
            Los precios están en MXN y las piezas son de existencia limitada. El
            envío y la forma de pago se confirman contigo por WhatsApp.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <Link
              href="/preguntas-frecuentes"
              className="border-b border-carbon pb-0.5 text-[11px] uppercase tracking-[0.14em] text-carbon transition hover:text-piedra"
            >
              Preguntas frecuentes
            </Link>
            <Link
              href="/politicas"
              className="border-b border-carbon pb-0.5 text-[11px] uppercase tracking-[0.14em] text-carbon transition hover:text-piedra"
            >
              Políticas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

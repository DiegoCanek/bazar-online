import type { Metadata } from "next";
import Link from "next/link";
import { urlWhatsApp } from "@/lib/config";
import { preguntasFrecuentes as preguntas } from "@/lib/faq";

import { faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description:
    "Cómo hacer tu pedido, confirmar disponibilidad, envíos y atención por WhatsApp en el bazar.",
  alternates: { canonical: "/preguntas-frecuentes" },
};

export default function PreguntasFrecuentesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(preguntas)) }}
      />
      <section className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <header className="border-b border-arena-oscura pb-8">
        <h1 className="text-3xl font-light tracking-tight text-carbon sm:text-4xl">
          Preguntas frecuentes
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-piedra">
          Todo lo que necesitas saber para hacer tu pedido por WhatsApp. Si te
          queda alguna duda, escríbenos y te respondemos personalmente.
        </p>
      </header>

      <div className="mt-4 border-b border-arena-oscura">
        {preguntas.map((item) => (
          <details key={item.pregunta} className="group border-b border-arena-oscura last:border-b-0">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-sm font-medium text-carbon [&::-webkit-details-marker]:hidden">
              {item.pregunta}
              <span
                aria-hidden="true"
                className="text-lg leading-none text-piedra transition group-open:rotate-180"
              >
                ⌄
              </span>
            </summary>
            <p className="pb-5 pr-8 text-sm leading-relaxed text-piedra">
              {item.respuesta}
            </p>
          </details>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-6">
        <a
          href={urlWhatsApp("Hola, tengo una duda sobre el catálogo.")}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-carbon px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-marfil transition hover:bg-piedra"
        >
          Escribir por WhatsApp
        </a>
        <Link
          href="/privacidad"
          className="border-b border-piedra pb-0.5 text-[11px] uppercase tracking-[0.14em] text-piedra transition hover:border-carbon hover:text-carbon"
        >
          Aviso de privacidad
        </Link>
      </div>
      </section>
    </>
  );
}

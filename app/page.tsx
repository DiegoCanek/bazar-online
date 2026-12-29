import Link from "next/link";
import CategoriasCarrusel from "@/components/CategoriasCarrusel";
import MarcasCarrusel from "@/components/MarcasCarrusel";
import ProductCarrusel from "@/components/ProductCarrusel";
import VistosRecientemente from "@/components/VistosRecientemente";
import ProductImage from "@/components/ProductImage";
import { config, urlComoLlegar, urlMapa, urlWhatsApp } from "@/lib/config";
import { preguntasClave } from "@/lib/faq";
import {
  getMarcasConConteo,
  getProductos,
  getProductosDestacados,
} from "@/lib/productos";

export default async function Home() {
  const [destacados, productos, marcas] = await Promise.all([
    getProductosDestacados(),
    getProductos(),
    getMarcasConConteo(),
  ]);

  const seleccion = destacados.slice(0, 10);

  // Una foto por categoría, con nombre fijo en public/images/home/.
  const categoriasConImagen = [
    ...new Set(productos.map((producto) => producto.categoria)),
  ].map((categoria) => ({
    categoria,
    imagen: `/images/home/categoria-${categoria}.webp`,
  }));

  return (
    <>
      <section className="relative flex min-h-[calc(100vh-7.5rem)] w-full flex-col items-center justify-center overflow-hidden border-b border-arena-oscura bg-arena">
        <ProductImage
          src="/images/home/hero.webp"
          alt="Selección del bazar"
          sizes="100vw"
          priority
          unoptimized
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-carbon/20 via-carbon/45 to-carbon/65"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-4 text-center sm:px-6">
          <h1 className="max-w-3xl text-4xl font-light leading-[1.08] tracking-tight text-marfil sm:text-5xl lg:text-7xl">
            Un bazar con alma de casa.
          </h1>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <Link
              href="/catalogo"
              className="border-b border-marfil pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-marfil transition hover:border-marfil/60 hover:text-marfil/80"
            >
              Explorar catálogo
            </Link>
            <Link
              href="/marcas"
              className="border-b border-marfil pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-marfil transition hover:border-marfil/60 hover:text-marfil/80"
            >
              Ver marcas
            </Link>
          </div>
        </div>
      </section>

      <CategoriasCarrusel categorias={categoriasConImagen} />

      <ProductCarrusel
        titulo="Selección del bazar"
        verTodoHref="/catalogo"
        productos={seleccion}
      />

      <MarcasCarrusel marcas={marcas} />

      <VistosRecientemente productos={productos} />

      <section className="border-t border-arena-oscura">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-80 bg-arena lg:min-h-[28rem]">
            <iframe
              src={urlMapa()}
              title={`Ubicación de ${config.nombre}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>

          <div className="flex flex-col justify-center px-4 py-12 sm:px-8 lg:px-16 lg:py-20">
            <h2 className="text-3xl font-light tracking-tight text-carbon sm:text-4xl">
              Visítanos
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-carbon">
              {config.direccion}
            </p>
            <p className="mt-2 text-sm text-piedra">{config.horario}</p>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href={urlComoLlegar()}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-carbon pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-carbon transition hover:border-carbon hover:text-piedra"
              >
                Cómo llegar
              </a>
              <a
                href={urlWhatsApp("Hola, me gustaría más información del catálogo.")}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-carbon pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-carbon transition hover:border-carbon hover:text-piedra"
              >
                WhatsApp
              </a>
              <Link
                href="/contacto"
                className="border-b border-carbon pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-carbon transition hover:border-carbon hover:text-piedra"
              >
                Contacto
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="como-comprar"
        className="scroll-mt-28 border-t border-arena-oscura"
      >
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <h2 className="text-3xl font-light tracking-tight text-carbon sm:text-4xl">
            Tu pedido en 3 pasos
          </h2>

          <ol className="mt-10 grid gap-8 sm:grid-cols-3 lg:gap-12">
            {[
              {
                numero: "01",
                titulo: "Explora y elige",
                texto:
                  "Recorre el catálogo por categoría o marca. Abre cada pieza para ver sus fotos, tallas, colores y disponibilidad.",
              },
              {
                numero: "02",
                titulo: "Arma tu carrito",
                texto:
                  "Agrega las piezas que te gusten, ajusta cantidades y elige si recogerás en tienda o prefieres envío a domicilio.",
              },
              {
                numero: "03",
                titulo: "Confirma por WhatsApp",
                texto:
                  "Envía el resumen por WhatsApp y te confirmamos disponibilidad, entrega y forma de pago. Sin pago en línea.",
              },
            ].map((paso) => (
              <li
                key={paso.numero}
                className="border-t border-arena-oscura pt-5"
              >
                <span className="text-sm font-medium text-piedra">
                  {paso.numero}
                </span>
                <h3 className="mt-3 text-base font-medium text-carbon">
                  {paso.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-piedra">
                  {paso.texto}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href="/catalogo"
              className="border-b border-carbon pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-carbon transition hover:border-carbon hover:text-piedra"
            >
              Ver el catálogo
            </Link>
            <Link
              href="/preguntas-frecuentes"
              className="border-b border-carbon pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-carbon transition hover:border-carbon hover:text-piedra"
            >
              Preguntas frecuentes
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-arena-oscura bg-arena/40">
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-light tracking-tight text-carbon sm:text-4xl">
              Preguntas frecuentes
            </h2>
            <Link
              href="/preguntas-frecuentes"
              className="border-b border-carbon pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-carbon transition hover:border-carbon hover:text-piedra"
            >
              Ver todas las preguntas
            </Link>
          </div>

          <div className="mt-10 grid gap-x-14 md:grid-cols-2">
            {preguntasClave.map((item) => (
              <details
                key={item.pregunta}
                className="group border-b border-arena-oscura"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-sm font-medium text-carbon [&::-webkit-details-marker]:hidden">
                  {item.pregunta}
                  <span
                    aria-hidden="true"
                    className="text-lg leading-none text-piedra transition group-open:rotate-180"
                  >
                    ⌄
                  </span>
                </summary>
                <p className="pb-6 pr-6 text-sm leading-relaxed text-piedra">
                  {item.respuesta}
                </p>
              </details>
            ))}
          </div>

          <p className="mt-8 text-sm text-piedra">
            ¿Otra duda?{" "}
            <Link
              href="/politicas"
              className="text-carbon underline-offset-4 transition hover:text-piedra hover:underline"
            >
              Políticas del bazar
            </Link>{" "}
            ·{" "}
            <Link
              href="/privacidad"
              className="text-carbon underline-offset-4 transition hover:text-piedra hover:underline"
            >
              Aviso de privacidad
            </Link>
          </p>
        </div>
      </section>

    </>
  );
}

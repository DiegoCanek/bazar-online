import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGrid from "@/components/ProductGrid";
import ProductGallery from "@/components/ProductGallery";
import WhatsAppButton, { mensajeReposicion } from "@/components/WhatsAppButton";
import AgregarAlCarritoButton from "@/components/AgregarAlCarritoButton";
import CompartirProducto from "@/components/CompartirProducto";
import FavoritoButton from "@/components/FavoritoButton";
import RegistrarVista from "@/components/RegistrarVista";
import {
  esProductoDisponible,
  etiquetaCategoria,
  porcentajeDescuento,
  precio,
  slugMarca,
  tieneOferta,
} from "@/lib/formato";
import {
  getProductoPorId,
  getProductos,
  getProductosPorCategoria,
} from "@/lib/productos";
import { imagenParaCompartir, migajasJsonLd, urlAbsoluta } from "@/lib/seo";

// El catálogo es estático: permitimos que la navegación espere los params
// en lugar de exigir un shell instantáneo con Suspense.
export const instant = false;

export async function generateStaticParams() {
  const productos = await getProductos();
  return productos.map((producto) => ({ id: producto.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/producto/[id]">): Promise<Metadata> {
  const { id } = await params;
  const producto = await getProductoPorId(id);

  if (!producto) {
    return { title: "Producto no encontrado" };
  }

  const imagen = imagenParaCompartir(producto.imagen);

  return {
    title: producto.nombre,
    description: producto.descripcion,
    alternates: {
      canonical: `/producto/${producto.id}`,
    },
    openGraph: {
      title: producto.nombre,
      description: producto.descripcion,
      url: urlAbsoluta(`/producto/${producto.id}`),
      type: "website",
      images: [{ url: imagen, alt: producto.nombre }],
    },
    twitter: {
      card: "summary_large_image",
      title: producto.nombre,
      description: producto.descripcion,
      images: [imagen],
    },
  };
}

export default async function ProductoPage({
  params,
}: PageProps<"/producto/[id]">) {
  const { id } = await params;
  const producto = await getProductoPorId(id);

  if (!producto) {
    notFound();
  }

  const relacionados = (await getProductosPorCategoria(producto.categoria))
    .filter((item) => item.id !== producto.id)
    .slice(0, 4);

  const etiqueta = etiquetaCategoria(producto.categoria);
  const disponible = esProductoDisponible(producto);

  const fotos = [producto.imagen, ...(producto.imagenes ?? [])]
    .filter((src, indice, arreglo) => arreglo.indexOf(src) === indice)
    .map((src) => ({ src, alt: producto.nombre }));

  // Datos estructurados para Google: precio, moneda y disponibilidad.
  const datosEstructurados = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: producto.nombre,
    description: producto.descripcion,
    image: fotos.map((foto) => urlAbsoluta(imagenParaCompartir(foto.src))),
    brand: {
      "@type": "Brand",
      name: producto.marca,
    },
    ...(producto.codigo ? { sku: producto.codigo } : {}),
    category: etiqueta,
    offers: {
      "@type": "Offer",
      url: urlAbsoluta(`/producto/${producto.id}`),
      priceCurrency: "MXN",
      price: producto.precio,
      availability: disponible
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  return (
    <article className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(datosEstructurados),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            migajasJsonLd([
              { nombre: "Inicio", ruta: "/" },
              {
                nombre: etiqueta,
                ruta: `/categoria/${producto.categoria}`,
              },
              { nombre: producto.nombre, ruta: `/producto/${producto.id}` },
            ]),
          ),
        }}
      />
      <RegistrarVista id={producto.id} />
      <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] md:gap-10 lg:gap-16">
        <div className="md:sticky md:top-28 md:self-start">
          <ProductGallery fotos={fotos} />
        </div>

        <div className="flex flex-col md:pt-2">
          <h1 className="text-3xl font-light leading-tight tracking-tight text-carbon sm:text-4xl">
            {producto.nombre}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <p className="text-2xl font-medium tracking-tight text-carbon sm:text-[28px]">
              {precio(producto.precio)}{" "}
              <span className="text-sm font-normal text-piedra">MXN</span>
            </p>
            {tieneOferta(producto) && (
              <>
                <span className="text-sm text-piedra/70 line-through">
                  {precio(producto.precioAnterior!)}
                </span>
                <span className="border border-arena-oscura bg-marfil px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-carbon">
                  -{porcentajeDescuento(producto)}%
                </span>
              </>
            )}
          </div>

          {!disponible && (
            <p className="mt-2 text-sm font-medium text-carbon">
              Agotado · Pide aviso por WhatsApp si vuelve a entrar
            </p>
          )}

          <div className="mt-8 flex flex-col gap-3">
            <AgregarAlCarritoButton producto={producto} />
            <WhatsAppButton
              producto={producto}
              variant="outline"
              className="w-full"
              mensajePersonalizado={disponible ? undefined : mensajeReposicion(producto)}
              etiqueta={disponible ? undefined : "Avísame si vuelve"}
            />
            <CompartirProducto
              id={producto.id}
              titulo={producto.nombre}
              descripcion={producto.descripcion}
            />
            <FavoritoButton
              productoId={producto.id}
              nombre={producto.nombre}
              variante="detalle"
            />
          </div>

          <div className="mt-10 border-t border-arena-oscura">
            <details className="group border-b border-arena-oscura" open>
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-sm font-medium text-carbon [&::-webkit-details-marker]:hidden">
                Detalles
                <span
                  aria-hidden="true"
                  className="text-lg leading-none transition group-open:rotate-180"
                >
                  ⌄
                </span>
              </summary>
              <div className="pb-5 text-sm leading-relaxed text-piedra">
                <p>{producto.descripcion}</p>
                <p className="mt-3">
                  Marca:{" "}
                  <Link
                    href={`/marca/${slugMarca(producto.marca)}`}
                    className="text-carbon underline-offset-4 transition hover:text-piedra hover:underline"
                  >
                    {producto.marca}
                  </Link>{" "}
                  · Categoría:{" "}
                  <Link
                    href={`/categoria/${producto.categoria}`}
                    className="text-carbon underline-offset-4 transition hover:text-piedra hover:underline"
                  >
                    {etiqueta}
                  </Link>
                </p>
              </div>
            </details>

            <details className="group border-b border-arena-oscura">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-sm font-medium text-carbon [&::-webkit-details-marker]:hidden">
                Envío
                <span
                  aria-hidden="true"
                  className="text-lg leading-none transition group-open:rotate-180"
                >
                  ⌄
                </span>
              </summary>
              <div className="pb-5 text-sm leading-relaxed text-piedra">
                Enviamos a todo México. El costo y la fecha de entrega se
                cotizan directamente por WhatsApp al confirmar tu pedido.
              </div>
            </details>

            <details className="group border-b border-arena-oscura">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-sm font-medium text-carbon [&::-webkit-details-marker]:hidden">
                Atención
                <span
                  aria-hidden="true"
                  className="text-lg leading-none transition group-open:rotate-180"
                >
                  ⌄
                </span>
              </summary>
              <div className="pb-5 text-sm leading-relaxed text-piedra">
                Atención directa, sin intermediarios. Si tienes dudas sobre esta
                pieza, escríbenos por WhatsApp y te respondemos personalmente.
              </div>
            </details>
          </div>
        </div>
      </div>

      {relacionados.length > 0 && (
        <section className="mt-20 border-t border-arena-oscura pt-10">
          <h2 className="text-2xl font-light tracking-tight text-carbon sm:text-3xl">
            También te puede gustar
          </h2>
          <div className="mt-8">
            <ProductGrid productos={relacionados} />
          </div>
        </section>
      )}
    </article>
  );
}

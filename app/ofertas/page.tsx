import type { Metadata } from "next";
import Link from "next/link";
import ProductGrid from "@/components/ProductGrid";
import { tieneOferta } from "@/lib/formato";
import { getProductos } from "@/lib/productos";
import { compartir, listaJsonLd, migajasJsonLd } from "@/lib/seo";

const descripcionOfertas =
  "Piezas del bazar con precio especial: ropa, bolsas, carteras y más, por tiempo limitado y sujetas a disponibilidad.";

export const metadata: Metadata = {
  title: "Ofertas",
  description: descripcionOfertas,
  alternates: { canonical: "/ofertas" },
  ...compartir({ titulo: "Ofertas", descripcion: descripcionOfertas }),
};

export default async function OfertasPage() {
  const productos = await getProductos();
  const ofertas = productos.filter((producto) => tieneOferta(producto));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            migajasJsonLd([
              { nombre: "Inicio", ruta: "/" },
              { nombre: "Ofertas", ruta: "/ofertas" },
            ]),
          ),
        }}
      />
      {ofertas.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              listaJsonLd(
                ofertas.map((producto) => ({
                  nombre: producto.nombre,
                  ruta: `/producto/${producto.id}`,
                })),
              ),
            ),
          }}
        />
      )}

      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <header className="flex flex-col gap-4 border-b border-arena-oscura pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-light tracking-tight text-carbon sm:text-4xl">
              Ofertas
            </h1>
            <p className="mt-3 text-sm text-piedra">
              {ofertas.length}{" "}
              {ofertas.length === 1 ? "pieza con descuento" : "piezas con descuento"}
            </p>
          </div>
          <Link
            href="/catalogo?ofertas=1"
            className="border-b border-carbon pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-carbon transition hover:text-piedra"
          >
            Ver en el catálogo
          </Link>
        </header>

        <div className="mt-8">
          {ofertas.length > 0 ? (
            <ProductGrid productos={ofertas} columnas={3} prioritize />
          ) : (
            <div className="border border-dashed border-arena-oscura px-6 py-16 text-center">
              <p className="text-lg font-medium text-carbon">
                Ahora mismo no hay ofertas activas.
              </p>
              <p className="mt-2 text-sm text-piedra">
                Puedes recorrer todas las piezas del catálogo.
              </p>
              <Link
                href="/catalogo"
                className="mt-6 inline-block bg-carbon px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-marfil transition hover:bg-piedra"
              >
                Ver catálogo
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

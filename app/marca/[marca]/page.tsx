import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGrid from "@/components/ProductGrid";
import { slugMarca } from "@/lib/formato";
import { getMarcas, getProductosPorMarca } from "@/lib/productos";
import { compartir, listaJsonLd, migajasJsonLd } from "@/lib/seo";

// El catálogo es estático: permitimos que la navegación espere los params
// en lugar de exigir un shell instantáneo con Suspense.
export const instant = false;

export async function generateStaticParams() {
  const marcas = await getMarcas();
  return marcas.map((marca) => ({ marca: slugMarca(marca) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/marca/[marca]">): Promise<Metadata> {
  const { marca } = await params;
  const productos = await getProductosPorMarca(marca);
  const nombre = productos[0]?.marca ?? marca;

  const descripcion = `Piezas de ${nombre} disponibles en el bazar: calidad seleccionada y lista para acompañarte todos los días.`;

  return {
    title: nombre,
    description: descripcion,
    alternates: { canonical: `/marca/${marca}` },
    ...compartir({
      titulo: nombre,
      descripcion,
      imagen: productos[0]?.imagen,
    }),
  };
}

export default async function MarcaPage({
  params,
}: PageProps<"/marca/[marca]">) {
  const { marca } = await params;
  const [productos, marcas] = await Promise.all([
    getProductosPorMarca(marca),
    getMarcas(),
  ]);

  if (productos.length === 0) {
    notFound();
  }

  const nombre = productos[0].marca;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            migajasJsonLd([
              { nombre: "Inicio", ruta: "/" },
              { nombre: "Marcas", ruta: "/marcas" },
              { nombre, ruta: `/marca/${marca}` },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            listaJsonLd(
              productos.map((producto) => ({
                nombre: producto.nombre,
                ruta: `/producto/${producto.id}`,
              })),
            ),
          ),
        }}
      />
      <section>
      <header className="mx-auto w-full max-w-7xl px-4 pt-10 sm:px-6 lg:pt-14">
        <div className="flex flex-col gap-5 min-[560px]:flex-row min-[560px]:items-end min-[560px]:justify-between">
          <div>
            <h1 className="text-2xl font-light leading-tight tracking-tight text-carbon sm:text-3xl lg:text-5xl">
              {nombre}
            </h1>
            <p className="mt-2 text-sm text-piedra">
              {productos.length}{" "}
              {productos.length === 1 ? "resultado" : "resultados"}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 min-[560px]:max-w-[52%] min-[560px]:justify-end lg:max-w-2xl">
            {marcas.map((item) => {
              const activa = slugMarca(item) === marca;
              return (
                <Link
                  key={item}
                  href={`/marca/${slugMarca(item)}`}
                  aria-current={activa ? "page" : undefined}
                  className={`px-3 py-1 text-[11px] uppercase tracking-[0.12em] transition sm:px-3.5 sm:py-1.5 ${
                    activa
                      ? "bg-carbon text-marfil"
                      : "bg-arena text-piedra hover:bg-arena-oscura hover:text-carbon"
                  }`}
                >
                  {item}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-arena-oscura py-4 text-sm">
          <span className="text-piedra">Mostrando todas las piezas</span>
          <Link
            href="/catalogo"
            className="text-carbon transition hover:text-piedra"
          >
            Filtrar en el catálogo
          </Link>
        </div>
      </header>

      <div className="mt-2 border-y border-arena-oscura bg-arena/50">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
          <ProductGrid productos={productos} prioritize />
        </div>
      </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import CatalogoExplorer from "@/components/CatalogoExplorer";
import { getCategorias, getProductos } from "@/lib/productos";
import { compartir, listaJsonLd, migajasJsonLd } from "@/lib/seo";

const descripcionCatalogo =
  "Explora todas las piezas del bazar: ropa, bolsas, mochilas, monederos, joyería y cosméticos de diferentes marcas.";

export const metadata: Metadata = {
  title: "Catálogo",
  description: descripcionCatalogo,
  alternates: { canonical: "/catalogo" },
  ...compartir({ titulo: "Catálogo", descripcion: descripcionCatalogo }),
};

export default async function CatalogoPage() {
  const [productos, categorias] = await Promise.all([
    getProductos(),
    getCategorias(),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            migajasJsonLd([
              { nombre: "Inicio", ruta: "/" },
              { nombre: "Catálogo", ruta: "/catalogo" },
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
      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <header className="border-b border-arena-oscura pb-6">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-light tracking-tight text-carbon sm:text-4xl">
            Catálogo
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-piedra">
            Todas las piezas del bazar en un solo lugar. Busca por nombre, marca
            o categoría y filtra lo que te interesa.
          </p>
        </div>
      </header>

      <div className="mt-6">
        <CatalogoExplorer productos={productos} categorias={categorias} />
      </div>
      </section>
    </>
  );
}

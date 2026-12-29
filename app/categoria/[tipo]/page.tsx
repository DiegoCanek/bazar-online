import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoriaExplorer from "@/components/CategoriaExplorer";
import { etiquetaCategoria } from "@/lib/formato";
import {
  getCategorias,
  getMarcas,
  getMarcasPorCategoria,
  getProductosPorCategoria,
} from "@/lib/productos";
import { compartir, listaJsonLd, migajasJsonLd } from "@/lib/seo";

// El catálogo es estático: permitimos que la navegación espere los params
// en lugar de exigir un shell instantáneo con Suspense.
export const instant = false;

export async function generateStaticParams() {
  const categorias = await getCategorias();
  return categorias.map((tipo) => ({ tipo }));
}

export async function generateMetadata({
  params,
}: PageProps<"/categoria/[tipo]">): Promise<Metadata> {
  const { tipo } = await params;
  const etiqueta = etiquetaCategoria(tipo);

  const descripcion = `Descubre nuestra selección de ${etiqueta.toLowerCase()} en el bazar: piezas cálidas, de buena calidad y para todos los días.`;

  return {
    title: etiqueta,
    description: descripcion,
    alternates: { canonical: `/categoria/${tipo}` },
    ...compartir({
      titulo: etiqueta,
      descripcion,
      imagen: `/images/home/categoria-${tipo}.webp`,
    }),
  };
}

export default async function CategoriaPage({
  params,
  searchParams,
}: PageProps<"/categoria/[tipo]">) {
  const { tipo } = await params;
  const { marca: marcaParam } = await searchParams;
  const marcaSlug = Array.isArray(marcaParam) ? marcaParam[0] : marcaParam;
  const [productos, marcas, todasLasMarcas] = await Promise.all([
    getProductosPorCategoria(tipo),
    getMarcasPorCategoria(tipo),
    getMarcas(),
  ]);

  if (productos.length === 0) {
    notFound();
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            migajasJsonLd([
              { nombre: "Inicio", ruta: "/" },
              { nombre: etiquetaCategoria(tipo), ruta: `/categoria/${tipo}` },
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
      <CategoriaExplorer
        tipo={tipo}
        etiqueta={etiquetaCategoria(tipo)}
        productos={productos}
        marcasCategoria={marcas}
        todasLasMarcas={todasLasMarcas}
        marcaInicialSlug={marcaSlug ?? null}
      />
    </>
  );
}

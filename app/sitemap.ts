import type { MetadataRoute } from "next";
import { slugMarca } from "@/lib/formato";
import { getCategorias, getMarcas, getProductos } from "@/lib/productos";
import { urlAbsoluta } from "@/lib/seo";

/** Genera /sitemap.xml con todas las rutas públicas del bazar. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [productos, categorias, marcas] = await Promise.all([
    getProductos(),
    getCategorias(),
    getMarcas(),
  ]);

  const rutasFijas: MetadataRoute.Sitemap = [
    { url: urlAbsoluta("/"), changeFrequency: "weekly", priority: 1 },
    {
      url: urlAbsoluta("/catalogo"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: urlAbsoluta("/ofertas"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    { url: urlAbsoluta("/marcas"), changeFrequency: "weekly", priority: 0.7 },
    {
      url: urlAbsoluta("/contacto"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: urlAbsoluta("/preguntas-frecuentes"),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: urlAbsoluta("/politicas"),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: urlAbsoluta("/privacidad"),
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];

  const rutasCategorias: MetadataRoute.Sitemap = categorias.map((tipo) => ({
    url: urlAbsoluta(`/categoria/${tipo}`),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const rutasMarcas: MetadataRoute.Sitemap = marcas.map((marca) => ({
    url: urlAbsoluta(`/marca/${slugMarca(marca)}`),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const rutasProductos: MetadataRoute.Sitemap = productos.map((producto) => ({
    url: urlAbsoluta(`/producto/${producto.id}`),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...rutasFijas, ...rutasCategorias, ...rutasMarcas, ...rutasProductos];
}

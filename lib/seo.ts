import type { Metadata } from "next";
import { config } from "@/lib/config";

/**
 * URL pública del sitio, necesaria para que WhatsApp/Facebook (Open Graph)
 * puedan resolver la imagen de vista previa.
 * En producción define NEXT_PUBLIC_SITE_URL con tu dominio, ej. https://tutienda.mx
 * En local se usa localhost (ahí WhatsApp no podrá verificar la vista previa).
 */
export const urlSitio = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

/** Convierte una ruta del sitio (`/producto/...`) en URL absoluta. */
export function urlAbsoluta(ruta: string): string {
  if (/^https?:\/\//i.test(ruta)) return ruta;
  return `${urlSitio}${ruta.startsWith("/") ? ruta : `/${ruta}`}`;
}

/** Imagen de respaldo para compartir: la foto principal de la home. */
export const imagenCompartirDefault = "/images/home/hero.webp";

/**
 * WhatsApp y la mayoría de redes no muestran imágenes SVG en la vista previa.
 * Si la imagen es .svg (placeholders actuales), se usa la foto del home.
 * Cuando agregues fotos reales (.jpg/.webp/.png), se usarán automáticamente.
 */
export function imagenParaCompartir(src?: string): string {
  if (!src || src.toLowerCase().endsWith(".svg")) {
    return imagenCompartirDefault;
  }
  return src;
}

type CompartirParams = {
  titulo: string;
  descripcion: string;
  imagen?: string;
};

/** Bloque openGraph + twitter listo para usar en cualquier generateMetadata. */
export function compartir({
  titulo,
  descripcion,
  imagen,
}: CompartirParams): Pick<Metadata, "openGraph" | "twitter"> {
  const imagenFinal = imagenParaCompartir(imagen);

  return {
    openGraph: {
      title: titulo,
      description: descripcion,
      siteName: config.nombre,
      locale: "es_MX",
      type: "website",
      images: [{ url: imagenFinal }],
    },
    twitter: {
      card: "summary_large_image",
      title: titulo,
      description: descripcion,
      images: [imagenFinal],
    },
  };
}

export type Migaja = {
  nombre: string;
  ruta: string;
};

/** Datos estructurados de migajas de pan (BreadcrumbList) para Google. */
export function migajasJsonLd(migajas: Migaja[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: migajas.map((migaja, indice) => ({
      "@type": "ListItem",
      position: indice + 1,
      name: migaja.nombre,
      item: urlAbsoluta(migaja.ruta),
    })),
  };
}

export type ElementoLista = {
  nombre: string;
  ruta: string;
};

/** Datos estructurados de lista de piezas (ItemList) para catálogos y categorías. */
export function listaJsonLd(elementos: ElementoLista[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    numberOfItems: elementos.length,
    itemListElement: elementos.map((elemento, indice) => ({
      "@type": "ListItem",
      position: indice + 1,
      name: elemento.nombre,
      url: urlAbsoluta(elemento.ruta),
    })),
  };
}

/** Datos estructurados de preguntas frecuentes (FAQPage) para Google. */
export function faqJsonLd(preguntas: { pregunta: string; respuesta: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas.map((item) => ({
      "@type": "Question",
      name: item.pregunta,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.respuesta,
      },
    })),
  };
}

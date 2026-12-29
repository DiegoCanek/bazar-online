import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Sirve el archivo tal cual, sin caché del optimizador (útil para fotos que se reemplazan seguido). */
  unoptimized?: boolean;
  /** Muestra la foto completa sin recortar, sobre el fondo del contenedor. */
  contain?: boolean;
};

/**
 * Imagen de producto con next/image.
 * Los SVG de ejemplo se sirven sin optimizar; las fotos reales (jpg/png/webp)
 * sí pasan por la optimización automática.
 */
export default function ProductImage({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
  unoptimized = false,
  contain = false,
}: Props) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={unoptimized || src.endsWith(".svg")}
      className={`${contain ? "object-contain" : "object-cover"} ${className}`}
    />
  );
}

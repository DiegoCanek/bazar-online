import ProductCard from "@/components/ProductCard";
import type { Producto } from "@/lib/tipos";

type Props = {
  productos: Producto[];
  prioritize?: boolean;
  columnas?: 3 | 4;
};

export default function ProductGrid({
  productos,
  prioritize = false,
  columnas = 4,
}: Props) {
  return (
    <div
      className={`grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 ${
        columnas === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
      }`}
    >
      {productos.map((producto, indice) => (
        <ProductCard
          key={producto.id}
          producto={producto}
          priority={prioritize && indice < 4}
        />
      ))}
    </div>
  );
}

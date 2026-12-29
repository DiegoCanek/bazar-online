import type { Metadata } from "next";
import CarritoEntrega from "@/components/CarritoEntrega";

export const metadata: Metadata = {
  title: "Tu carrito",
  description: "Revisa tus piezas y confirma tu pedido por WhatsApp.",
  robots: { index: false, follow: true },
};

export default function CarritoPage() {
  return <CarritoEntrega />;
}

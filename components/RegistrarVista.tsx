"use client";

import { useEffect } from "react";
import { registrarVisto } from "@/lib/vistos";

/** Marca el producto actual como visto recientemente. No renderiza nada. */
export default function RegistrarVista({ id }: { id: string }) {
  useEffect(() => {
    registrarVisto(id);
  }, [id]);

  return null;
}

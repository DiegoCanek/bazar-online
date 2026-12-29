/** True si el visitante pidió reducir animaciones y desplazamientos en su sistema. */
export function prefiereMovimientoReducido(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Comportamiento de desplazamiento acorde a la preferencia del visitante. */
export function comportamientoScroll(): ScrollBehavior {
  return prefiereMovimientoReducido() ? "auto" : "smooth";
}

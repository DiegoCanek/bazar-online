"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Producto } from "@/lib/tipos";

export type CartItem = {
  producto: Producto;
  cantidad: number;
};

type CartContextValue = {
  items: CartItem[];
  abierto: boolean;
  setAbierto: (abierto: boolean) => void;
  agregar: (producto: Producto) => void;
  quitar: (id: string) => void;
  cambiarCantidad: (id: string, cantidad: number) => void;
  vaciar: () => void;
  totalPiezas: number;
  totalPrecio: number;
};

const STORAGE_KEY = "bazar-pedido-v1";
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [abierto, setAbierto] = useState(false);
  const [hidratado, setHidratado] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const guardado = localStorage.getItem(STORAGE_KEY);
        if (guardado) {
          const parsed = JSON.parse(guardado);
          if (Array.isArray(parsed)) {
            setItems(parsed);
          }
        }
      } catch {
        // Ignorar errores de almacenamiento
      } finally {
        setHidratado(true);
      }
    });
  }, []);

  useEffect(() => {
    if (!hidratado) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignorar errores de almacenamiento
    }
  }, [items, hidratado]);

  const agregar = useCallback((producto: Producto) => {
    setItems((prev) => {
      const existente = prev.find((item) => item.producto.id === producto.id);
      if (existente) {
        return prev.map((item) =>
          item.producto.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item,
        );
      }
      return [...prev, { producto, cantidad: 1 }];
    });
  }, []);

  const quitar = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.producto.id !== id));
  }, []);

  const cambiarCantidad = useCallback((id: string, cantidad: number) => {
    if (cantidad <= 0) {
      setItems((prev) => prev.filter((item) => item.producto.id !== id));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.producto.id === id ? { ...item, cantidad } : item,
      ),
    );
  }, []);

  const vaciar = useCallback(() => {
    setItems([]);
  }, []);

  const totalPiezas = useMemo(
    () => items.reduce((acc, item) => acc + item.cantidad, 0),
    [items],
  );

  const totalPrecio = useMemo(
    () =>
      items.reduce(
        (acc, item) => acc + item.producto.precio * item.cantidad,
        0,
      ),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      abierto,
      setAbierto,
      agregar,
      quitar,
      cambiarCantidad,
      vaciar,
      totalPiezas,
      totalPrecio,
    }),
    [
      items,
      abierto,
      agregar,
      quitar,
      cambiarCantidad,
      vaciar,
      totalPiezas,
      totalPrecio,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart debe usarse dentro de CartProvider");
  }
  return ctx;
}

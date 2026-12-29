"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface Product {
  id: string | number;
  name: string;
  price: number;
  image: string;
  /** false = agotado al agregarlo; ausente/true = disponible. */
  disponible?: boolean;
  /** Código interno del producto (ej. "RO-001"). */
  codigo?: string;
  talla?: string;
  color?: string;
  /** Etiqueta legible de la variante elegida, ej. "Talla M · Arena". */
  variante?: string;
  /** Existencias de esa variante al agregarla (limita la cantidad en el carrito). */
  stockVariante?: number;
}

export interface CartItem extends Product {
  quantity: number;
  /** Identidad de la línea: producto + variante (misma pieza, otra talla = otra línea). */
  cartKey: string;
}

/** Clave de línea del carrito: distingue variantes del mismo producto. */
export function claveCarrito(
  item: Pick<Product, "id" | "talla" | "color">,
): string {
  return `${item.id}|${item.talla ?? ""}|${item.color ?? ""}`;
}

interface CartContextType {
  cart: CartItem[];
  cargado: boolean;
  addToCart: (product: Product) => void;
  removeFromCart: (itemKey: string) => void;
  updateQuantity: (itemKey: string, quantity: number) => void;
  clearCart: () => void;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    let activo = true;

    // Diferimos la lectura para no pisar el carrito guardado con el estado
    // inicial vacío ni provocar un render en cascada dentro del effect.
    queueMicrotask(() => {
      if (!activo) return;

      try {
        const savedCart = localStorage.getItem("bazar_cart");
        if (savedCart) {
          const guardados = JSON.parse(savedCart) as CartItem[];
          // Compatibilidad: carritos viejos no traen cartKey ni stockVariante.
          setCart(
            guardados.map((item) => {
              const maximo = item.stockVariante ?? 1;
              return {
                ...item,
                cartKey: item.cartKey ?? claveCarrito(item),
                stockVariante: maximo,
                quantity: Math.min(Math.max(1, item.quantity), maximo),
              };
            }),
          );
        }
      } catch (error) {
        console.error("Error cargando el carrito:", error);
      }
      setCargado(true);
    });

    return () => {
      activo = false;
    };
  }, []);

  useEffect(() => {
    if (!cargado) return;
    localStorage.setItem("bazar_cart", JSON.stringify(cart));
  }, [cart, cargado]);

  const addToCart = (product: Product) => {
    if (product.disponible === false) return;

    const cartKey = claveCarrito(product);
    // Pieza única por defecto: si no llega stock, nunca se agrega más de 1.
    const maximo = Math.max(1, product.stockVariante ?? 1);
    setCart((previousCart) => {
      const existingItem = previousCart.find((item) => item.cartKey === cartKey);
      if (existingItem) {
        if (existingItem.quantity >= maximo) return previousCart;
        return previousCart.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: Math.min(item.quantity + 1, maximo) }
            : item,
        );
      }
      return [...previousCart, { ...product, stockVariante: maximo, cartKey, quantity: 1 }];
    });
  };

  const removeFromCart = (itemKey: string) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.cartKey !== itemKey),
    );
  };

  const updateQuantity = (itemKey: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemKey);
      return;
    }

    setCart((previousCart) =>
      previousCart.map((item) => {
        if (item.cartKey !== itemKey) return item;
        // Un ítem agotado ya no puede aumentar su cantidad.
        if (item.disponible === false && quantity > item.quantity) return item;
        // Tampoco se puede pasar el stock registrado para esa variante.
        if (item.stockVariante !== undefined && quantity > item.stockVariante) {
          return item.stockVariante >= item.quantity
            ? { ...item, quantity: item.stockVariante }
            : item;
        }
        return { ...item, quantity };
      }),
    );
  };

  const clearCart = () => setCart([]);
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cart, cargado, addToCart, removeFromCart, updateQuantity, clearCart, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart debe usarse dentro de un CartProvider");
  }
  return context;
}

"use client";

import React, { createContext, useContext, useState } from 'react';

interface CartOverlayState {
  isOpen: boolean;
  toggleSidebar: () => void;
  openSidebar: () => void;
  closeSidebar: () => void;
}

const CartOverlayContext = createContext<CartOverlayState | undefined>(undefined);

export const CartOverlayProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen((prev) => !prev);
  };

  // Abrir/cerrar explícitos: agregar al carrito usa openSidebar para que,
  // si el sidebar ya está abierto, se quede abierto (no se invierta).
  const openSidebar = () => setIsOpen(true);
  const closeSidebar = () => setIsOpen(false);

  return (
    <CartOverlayContext.Provider value={{ isOpen, toggleSidebar, openSidebar, closeSidebar }}>
      {children}
    </CartOverlayContext.Provider>
  );
};

export const useCartOverlay = () => {
  const context = useContext(CartOverlayContext);
  if (!context) {
    throw new Error("useCartOverlay debe usarse dentro de un CartOverlayProvider");
  }
  return context;
};

"use client";

import React from "react";
import { useCart } from "@/context/CartContext";
import { generateWhatsAppLink } from "@/utils/whatsapp";

export default function CartSummary() {
  const { cart, totalPrice } = useCart();
  
  // Cambia esto con el número de teléfono real (incluyendo código de país)
  const phoneNumber = "5491100000000"; 

  if (cart.length === 0) return null;

  const whatsappUrl = generateWhatsAppLink(cart, phoneNumber);

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm w-full bg-white border border-stone-200 shadow-2xl p-4 rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-carbon">Resumen del carrito</h2>
        <button 
          onClick={() => {
            // Aquí podrías añadir una función para cerrar el resumen si lo deseas
          }}
          className="text-stone-400 hover:text-carbon"
        >
          ✕
        </button>
      </div>
      
      <div className="max-h-60 overflow-y-auto mb-4 space-y-2">
        {cart.map((item) => (
          <div key={item.id} className="flex justify-between text-sm text-carbon">
            <span>{item.name} (x{item.quantity})</span>
            <span>${item.price * item.quantity} MXN</span>
          </div>
        ))}
      </div>

      <div className="border-t pt-2 flex justify-between items-center">
        <span className="font-bold">Total:</span>
        <span className="text-xl font-bold text-carbon">${totalPrice} MXN</span>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 block w-full bg-green-600 text-white py-3 rounded-md text-center font-bold hover:bg-green-700 transition-colors"
      >
        Enviar pedido a WhatsApp
      </a>
    </div>
  );
}

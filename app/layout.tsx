import type { Metadata } from "next";
import { Cormorant_Garamond, Nunito_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { CartProvider } from "@/components/CartContext";
import CartDrawer from "@/components/CartDrawer";
import { config } from "@/lib/config";
import { compartir, urlSitio } from "@/lib/seo";
import { Providers } from "./providers";
import AppShell from "./AppShell";
import "./globals.css";

const nunito = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(urlSitio),
  title: {
    default: `${config.nombre} · Catálogo`,
    template: `%s · ${config.nombre}`,
  },
  description: config.descripcion,
  manifest: "/manifest.webmanifest",
  icons: {
    apple: "/icons/apple-touch-icon.png",
  },
  appleWebApp: {
    capable: true,
    title: config.nombre,
    statusBarStyle: "default",
  },
  // Vista previa al compartir por WhatsApp, Facebook, etc.
  ...compartir({
    titulo: `${config.nombre} · Catálogo`,
    descripcion: config.descripcion,
  }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${nunito.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-carbon focus:px-4 focus:py-2 focus:text-sm focus:text-marfil"
        >
          Ir al contenido
        </a>
        <Providers>
          <CartProvider>
            <AppShell>
              <Navbar />
              <main id="contenido" tabIndex={-1} className="flex-1 focus:outline-none">{children}</main>
              <Footer />
            </AppShell>
            <CartDrawer />
          </CartProvider>
        </Providers>
      </body>
    </html>
  );
}

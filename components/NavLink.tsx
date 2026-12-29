"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type Props = {
  href: string;
  className?: string;
  children: ReactNode;
};

/** Enlace de navegación que resalta la sección actual (`aria-current`). */
export default function NavLink({ href, className = "", children }: Props) {
  const pathname = usePathname() ?? "";

  const activa =
    href === "/"
      ? pathname === "/"
      : href === "/marcas"
        ? pathname === "/marcas" || pathname.startsWith("/marca/")
        : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={activa ? "page" : undefined}
      className={`${className} ${activa ? "enlace-activo" : ""}`.trim()}
    >
      {children}
    </Link>
  );
}

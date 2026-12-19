"use client";

import { usePathname } from "next/navigation";

/** Masque les éléments du site public (Navbar, Footer…) sur les routes /admin. */
export default function PublicChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return <>{children}</>;
}

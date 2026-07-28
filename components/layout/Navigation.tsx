"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const routes = [
  { href: "/", label: "Home" },
  { href: "/professional", label: "Professional" },
  { href: "/kreative", label: "Kreative" },
];

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 flex items-center justify-between mix-blend-difference">
      <Link
        href="/"
        className="font-display text-sm font-bold tracking-[0.15em] text-kort-white uppercase hover:opacity-70 transition-opacity"
      >
        Kortfolio
      </Link>

      <div className="flex items-center gap-8">
        <div className="hidden md:flex items-center gap-8">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={`font-mono text-xs tracking-widest uppercase transition-opacity ${
                pathname === route.href
                  ? "text-kort-white opacity-100"
                  : "text-kort-white opacity-50 hover:opacity-100"
              }`}
            >
              {route.label}
            </Link>
          ))}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden font-mono text-xs text-kort-white tracking-widest uppercase flex items-center gap-3 group"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <div className="flex flex-col gap-1.5 w-6">
            <span
              className={`block h-px bg-kort-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[3.5px]" : ""}`}
            />
            <span
              className={`block h-px bg-kort-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""}`}
            />
          </div>
        </button>
      </div>

      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-kort-void/95 backdrop-blur-md border-t border-neutral-800 md:hidden">
          <div className="px-6 py-8 flex flex-col gap-4">
            {routes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                onClick={() => setMenuOpen(false)}
                className={`font-display text-2xl font-bold uppercase tracking-tight ${
                  pathname === route.href
                    ? "text-kort-white"
                    : "text-neutral-500"
                }`}
              >
                {route.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

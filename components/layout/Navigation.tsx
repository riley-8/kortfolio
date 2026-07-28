"use client";

import Link from "next/link";
import { useState } from "react";

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 flex items-center justify-between mix-blend-difference">
      <Link
        href="/"
        className="font-display text-sm font-bold tracking-[0.15em] text-kort-white uppercase hover:opacity-70 transition-opacity"
      >
        Kortfolio
      </Link>

      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="font-mono text-xs text-kort-white tracking-widest uppercase flex items-center gap-3 group"
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span className="hidden md:inline">{menuOpen ? "Close" : "Menu"}</span>
        <div className="flex flex-col gap-1.5 w-6">
          <span
            className={`block h-px bg-kort-white transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-[3.5px]" : ""
            }`}
          />
          <span
            className={`block h-px bg-kort-white transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
            }`}
          />
        </div>
      </button>
    </nav>
  );
}

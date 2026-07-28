"use client";

import Link from "next/link";

interface BracketLabelProps {
  label: string;
  href: string;
  color: "red" | "blue";
  visible: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export function BracketLabel({
  label,
  href,
  color,
  visible,
  onMouseEnter,
  onMouseLeave,
}: BracketLabelProps) {
  const glowClass = color === "red" ? "text-glow-red" : "text-glow-blue";
  const textClass = color === "red" ? "text-kort-red" : "text-kort-blue";

  return (
    <Link
      href={href}
      className={`
        group flex flex-col items-center gap-4 transition-all duration-700 ease-cinematic
        ${visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-8 pointer-events-none"}
      `}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      aria-label={`Enter ${label} section`}
    >
      <h2
        className={`
          font-display text-2xl md:text-4xl font-bold tracking-tight uppercase
          ${textClass} ${glowClass} transition-all duration-300
          group-hover:scale-105
        `}
      >
        {label}
      </h2>
      <div
        className={`w-16 h-px ${color === "red" ? "bg-kort-red/50" : "bg-kort-blue/50"} group-hover:w-24 transition-all duration-500`}
      />
      <span className="font-mono text-xs text-neutral-500 tracking-widest uppercase group-hover:text-neutral-300 transition-colors">
        Enter
      </span>
    </Link>
  );
}

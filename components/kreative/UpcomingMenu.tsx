"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Lock, Unlock } from "lucide-react";

const projects = [
  {
    title: "PROJECT AETHER",
    status: "unlocked",
    description: "Open-world exploration game with procedural narrative.",
  },
  {
    title: "CHROME HEARTS",
    status: "locked",
    description: "Cinematic short film using real-time ray tracing.",
  },
  {
    title: "NULL POINTER",
    status: "locked",
    description: "Cyberpunk tactical RPG with deck-building mechanics.",
  },
  {
    title: "ECHOES OF YORE",
    status: "locked",
    description: "Documentary series on digital preservation.",
  },
];

export function UpcomingMenu() {
  const [selected, setSelected] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown")
        setSelected((p) => Math.min(p + 1, projects.length - 1));
      if (e.key === "ArrowUp") setSelected((p) => Math.max(p - 1, 0));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".menu-container",
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="px-6 md:px-12 py-24 md:py-32 border-t border-neutral-900 bg-[#080808]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="font-mono text-xs text-kort-blue tracking-[0.2em] uppercase mb-6 block">
            Upcoming
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-kort-white leading-tight">
            Mission
            <br />
            <span className="text-neutral-600">Select</span>
          </h2>
        </div>

        <div className="menu-container grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          <div className="space-y-2">
            {projects.map((project, i) => (
              <button
                key={i}
                onClick={() => setSelected(i)}
                className={`w-full flex items-center gap-4 px-6 py-5 border transition-all duration-300 text-left group ${
                  selected === i
                    ? "border-kort-blue bg-kort-blue/5"
                    : "border-neutral-800 hover:border-neutral-600"
                }`}
              >
                {project.status === "locked" ? (
                  <Lock size={14} className="text-neutral-600" />
                ) : (
                  <Unlock
                    size={14}
                    className={
                      selected === i ? "text-kort-blue" : "text-neutral-500"
                    }
                  />
                )}
                <span
                  className={`font-display text-lg font-bold tracking-tight ${
                    selected === i
                      ? "text-kort-white"
                      : "text-neutral-500 group-hover:text-neutral-300"
                  }`}
                >
                  {project.title}
                </span>
                {selected === i && (
                  <div className="ml-auto w-2 h-2 bg-kort-blue rounded-full animate-pulse" />
                )}
              </button>
            ))}
          </div>

          <div className="relative border border-neutral-800 bg-neutral-900/20 p-8 flex flex-col justify-between min-h-[300px]">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="font-mono text-[10px] text-kort-blue tracking-widest uppercase">
                  Preview
                </span>
                <div className="flex-1 h-px bg-neutral-800" />
              </div>
              <h3 className="font-display text-3xl font-bold text-kort-white mb-4">
                {projects[selected].title}
              </h3>
              <p className="text-neutral-400 leading-relaxed">
                {projects[selected].description}
              </p>
            </div>
            <div className="flex items-center justify-between mt-8">
              <span
                className={`font-mono text-xs tracking-widest uppercase ${
                  projects[selected].status === "locked"
                    ? "text-neutral-600"
                    : "text-kort-blue"
                }`}
              >
                {projects[selected].status === "locked"
                  ? "Classified"
                  : "In Development"}
              </span>
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className={`w-8 h-1 ${i === selected ? "bg-kort-blue" : "bg-neutral-800"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

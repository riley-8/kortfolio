"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionReveal } from "@/components/shared/SectionReveal";

const technologies = [
  { name: "Next.js", level: "Advanced", category: "Framework" },
  { name: "TypeScript", level: "Advanced", category: "Language" },
  { name: "React Three Fiber", level: "Advanced", category: "3D" },
  { name: "GSAP", level: "Advanced", category: "Animation" },
  { name: "Tailwind CSS", level: "Advanced", category: "Styling" },
  { name: "Prismic CMS", level: "Beginner", category: "CMS" },
  { name: "Node.js", level: "Advanced", category: "Runtime" },
  { name: "PostgreSQL", level: "Intermediate", category: "Database" },
  { name: "MongoDB", level: "Intermediate", category: "Database" },
  { name: "Git", level: "Intermediate", category: "DevOps" },
  { name: "GitHub", level: "Intermediate", category: "DevOps" },
  { name: "Milanote", level: "Intermediate", category: "Design" },
  { name: "Blender", level: "Intermediate", category: "3D" },
  { name: "WebGL", level: "Beginner", category: "Graphics" },
  { name: "Unreal Engine", level: "Intermediate", category: "Game Design" },
];

export function TechStackSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      const cards = containerRef.current!.querySelectorAll(".tech-card");
      gsap.fromTo(
        cards,
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
        },
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="px-6 md:px-12 py-24 md:py-32 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <span className="font-mono text-xs text-kort-metallic tracking-[0.2em] uppercase mb-6 block">
            Tech Stack
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-kort-white leading-tight mb-16">
            Tools of
            <br />
            <span className="text-neutral-600">the Trade</span>
          </h2>
        </SectionReveal>

        <div
          ref={containerRef}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4"
        >
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="tech-card group relative p-5 border border-neutral-800 bg-neutral-900/30 hover:bg-neutral-800/50 hover:border-kort-metallic/30 transition-all duration-500 cursor-default"
              onMouseEnter={() => setHovered(tech.name)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="flex flex-col justify-between h-full min-h-[100px]">
                <span className="font-mono text-[10px] text-neutral-600 tracking-widest uppercase">
                  {tech.category}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-kort-white group-hover:text-kort-metallic transition-colors duration-300">
                    {tech.name}
                  </h3>
                  <span
                    className={`font-mono text-[10px] tracking-wider mt-1 block transition-colors duration-300 ${
                      hovered === tech.name
                        ? "text-kort-metallic"
                        : "text-neutral-600"
                    }`}
                  >
                    {tech.level}
                  </span>
                </div>
              </div>
              <div className="absolute inset-0 border border-kort-metallic/0 group-hover:border-kort-metallic/10 transition-colors duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

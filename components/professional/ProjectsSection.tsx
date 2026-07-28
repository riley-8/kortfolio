"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionReveal } from "@/components/shared/SectionReveal";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Mentaly",
    category: "Mental Health Support Platform",
    year: "2024",
    description:
      "A high-frequency trading dashboard with real-time WebSocket data visualization and sub-millisecond rendering.",
  },
  {
    title: "Finsecure",
    category: "Fintech",
    year: "2024",
    description:
      "Enterprise-grade component library serving 12 product teams with 99.9% visual consistency across 400+ components.",
  },
  {
    title: "Campus Study Buddy",
    category: "University Project",
    year: "2025",
    description:
      "WebGL-powered archival interface for a contemporary art museum. 60fps particle systems and scroll-linked cinematography.",
  },
  {
    title: "Research Collaboration Platform",
    category: "University Project",
    year: "2025",
    description:
      "Headless Shopify architecture with Prismic CMS, achieving 98 Lighthouse performance and 40% conversion lift.",
  },
];

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="px-6 md:px-12 py-24 md:py-32 border-t border-neutral-900 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <span className="font-mono text-xs text-kort-metallic tracking-[0.2em] uppercase mb-6 block">
            Selected Work
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-kort-white leading-tight mb-16">
            Case
            <br />
            <span className="text-neutral-600">Studies</span>
          </h2>
        </SectionReveal>

        <div className="space-y-0">
          {projects.map((project, i) => (
            <SectionReveal key={i} delay={i * 0.1}>
              <div
                className="group relative border-t border-neutral-800 py-8 md:py-10 cursor-pointer"
                onMouseEnter={() => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center">
                  <div className="md:col-span-1">
                    <span className="font-mono text-xs text-neutral-600">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-kort-white group-hover:text-kort-metallic transition-colors duration-500">
                      {project.title}
                    </h3>
                  </div>
                  <div className="md:col-span-3">
                    <span className="font-mono text-xs text-neutral-500 tracking-wider uppercase">
                      {project.category}
                    </span>
                  </div>
                  <div className="md:col-span-3">
                    <p className="text-neutral-400 text-sm leading-relaxed group-hover:text-neutral-300 transition-colors duration-500">
                      {project.description}
                    </p>
                  </div>
                  <div className="md:col-span-1 flex justify-end">
                    <div className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center group-hover:border-kort-metallic group-hover:bg-kort-metallic/10 transition-all duration-500">
                      <ArrowUpRight
                        size={16}
                        className="text-neutral-500 group-hover:text-kort-metallic transition-colors duration-500"
                      />
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-kort-metallic/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

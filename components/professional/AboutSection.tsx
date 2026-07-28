"use client";

import { SectionReveal } from "@/components/shared/SectionReveal";

export function AboutSection() {
  return (
    <section className="px-6 md:px-12 py-24 md:py-32 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
        <SectionReveal className="md:col-span-5">
          <div className="aspect-[3/4] bg-neutral-900 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-kort-void/60 to-transparent z-10" />
            <div className="absolute inset-0 flex items-center justify-center text-neutral-700 font-mono text-xs">
              [Portrait Placeholder]
            </div>
            <div className="absolute bottom-6 left-6 z-20">
              <span className="font-mono text-[10px] text-neutral-500 tracking-widest uppercase">
                Based in Reality
              </span>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal
          className="md:col-span-7 flex flex-col justify-center"
          delay={0.2}
        >
          <span className="font-mono text-xs text-kort-metallic tracking-[0.2em] uppercase mb-6">
            About Me
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-kort-white leading-tight mb-8">
            The intersection of
            <br />
            <span className="text-neutral-500">logic and elegance</span>
          </h2>
          <div className="space-y-6 text-neutral-400 leading-relaxed max-w-lg">
            <p>
              I am an aspiring software engineer and creative technologist from
              a small town in Durban with an obsessive commitment to precision.
              My work lives at the boundary between robust engineering and
              avant-garde design, all drawn from experiences that shaped the way
              I approach problem solving, performance is non-negotiable and
              every pixel is intentional.
            </p>
            <p>
              With growing expertise spanning Next.js, TypeScript, WebGL, and
              design systems, I build digital experiences that feel inevitable.
              The architecture is invisible; the impact is immediate.
            </p>

            <p>
              Not just on these projects, but the ones I build these projects
              for, because it is about reaching people as much as it is about
              the designs.
            </p>
          </div>
          <div className="mt-10 flex gap-8">
            <div>
              <span className="block font-display text-3xl font-bold text-kort-white">
                2+
              </span>
              <span className="font-mono text-[10px] text-neutral-500 tracking-widest uppercase mt-1">
                Years Experience
              </span>
            </div>
            <div></div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

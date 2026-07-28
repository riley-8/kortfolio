"use client";

import { useRef, useEffect } from "react";
import gsap from "@/lib/gsap";

export function PageIntro() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".prof-intro-line",
        { y: "100%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: 1.4,
          stagger: 0.12,
          ease: "power4.out",
          delay: 0.3,
        },
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="min-h-[70vh] flex items-end px-6 md:px-12 pb-16 md:pb-24 pt-32"
    >
      <div className="max-w-5xl">
        <div className="overflow-hidden mb-4">
          <p className="prof-intro-line font-mono text-xs text-neutral-500 tracking-[0.3em] uppercase">
            Professional
          </p>
        </div>
        <div className="overflow-hidden">
          <h1 className="prof-intro-line font-display text-5xl md:text-7xl lg:text-8xl font-bold text-kort-white leading-[0.9] tracking-tight">
            Engineering
            <br />
            <span className="text-neutral-600">Excellence</span>
          </h1>
        </div>
        <div className="overflow-hidden mt-8">
          <p className="prof-intro-line font-body text-neutral-400 text-lg md:text-xl max-w-xl leading-relaxed">
            A curated narrative of craft, discipline, and technical mastery.
            Every project is a theorem proven in code.
          </p>
        </div>
      </div>
    </section>
  );
}

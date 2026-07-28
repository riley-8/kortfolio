"use client";

import { useRef, useEffect } from "react";
import gsap from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionReveal } from "@/components/shared/SectionReveal";

const skills = [
  { name: "C and C#", progress: 65 },
  { name: "Machine Learning (TensorFlow.js)", progress: 40 },
  { name: "AI Agentic Coding", progress: 70 },
  { name: "Godot", progress: 25 },
  { name: "Animation, Blender Sculpting ", progress: 45 },
];

export function LearningSection() {
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!barsRef.current) return;
    const ctx = gsap.context(() => {
      const bars = barsRef.current!.querySelectorAll(".progress-fill");
      bars.forEach((bar) => {
        const target = (bar as HTMLElement).dataset.progress;
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: parseInt(target || "0") / 100,
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 90%",
            },
          },
        );
      });
    }, barsRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="px-6 md:px-12 py-24 md:py-32 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
        <SectionReveal>
          <span className="font-mono text-xs text-kort-metallic tracking-[0.2em] uppercase mb-6 block">
            Currently Learning
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-kort-white leading-tight mb-6">
            Perpetual
            <br />
            <span className="text-neutral-600">Evolution</span>
          </h2>
          <p className="text-neutral-400 leading-relaxed max-w-md">
            The frontier moves daily. These are the territories I am actively
            exploring, skills that will define the next era of my work.
          </p>
        </SectionReveal>

        <div ref={barsRef} className="space-y-8">
          {skills.map((skill, i) => (
            <SectionReveal key={i} delay={i * 0.1}>
              <div className="group">
                <div className="flex justify-between items-baseline mb-3">
                  <span className="font-display text-lg font-bold text-kort-white group-hover:text-kort-metallic transition-colors duration-300">
                    {skill.name}
                  </span>
                  <span className="font-mono text-xs text-neutral-500">
                    {skill.progress}%
                  </span>
                </div>
                <div className="h-1 bg-neutral-800 overflow-hidden">
                  <div
                    className="progress-fill h-full bg-gradient-to-r from-kort-metallic/60 to-kort-metallic origin-left"
                    data-progress={skill.progress}
                    style={{ transform: "scaleX(0)" }}
                  />
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MacGuffinScene } from "./MacGuffinScene";
import { DefinitionBlock } from "./DefinitionBlock";
import { BracketLabel } from "./BracketLabel";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [bracketHovered, setBracketHovered] = useState<"red" | "blue" | null>(
    null,
  );
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!sectionRef.current || !headingRef.current) return;

    const ctx = gsap.context(() => {
      const chars = headingRef.current!.querySelectorAll(".hero-char");
      gsap.fromTo(
        chars,
        { y: "110%", opacity: 0, rotateX: -90 },
        {
          y: "0%",
          opacity: 1,
          rotateX: 0,
          duration: 1.4,
          stagger: 0.05,
          ease: "power4.out",
          delay: 0.2,
        },
      );

      gsap.fromTo(
        ".definition-block",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 1.0 },
      );

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: reducedMotion ? false : 1.5,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const showBrackets = scrollProgress > 0.2;
  const bracketOpacity = Math.min(1, Math.max(0, (scrollProgress - 0.2) * 2.5));
  const definitionOpacity = Math.max(0, 1 - scrollProgress * 4);

  return (
    <section
      ref={sectionRef}
      className="relative bg-kort-void"
      style={{ height: reducedMotion ? "100vh" : "250vh" }}
      aria-label="Hero introduction"
    >
      <div className="sticky top-0 h-screen flex flex-col overflow-hidden">
        <div className="absolute inset-0 pointer-events-none z-20 opacity-[0.025] mix-blend-overlay">
          <svg className="w-full h-full" aria-hidden="true">
            <filter id="noiseFilter">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.75"
                numOctaves="4"
                stitchTiles="stitch"
              />
            </filter>
            <rect width="100%" height="100%" filter="url(#noiseFilter)" />
          </svg>
        </div>

        <div className="pt-10 md:pt-16 px-6 md:px-12 z-10 relative">
          <h1
            ref={headingRef}
            className="brutalist-heading text-[15vw] md:text-[11vw] lg:text-[9vw] text-kort-white leading-[0.85] tracking-[-0.04em] overflow-hidden"
          >
            {"KORTFOLIO".split("").map((char, i) => (
              <span
                key={i}
                className="hero-char inline-block"
                style={{ transformOrigin: "bottom center" }}
              >
                {char}
              </span>
            ))}
          </h1>
        </div>

        <div className="flex-1 relative min-h-0 z-0">
          <MacGuffinScene
            scrollProgress={scrollProgress}
            hoveredBracket={bracketHovered}
          />

          <div
            className="absolute bottom-20 md:bottom-28 left-0 right-0 flex justify-center items-end gap-12 md:gap-40 px-6 pointer-events-none"
            style={{
              opacity: bracketOpacity,
              transform: `translateY(${(1 - bracketOpacity) * 20}px)`,
              transition: reducedMotion
                ? "none"
                : "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            <div className="pointer-events-auto">
              <BracketLabel
                label="Professional"
                href="/professional"
                color="red"
                visible={showBrackets}
                onMouseEnter={() => setBracketHovered("red")}
                onMouseLeave={() => setBracketHovered(null)}
              />
            </div>
            <div className="pointer-events-auto">
              <BracketLabel
                label="Kreative"
                href="/kreative"
                color="blue"
                visible={showBrackets}
                onMouseEnter={() => setBracketHovered("blue")}
                onMouseLeave={() => setBracketHovered(null)}
              />
            </div>
          </div>
        </div>

        <div
          className="definition-block absolute bottom-6 md:bottom-10 left-6 md:left-12 z-10"
          style={{
            opacity: definitionOpacity,
            transform: `translateY(${(1 - definitionOpacity) * 20}px)`,
            transition: reducedMotion ? "none" : "all 0.5s ease",
          }}
        >
          <DefinitionBlock />
        </div>

        <div
          className="absolute bottom-6 md:bottom-10 right-6 md:right-12 flex flex-col items-center gap-2 z-10"
          style={{
            opacity: Math.max(0, 1 - scrollProgress * 8),
            transition: "opacity 0.4s ease",
          }}
          aria-hidden="true"
        >
          <span className="font-mono text-[10px] text-neutral-600 tracking-[0.2em] uppercase">
            Scroll
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-neutral-600 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}

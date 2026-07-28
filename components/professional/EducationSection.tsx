"use client";

import { useRef, useEffect } from "react";
import gsap from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionReveal } from "@/components/shared/SectionReveal";

const education = [
  {
    year: "2025",
    degree: "Bsc Computer Science",
    institution: "University of the Witwatersrand",
    detail:
      "Final Year, Specialized in real-time graphics, understanding data structures,  machine learning for creative practice, computational aesthetics, web design, attended hackathons and built projects.",
  },
  {
    year: "2022",
    degree: "Bsc Computer Science",
    institution: "University of the Witwatersrand",
    detail:
      "Focused on distributed systems, algorithms, human-computer interaction, Broadened my skills in The previously mentioned languages, while also getting introduced to HTML,CSS and JS",
  },

  {
    year: "2020",
    degree: "Online Self Studies",
    institution: "Home",
    detail:
      "Learnt Unreal Engine, coupled with Blender creating low poly logic games, video editing on DaVinci Resolve and scripting.",
  },

  {
    year: "2019",
    degree: "National Senior Certificate",
    institution: "Mandosi Combined School",
    detail:
      "Built my foundation in languages like Python and Java, and a bit of C++.",
  },
];

export function EducationSection() {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: lineRef.current,
            start: "top 80%",
            end: "bottom 50%",
            scrub: true,
          },
        },
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="px-6 md:px-12 py-24 md:py-32 border-t border-neutral-900 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <span className="font-mono text-xs text-kort-metallic tracking-[0.2em] uppercase mb-6 block">
            Education
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-kort-white leading-tight mb-16">
            Academic
            <br />
            <span className="text-neutral-600">Foundation</span>
          </h2>
        </SectionReveal>

        <div className="relative">
          <div
            ref={lineRef}
            className="absolute left-[7px] md:left-[11px] top-0 bottom-0 w-px bg-gradient-to-b from-kort-metallic/50 via-kort-metallic/20 to-transparent origin-top hidden md:block"
          />
          <div className="space-y-12 md:space-y-16">
            {education.map((item, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 group cursor-default">
                  <div className="md:col-span-2 flex items-start">
                    <span className="font-mono text-sm text-kort-metallic tracking-wider">
                      {item.year}
                    </span>
                  </div>
                  <div className="md:col-span-1 flex justify-center pt-1">
                    <div className="w-3 h-3 rounded-full border border-kort-metallic bg-kort-void group-hover:bg-kort-metallic transition-colors duration-500 hidden md:block" />
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="font-display text-xl md:text-2xl font-bold text-kort-white group-hover:text-kort-metallic transition-colors duration-500">
                      {item.degree}
                    </h3>
                    <p className="font-mono text-xs text-neutral-500 tracking-wider mt-1 uppercase">
                      {item.institution}
                    </p>
                    <p className="text-neutral-400 mt-3 max-w-lg leading-relaxed text-sm">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

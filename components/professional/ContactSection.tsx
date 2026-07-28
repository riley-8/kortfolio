"use client";

import { useState } from "react";
import { SectionReveal } from "@/components/shared/SectionReveal";
import { Send } from "lucide-react";

export function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder: integrate with your backend or form service
    alert("Message transmitted. I will respond shortly.");
  };

  return (
    <section className="px-6 md:px-12 py-24 md:py-32 border-t border-neutral-900 bg-[#080808] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02] mix-blend-overlay pointer-events-none">
        <svg className="w-full h-full" aria-hidden="true">
          <filter id="contactNoise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="4"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#contactNoise)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 relative z-10">
        <SectionReveal>
          <span className="font-mono text-xs text-kort-metallic tracking-[0.2em] uppercase mb-6 block">
            Contact
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-kort-white leading-tight mb-6">
            Let&apos;s build
            <br />
            <span className="text-neutral-600">the future</span>
          </h2>
          <p className="text-neutral-400 leading-relaxed max-w-md mb-10">
            I am currently available for select freelance engagements and
            full-time opportunities. If you have a vision that demands
            excellence, I want to hear it.
          </p>
          <div className="space-y-4">
            <div>
              <span className="font-mono text-[10px] text-neutral-600 tracking-widest uppercase block mb-1">
                Email
              </span>
              <span className="font-body text-kort-white">
                ngidikwazi9@gmail.com
              </span>
            </div>
            <div>
              <span className="font-mono text-[10px] text-neutral-600 tracking-widest uppercase block mb-1">
                Location
              </span>
              <span className="font-body text-kort-white">
                Durban, South Africa
              </span>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          <form onSubmit={handleSubmit} className="space-y-8">
            {[
              { id: "name", label: "Name", type: "text" },
              { id: "email", label: "Email", type: "email" },
            ].map((field) => (
              <div key={field.id} className="relative">
                <label
                  htmlFor={field.id}
                  className={`absolute left-0 transition-all duration-300 font-mono text-xs tracking-widest uppercase ${
                    focused === field.id ||
                    formState[field.id as keyof typeof formState]
                      ? "-top-5 text-kort-metallic text-[10px]"
                      : "top-3 text-neutral-600"
                  }`}
                >
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type={field.type}
                  value={formState[field.id as keyof typeof formState]}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, [field.id]: e.target.value }))
                  }
                  onFocus={() => setFocused(field.id)}
                  onBlur={() => setFocused(null)}
                  className="w-full bg-transparent border-b border-neutral-800 py-3 text-kort-white focus:border-kort-metallic focus:outline-none transition-colors duration-500 font-body"
                  required
                />
              </div>
            ))}
            <div className="relative">
              <label
                htmlFor="message"
                className={`absolute left-0 transition-all duration-300 font-mono text-xs tracking-widest uppercase ${
                  focused === "message" || formState.message
                    ? "-top-5 text-kort-metallic text-[10px]"
                    : "top-3 text-neutral-600"
                }`}
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                value={formState.message}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, message: e.target.value }))
                }
                onFocus={() => setFocused("message")}
                onBlur={() => setFocused(null)}
                className="w-full bg-transparent border-b border-neutral-800 py-3 text-kort-white focus:border-kort-metallic focus:outline-none transition-colors duration-500 font-body resize-none"
                required
              />
            </div>
            <button
              type="submit"
              className="group flex items-center gap-3 px-8 py-4 border border-neutral-700 hover:border-kort-metallic hover:bg-kort-metallic/5 transition-all duration-500 mt-4"
            >
              <span className="font-mono text-xs tracking-widest uppercase text-kort-white">
                Transmit Message
              </span>
              <Send
                size={14}
                className="text-neutral-500 group-hover:text-kort-metallic transition-colors duration-500"
              />
            </button>
          </form>
        </SectionReveal>
      </div>
    </section>
  );
}

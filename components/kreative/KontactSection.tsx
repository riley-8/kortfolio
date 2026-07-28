"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";
import gsap from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Send } from "lucide-react";

function MessengerArtifact() {
  const ref = useRef<THREE.Group>(null);
  const [dragging, setDragging] = useState(false);
  const lastX = useRef(0);
  const rotVel = useRef(0.003);

  useFrame((state) => {
    if (!ref.current) return;
    if (dragging) {
      const delta = state.pointer.x - lastX.current;
      rotVel.current = delta * 0.3;
      ref.current.rotation.y += delta * 0.3;
      lastX.current = state.pointer.x;
    } else {
      rotVel.current *= 0.95;
      ref.current.rotation.y += rotVel.current + 0.002;
    }
    const t = state.clock.getElapsedTime();
    ref.current.position.y = Math.sin(t * 0.6) * 0.1;
  });

  return (
    <group
      ref={ref}
      onPointerDown={(e) => {
        e.stopPropagation();
        setDragging(true);
        lastX.current = e.pointer.x;
      }}
      onPointerUp={() => setDragging(false)}
      onPointerOut={() => setDragging(false)}
    >
      <Float speed={1.5} floatIntensity={0.2}>
        <mesh>
          <icosahedronGeometry args={[0.8, 1]} />
          <meshStandardMaterial
            color="#00D4FF"
            emissive="#00D4FF"
            emissiveIntensity={0.4}
            wireframe
          />
        </mesh>
        <mesh>
          <torusKnotGeometry args={[0.4, 0.15, 64, 8]} />
          <meshStandardMaterial
            color="#111"
            metalness={0.95}
            roughness={0.1}
            emissive="#00D4FF"
            emissiveIntensity={0.2}
          />
        </mesh>
        <Text
          fontSize={0.15}
          anchorX="center"
          anchorY="middle"
          position={[0, -1.2, 0]}
        >
          Say Hello
          <meshStandardMaterial color="#666" />
        </Text>
      </Float>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#00D4FF" />
      <pointLight position={[-5, -5, 5]} intensity={0.8} color="#FF003C" />
      <MessengerArtifact />
    </>
  );
}

export function KontactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [focused, setFocused] = useState<string | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".kontact-ui",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message transmitted across the void.");
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 border-t border-neutral-900 bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="kontact-ui mb-16">
          <span className="font-mono text-xs text-kort-blue tracking-[0.2em] uppercase mb-6 block">
            Kontact
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-kort-white leading-tight">
            Transmit a<br />
            <span className="text-neutral-600">Signal</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <div className="relative h-[400px] md:h-auto min-h-[400px]">
            <Canvas
              camera={{ position: [0, 0, 3.5], fov: 45 }}
              dpr={[1, 2]}
              gl={{ antialias: true, alpha: true }}
              style={{ position: "absolute", inset: 0 }}
            >
              <Scene />
            </Canvas>
          </div>

          <div className="kontact-ui">
            <form onSubmit={handleSubmit} className="space-y-8">
              {[
                { id: "kname", label: "Name", type: "text" },
                { id: "kemail", label: "Email", type: "email" },
              ].map((field) => (
                <div key={field.id} className="relative">
                  <label
                    htmlFor={field.id}
                    className={`absolute left-0 transition-all duration-300 font-mono text-xs tracking-widest uppercase ${
                      focused === field.id ||
                      formState[field.id as keyof typeof formState]
                        ? "-top-5 text-kort-blue text-[10px]"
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
                      setFormState((s) => ({
                        ...s,
                        [field.id]: e.target.value,
                      }))
                    }
                    onFocus={() => setFocused(field.id)}
                    onBlur={() => setFocused(null)}
                    className="w-full bg-transparent border-b border-neutral-800 py-3 text-kort-white focus:border-kort-blue focus:outline-none transition-colors duration-500 font-body"
                    required
                  />
                </div>
              ))}
              <div className="relative">
                <label
                  htmlFor="kmessage"
                  className={`absolute left-0 transition-all duration-300 font-mono text-xs tracking-widest uppercase ${
                    focused === "kmessage" || formState.message
                      ? "-top-5 text-kort-blue text-[10px]"
                      : "top-3 text-neutral-600"
                  }`}
                >
                  Message
                </label>
                <textarea
                  id="kmessage"
                  rows={4}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, message: e.target.value }))
                  }
                  onFocus={() => setFocused("kmessage")}
                  onBlur={() => setFocused(null)}
                  className="w-full bg-transparent border-b border-neutral-800 py-3 text-kort-white focus:border-kort-blue focus:outline-none transition-colors duration-500 font-body resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="group flex items-center gap-3 px-8 py-4 border border-neutral-700 hover:border-kort-blue hover:bg-kort-blue/5 transition-all duration-500 mt-4"
              >
                <span className="font-mono text-xs tracking-widest uppercase text-kort-white">
                  Transmit Signal
                </span>
                <Send
                  size={14}
                  className="text-neutral-500 group-hover:text-kort-blue transition-colors duration-500"
                />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Float, Stars } from "@react-three/drei";
import * as THREE from "three";
import gsap from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function KourtText() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.15) * 0.1;
    groupRef.current.rotation.x = Math.cos(t * 0.1) * 0.05;
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
        <Text
          fontSize={1.2}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.05}
          position={[0, 0.8, 0]}
        >
          ENTER MY
          <meshStandardMaterial
            color="#F5F5F0"
            emissive="#F5F5F0"
            emissiveIntensity={0.3}
          />
        </Text>
      </Float>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <Text
          fontSize={2.5}
          anchorX="center"
          anchorY="middle"
          letterSpacing={-0.02}
          position={[0, -0.8, 0]}
        >
          KOURT
          <meshStandardMaterial
            color="#FF003C"
            emissive="#FF003C"
            emissiveIntensity={1.5}
            toneMapped={false}
          />
        </Text>
      </Float>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00D4FF" />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#FF003C" />
      <Stars
        radius={50}
        depth={50}
        count={3000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />
      <KourtText />
    </>
  );
}

export function KourtSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !textRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex flex-col">
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 50 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <Scene />
        </Canvas>
      </div>

      <div className="relative z-10 flex-1 flex items-end px-6 md:px-12 pb-16 md:pb-24 pt-32">
        <div ref={textRef} className="max-w-3xl" style={{ opacity: 0 }}>
          <p className="font-mono text-xs text-kort-blue tracking-[0.3em] uppercase mb-4">
            Game Developer / Designer / Cinematic Eye
          </p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-kort-white leading-[0.95] tracking-tight mb-8">
            Reality is just
            <br />
            <span className="text-kort-blue">a suggestion</span>
          </h1>
          <p className="font-body text-neutral-400 text-lg max-w-xl leading-relaxed">
            I build worlds. Whether through code, camera, or canvas, my kreative
            practice dissolves the boundary between player and protagonist,
            viewer and voyager.
          </p>
        </div>
      </div>
    </section>
  );
}

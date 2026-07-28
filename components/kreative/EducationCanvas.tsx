"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Float } from "@react-three/drei";
import * as THREE from "three";
import gsap from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionReveal } from "@/components/shared/SectionReveal";

const educationData = [
  {
    year: "2024",
    title: "M.Sc. Creative Computing",
    school: "UAL",
    pos: [-4, 2, 0],
  },
  {
    year: "2022",
    title: "B.Eng. Software Engineering",
    school: "Imperial",
    pos: [0, 0, -2],
  },
  {
    year: "2019",
    title: "Foundation in Design",
    school: "RCA",
    pos: [4, -2, 0],
  },
];

function DiplomaArtifact({
  data,
  index,
}: {
  data: (typeof educationData)[0];
  index: number;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.2 + index;
    ref.current.position.y = data.pos[1] + Math.sin(t * 0.5 + index) * 0.2;
  });

  return (
    <group ref={ref} position={data.pos as [number, number, number]}>
      <Float speed={1.5} floatIntensity={0.4}>
        <mesh>
          <boxGeometry args={[2.2, 1.4, 0.05]} />
          <meshStandardMaterial
            color="#0a0a0a"
            metalness={0.9}
            roughness={0.1}
            emissive="#00D4FF"
            emissiveIntensity={0.1}
          />
        </mesh>
        <Text
          fontSize={0.18}
          anchorX="center"
          anchorY="middle"
          position={[0, 0.25, 0.03]}
          maxWidth={2}
        >
          {data.title}
          <meshStandardMaterial
            color="#F5F5F0"
            emissive="#F5F5F0"
            emissiveIntensity={0.2}
          />
        </Text>
        <Text
          fontSize={0.12}
          anchorX="center"
          anchorY="middle"
          position={[0, -0.1, 0.03]}
        >
          {data.school}
          <meshStandardMaterial
            color="#00D4FF"
            emissive="#00D4FF"
            emissiveIntensity={0.5}
          />
        </Text>
        <Text
          fontSize={0.1}
          anchorX="center"
          anchorY="middle"
          position={[0, -0.35, 0.03]}
        >
          {data.year}
          <meshStandardMaterial color="#666" />
        </Text>
      </Float>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 5, 5]} intensity={1} color="#00D4FF" />
      <pointLight position={[0, -5, -5]} intensity={0.5} color="#FF003C" />
      {educationData.map((edu, i) => (
        <DiplomaArtifact key={i} data={edu} index={i} />
      ))}
    </>
  );
}

export function EducationCanvas() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".edu-title",
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[80vh] py-24 md:py-32 border-t border-neutral-900"
    >
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 1.5]}>
          <Scene />
        </Canvas>
      </div>
      <div className="relative z-10 px-6 md:px-12">
        <SectionReveal>
          <span className="edu-title font-mono text-xs text-kort-blue tracking-[0.2em] uppercase mb-6 block">
            Education
          </span>
          <h2 className="edu-title font-display text-3xl md:text-5xl font-bold text-kort-white leading-tight">
            Knowledge as
            <br />
            <span className="text-neutral-600">Artifact</span>
          </h2>
        </SectionReveal>
      </div>
    </section>
  );
}

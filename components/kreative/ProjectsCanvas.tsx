"use client";

import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Line } from "@react-three/drei";
import * as THREE from "three";
import { SectionReveal } from "@/components/shared/SectionReveal";

const projects = [
  {
    title: "NEON DRIFT",
    subtitle: "Racing",
    color: "#FF003C",
    basePos: new THREE.Vector3(0, 0.2, 0),
    cameraPos: new THREE.Vector3(0, 2, 8),
    lookAt: new THREE.Vector3(1, 0, -5),
    shape: "torus",
    shapeArgs: [0.5, 0.2, 16, 32],
  },
  {
    title: "VOID WALKER",
    subtitle: "Adventure",
    color: "#00D4FF",
    basePos: new THREE.Vector3(-3.5, 0, -2),
    cameraPos: new THREE.Vector3(-9.3, 1.7, 1.8),
    lookAt: new THREE.Vector3(1.6, 0, -2),
    shape: "icosahedron",
    shapeArgs: [0.6, 0],
  },
  {
    title: "SYNTH SOULS",
    subtitle: "RPG",
    color: "#F5F5F0",
    basePos: new THREE.Vector3(3.5, 0, -2.5),
    cameraPos: new THREE.Vector3(9.3, 1, 1.5),
    lookAt: new THREE.Vector3(2.2, 0, -2.6),
    shape: "octahedron",
    shapeArgs: [0.65, 0],
  },
];

/* ─── Horizon Grid Floor with vanishing point ─── */
function HorizonGrid() {
  const lines = useMemo(() => {
    const l: [THREE.Vector3, THREE.Vector3][] = [];
    const size = 20;
    const divisions = 20;
    const step = size / divisions;
    for (let i = 0; i <= divisions; i++) {
      const x = -size / 2 + i * step;
      l.push([
        new THREE.Vector3(x, -1.5, -size / 2),
        new THREE.Vector3(x, -1.5, size / 2),
      ]);
      const z = -size / 2 + i * step;
      l.push([
        new THREE.Vector3(-size / 2, -1.5, z),
        new THREE.Vector3(size / 2, -1.5, z),
      ]);
    }
    return l;
  }, []);

  return (
    <group>
      {lines.map((line, i) => (
        <Line
          key={i}
          points={line}
          color="#00D4FF"
          lineWidth={0.5}
          transparent
          opacity={0.12}
        />
      ))}
    </group>
  );
}

/* ─── Project Artifact with unique geometry ─── */
function ProjectArtifact({
  project,
  index,
  active,
  onClick,
}: {
  project: (typeof projects)[0];
  index: number;
  active: boolean;
  onClick: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!groupRef.current || !meshRef.current) return;
    const t = state.clock.getElapsedTime();

    const targetPos = project.basePos.clone();
    if (active) {
      targetPos.z += 1.2;
      targetPos.y += 0.3;
    } else if (hovered) {
      targetPos.z += 0.3;
    }

    groupRef.current.position.lerp(targetPos, 0.06);

    const targetScale = active ? 1.4 : hovered ? 1.15 : 1;
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.08,
    );

    const rotSpeed = active ? 0.8 : 0.2;
    meshRef.current.rotation.y = t * rotSpeed + index;
    meshRef.current.rotation.x = Math.sin(t * 0.4 + index) * 0.15;

    const mat = meshRef.current.material as THREE.MeshStandardMaterial;
    const pulse = active ? 1.2 + Math.sin(t * 2) * 0.4 : hovered ? 0.6 : 0.25;
    mat.emissiveIntensity = pulse;
  });

  const renderGeometry = () => {
    switch (project.shape) {
      case "torus":
        return (
          <torusGeometry
            args={project.shapeArgs as [number, number, number, number]}
          />
        );
      case "icosahedron":
        return (
          <icosahedronGeometry args={project.shapeArgs as [number, number]} />
        );
      case "octahedron":
        return (
          <octahedronGeometry args={project.shapeArgs as [number, number]} />
        );
      default:
        return <boxGeometry args={[0.5, 0.5, 0.5]} />;
    }
  };

  return (
    <group ref={groupRef}>
      <group
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={onClick}
      >
        <mesh ref={meshRef} castShadow>
          {renderGeometry()}
          <meshStandardMaterial
            color="#0a0a0a"
            metalness={0.95}
            roughness={0.08}
            emissive={project.color}
            emissiveIntensity={0.25}
          />
        </mesh>

        <Text
          fontSize={0.18}
          anchorX="center"
          anchorY="bottom"
          position={[0, active ? 1.1 : 0.9, 0]}
          maxWidth={2.5}
        >
          {project.title}
          <meshStandardMaterial
            color={project.color}
            emissive={project.color}
            emissiveIntensity={active ? 2 : 1}
            toneMapped={false}
          />
        </Text>

        <Text
          fontSize={0.1}
          anchorX="center"
          anchorY="top"
          position={[0, active ? 0.95 : 0.75, 0]}
        >
          {project.subtitle}
          <meshStandardMaterial color="#555" />
        </Text>

        {active && (
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.6, 0]}>
            <ringGeometry args={[0.7, 0.75, 64]} />
            <meshBasicMaterial
              color={project.color}
              transparent
              opacity={0.5}
            />
          </mesh>
        )}
      </group>
    </group>
  );
}

/* ─── Cinematic Camera with Dolly ─── */
function CinematicCamera({ activeIndex }: { activeIndex: number }) {
  const targetPos = useMemo(() => {
    if (activeIndex === -1) return new THREE.Vector3(0, 2.5, 9);
    return projects[activeIndex].cameraPos;
  }, [activeIndex]);

  const targetLook = useMemo(() => {
    if (activeIndex === -1) return new THREE.Vector3(0, 0, -1);
    return projects[activeIndex].lookAt;
  }, [activeIndex]);

  const currentLook = useRef(new THREE.Vector3(0, 0, -1));

  useFrame((state) => {
    const cam = state.camera as THREE.PerspectiveCamera;

    cam.position.lerp(targetPos, 0.035);
    currentLook.current.lerp(targetLook, 0.035);
    cam.lookAt(currentLook.current);

    const targetFOV = activeIndex === -1 ? 50 : 38;
    cam.fov = THREE.MathUtils.lerp(cam.fov, targetFOV, 0.04);
    cam.updateProjectionMatrix();
  });

  return null;
}

/* ─── Connecting lines (leading lines composition) ─── */
function LeadingLines({ activeIndex }: { activeIndex: number }) {
  const lines = useMemo(() => {
    if (activeIndex === -1) return [];
    const active = projects[activeIndex];
    return projects
      .filter((_, i) => i !== activeIndex)
      .map(
        (p) =>
          [
            active.basePos.clone().add(new THREE.Vector3(0, 0, 1.2)),
            p.basePos,
          ] as [THREE.Vector3, THREE.Vector3],
      );
  }, [activeIndex]);

  if (activeIndex === -1) return null;

  return (
    <group>
      {lines.map((line, i) => (
        <Line
          key={i}
          points={line}
          color={projects[activeIndex].color}
          lineWidth={0.5}
          transparent
          opacity={0.15}
        />
      ))}
    </group>
  );
}

function Scene({
  activeIndex,
  setActiveIndex,
}: {
  activeIndex: number;
  setActiveIndex: (i: number) => void;
}) {
  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 8, 5]} intensity={0.6} color="#fff5e6" />
      <pointLight position={[0, 4, 4]} intensity={1.5} color="#00D4FF" />
      <pointLight position={[-5, 2, -3]} intensity={0.8} color="#FF003C" />
      <pointLight position={[5, 2, -3]} intensity={0.8} color="#ffffff" />

      <HorizonGrid />
      <LeadingLines activeIndex={activeIndex} />
      <CinematicCamera activeIndex={activeIndex} />

      {projects.map((proj, i) => (
        <ProjectArtifact
          key={i}
          project={proj}
          index={i}
          active={activeIndex === i}
          onClick={() => setActiveIndex(activeIndex === i ? -1 : i)}
        />
      ))}

      <fog attach="fog" args={["#050505", 6, 22]} />
    </>
  );
}

export function ProjectsCanvas() {
  const [activeIndex, setActiveIndex] = useState(-1);

  return (
    <section className="relative min-h-screen py-24 md:py-32 border-t border-neutral-900 bg-[#050505]">
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 2.5, 9], fov: 50 }}
          dpr={[1, 2]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <Scene activeIndex={activeIndex} setActiveIndex={setActiveIndex} />
        </Canvas>
      </div>

      <div className="relative z-10 px-6 md:px-12 flex flex-col h-full pointer-events-none">
        <SectionReveal>
          <span className="font-mono text-xs text-kort-blue tracking-[0.2em] uppercase mb-6 block">
            Projects
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-kort-white leading-tight mb-4">
            Worlds I&apos;ve
            <br />
            <span className="text-neutral-600">Built</span>
          </h2>
          <p className="text-neutral-500 max-w-md mb-12 text-sm">
            Click an artifact to focus. The camera dollies to each world&apos;s
            unique perspective.
          </p>
        </SectionReveal>

        <div className="flex gap-3 pointer-events-auto mt-auto pt-[60vh]">
          <button
            onClick={() => setActiveIndex(-1)}
            className={`px-5 py-3 border font-mono text-xs tracking-widest uppercase transition-all duration-500 ${
              activeIndex === -1
                ? "border-kort-blue text-kort-blue bg-kort-blue/10"
                : "border-neutral-800 text-neutral-600 hover:border-neutral-600"
            }`}
          >
            Overview
          </button>
          {projects.map((proj, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`px-5 py-3 border font-mono text-xs tracking-widest uppercase transition-all duration-500 ${
                activeIndex === i
                  ? "border-kort-blue text-kort-blue bg-kort-blue/10"
                  : "border-neutral-800 text-neutral-600 hover:border-neutral-600"
              }`}
            >
              {proj.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useEffect, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Grid } from "@react-three/drei";
import * as THREE from "three";
import gsap from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";

const chains = [
  {
    id: "music",
    name: "Music",
    items: [
      { id: "knight", label: "Knight", geo: "dodecahedron", args: [0.9, 0] },
      {
        id: "vinyl",
        label: "Vinyl Record",
        geo: "cylinder",
        args: [1.1, 1.1, 0.06, 64],
      },
      {
        id: "walkman",
        label: "Sony Walkman",
        geo: "box",
        args: [1.0, 0.6, 0.2],
      },
      {
        id: "airpods",
        label: "AirPods",
        geo: "capsule",
        args: [0.2, 0.6, 4, 16],
      },
    ],
    accent: "#00D4FF",
  },
  {
    id: "gaming",
    name: "Gaming",
    items: [
      { id: "knight", label: "Knight", geo: "dodecahedron", args: [0.9, 0] },
      {
        id: "ps2",
        label: "PS2 Controller",
        geo: "box",
        args: [1.3, 0.75, 0.45],
      },
      { id: "psp", label: "PSP", geo: "box", args: [1.2, 0.65, 0.15] },
      {
        id: "ps5",
        label: "PS5 Controller",
        geo: "box",
        args: [1.25, 0.7, 0.4],
      },
    ],
    accent: "#FF003C",
  },
  {
    id: "creative",
    name: "Creative Tech",
    items: [
      { id: "knight", label: "Knight", geo: "dodecahedron", args: [0.9, 0] },
      { id: "camera", label: "Camera", geo: "box", args: [1.0, 0.65, 0.35] },
      { id: "crt", label: "CRT Monitor", geo: "box", args: [1.2, 0.9, 0.55] },
      { id: "pc", label: "Modern PC Setup", geo: "box", args: [0.5, 1.1, 0.5] },
    ],
    accent: "#F5F5F0",
  },
  {
    id: "sports",
    name: "Sports & Strategy",
    items: [
      { id: "knight", label: "Knight", geo: "dodecahedron", args: [0.9, 0] },
      {
        id: "basketball",
        label: "Basketball",
        geo: "sphere",
        args: [0.75, 64, 64],
      },
      {
        id: "pawn",
        label: "Chess Pawn",
        geo: "cylinder",
        args: [0.2, 0.5, 1.1, 32],
      },
      {
        id: "promotion",
        label: "Promotion Pieces",
        geo: "octahedron",
        args: [0.85, 0],
      },
    ],
    accent: "#FFD700",
  },
];

/* ─── Studio Lighting Rig ─── */
function StudioLighting({ accent }: { accent: string }) {
  return (
    <>
      {/* Key light - warm, from upper right */}
      <spotLight
        position={[4, 6, 4]}
        intensity={80}
        color="#fff5e6"
        angle={0.4}
        penumbra={0.8}
        castShadow
      />
      {/* Fill light - cool, from left */}
      <spotLight
        position={[-5, 3, 2]}
        intensity={40}
        color="#e6f0ff"
        angle={0.5}
        penumbra={1}
      />
      {/* Rim light 1 - accent color from behind */}
      <pointLight
        position={[0, 2, -4]}
        intensity={30}
        color={accent}
        distance={10}
      />
      {/* Rim light 2 - cyan from below for grid reflection */}
      <pointLight
        position={[0, -2, 3]}
        intensity={20}
        color="#00D4FF"
        distance={8}
      />
      {/* Top highlight */}
      <pointLight
        position={[0, 5, 0]}
        intensity={15}
        color="#ffffff"
        distance={10}
      />
      {/* Ambient base */}
      <ambientLight intensity={0.3} />
    </>
  );
}

/* ─── Chrome Artifact with Drag-to-Spin ─── */
function Artifact({
  item,
  accent,
}: {
  item: (typeof chains)[0]["items"][0];
  accent: string;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [dragging, setDragging] = useState(false);
  const lastX = useRef(0);
  const rotVel = useRef(0.002);

  useFrame((state) => {
    if (!groupRef.current) return;

    if (dragging) {
      const delta = state.pointer.x - lastX.current;
      rotVel.current = delta * 0.3;
      groupRef.current.rotation.y += delta * 0.3;
      lastX.current = state.pointer.x;
    } else {
      rotVel.current *= 0.95;
      groupRef.current.rotation.y += rotVel.current;
    }

    const t = state.clock.getElapsedTime();
    groupRef.current.position.y = Math.sin(t * 0.6) * 0.08;
  });

  const renderGeometry = () => {
    switch (item.geo) {
      case "dodecahedron":
        return <dodecahedronGeometry args={item.args as [number, number]} />;
      case "cylinder":
        return (
          <cylinderGeometry
            args={item.args as [number, number, number, number]}
          />
        );
      case "box":
        return <boxGeometry args={item.args as [number, number, number]} />;
      case "sphere":
        return <sphereGeometry args={item.args as [number, number, number]} />;
      case "octahedron":
        return <octahedronGeometry args={item.args as [number, number]} />;
      case "capsule":
        return (
          <capsuleGeometry
            args={item.args as [number, number, number, number]}
          />
        );
      default:
        return <boxGeometry args={[0.8, 0.8, 0.8]} />;
    }
  };

  return (
    <group
      ref={groupRef}
      onPointerDown={(e) => {
        e.stopPropagation();
        setDragging(true);
        lastX.current = e.pointer.x;
      }}
      onPointerUp={() => setDragging(false)}
      onPointerOut={() => setDragging(false)}
    >
      <mesh castShadow receiveShadow>
        {renderGeometry()}
        <meshPhysicalMaterial
          color="#e8e8e8"
          metalness={1.0}
          roughness={0.05}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
          reflectivity={1.0}
          envMapIntensity={2.0}
        />
      </mesh>
      {/* Inner glow core */}
      <mesh scale={0.6}>
        {renderGeometry()}
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.4}
          transparent
          opacity={0.15}
        />
      </mesh>
    </group>
  );
}

function Scene({
  item,
  accent,
}: {
  item: (typeof chains)[0]["items"][0];
  accent: string;
}) {
  return (
    <>
      <StudioLighting accent={accent} />
      <Artifact item={item} accent={accent} />
      <ContactShadows
        position={[0, -1.95, 0]}
        opacity={0.6}
        scale={12}
        blur={2.5}
        far={5}
        color="#000"
      />
      <Grid
        position={[0, -2, 0]}
        args={[30, 30]}
        cellSize={0.6}
        cellThickness={0.6}
        cellColor="#00D4FF"
        sectionSize={3.6}
        sectionThickness={1.2}
        sectionColor="#00D4FF"
        fadeDistance={18}
        fadeStrength={1.2}
        infiniteGrid
      />
      <fog attach="fog" args={["#000000", 10, 30]} />
    </>
  );
}

export function InterestsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [chainIndex, setChainIndex] = useState(0);
  const [itemIndex, setItemIndex] = useState(0);

  const currentChain = chains[chainIndex];
  const currentItem = currentChain.items[itemIndex];

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".interests-ui",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const nextItem = () =>
    setItemIndex((p) => (p + 1) % currentChain.items.length);
  const prevItem = () =>
    setItemIndex(
      (p) => (p - 1 + currentChain.items.length) % currentChain.items.length,
    );
  const nextChain = () => {
    setChainIndex((p) => (p + 1) % chains.length);
    setItemIndex(0);
  };
  const prevChain = () => {
    setChainIndex((p) => (p - 1 + chains.length) % chains.length);
    setItemIndex(0);
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 border-t border-neutral-900 bg-black overflow-hidden"
    >
      <div className="interests-ui px-6 md:px-12 mb-8">
        <span className="font-mono text-xs text-kort-blue tracking-[0.2em] uppercase mb-6 block">
          Interests
        </span>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-kort-white leading-tight mb-12">
          Objects of
          <br />
          <span className="text-neutral-600">Obsession</span>
        </h2>
      </div>

      <div className="relative h-[65vh] md:h-[75vh]">
        <Canvas
          shadows
          camera={{ position: [0, 0.3, 4.5], fov: 35 }}
          dpr={[1, 2]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          style={{ background: "transparent", position: "absolute", inset: 0 }}
        >
          <Scene item={currentItem} accent={currentChain.accent} />
        </Canvas>

        <div className="absolute inset-0 pointer-events-none flex flex-col justify-between py-6 px-6 md:px-12">
          <div className="flex justify-between items-start pointer-events-auto">
            <button
              onClick={prevChain}
              className="p-3 border border-neutral-800 hover:border-kort-blue hover:text-kort-blue text-neutral-600 transition-all duration-300 bg-black/60 backdrop-blur-sm"
              aria-label="Previous chain"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="text-center bg-black/60 backdrop-blur-sm px-6 py-3 border border-neutral-800">
              <span className="font-mono text-xs text-kort-blue tracking-widest uppercase block mb-1">
                Chain {chainIndex + 1} / {chains.length}
              </span>
              <span className="font-display text-xl font-bold text-kort-white">
                {currentChain.name}
              </span>
            </div>
            <button
              onClick={nextChain}
              className="p-3 border border-neutral-800 hover:border-kort-blue hover:text-kort-blue text-neutral-600 transition-all duration-300 bg-black/60 backdrop-blur-sm"
              aria-label="Next chain"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="flex flex-col items-center gap-4 pointer-events-auto">
            <span className="font-display text-2xl font-bold text-kort-white bg-black/60 backdrop-blur-sm px-6 py-2 border border-neutral-800">
              {currentItem.label}
            </span>
            <div className="flex items-center gap-4 bg-black/60 backdrop-blur-sm px-6 py-3 border border-neutral-800">
              <button
                onClick={prevItem}
                className="px-4 py-2 border border-neutral-700 hover:border-kort-blue hover:text-kort-blue text-neutral-600 font-mono text-xs tracking-widest uppercase transition-all duration-300"
              >
                Prev
              </button>
              <div className="flex gap-2">
                {currentChain.items.map((_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === itemIndex
                        ? "bg-kort-blue scale-125"
                        : "bg-neutral-700"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={nextItem}
                className="px-4 py-2 border border-neutral-700 hover:border-kort-blue hover:text-kort-blue text-neutral-600 font-mono text-xs tracking-widest uppercase transition-all duration-300"
              >
                Next
              </button>
            </div>
            <span className="font-mono text-[10px] text-neutral-500 tracking-widest bg-black/60 px-3 py-1">
              Drag to rotate
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Grid, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { SectionReveal } from "@/components/shared/SectionReveal";

const tools = [
  {
    name: "Unity",
    color: "#F5F5F0",
    radius: 2.8,
    speed: 0.35,
    yOffset: 0.8,
    geo: "cube",
    size: 0.45,
  },
  {
    name: "Unreal",
    color: "#F5F5F0",
    radius: 3.4,
    speed: 0.22,
    yOffset: -0.5,
    geo: "cone",
    size: 0.5,
  },
  {
    name: "Blender",
    color: "#FF003C",
    radius: 2.2,
    speed: 0.5,
    yOffset: 1.1,
    geo: "torus",
    size: 0.38,
  },
  {
    name: "Houdini",
    color: "#00D4FF",
    radius: 3.8,
    speed: 0.18,
    yOffset: -0.9,
    geo: "dodecahedron",
    size: 0.4,
  },
  {
    name: "After Effects",
    color: "#00D4FF",
    radius: 3.0,
    speed: 0.3,
    yOffset: 0.3,
    geo: "octahedron",
    size: 0.48,
  },
  {
    name: "DaVinci",
    color: "#FF003C",
    radius: 1.8,
    speed: 0.65,
    yOffset: -0.3,
    geo: "icosahedron",
    size: 0.35,
  },
];

const connections = [
  [0, 2],
  [1, 3],
  [4, 5],
  [0, 1],
  [2, 4],
  [3, 5],
];

/* ─── Central Pulsing Core ─── */
function CentralCore() {
  const ref = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current || !innerRef.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.4;
    ref.current.rotation.z = t * 0.2;
    const pulse = 1 + Math.sin(t * 1.8) * 0.2;
    ref.current.scale.setScalar(pulse);
    innerRef.current.rotation.y = -t * 0.6;
    innerRef.current.scale.setScalar(0.6 + Math.sin(t * 2.5) * 0.1);
  });

  return (
    <group>
      <mesh ref={ref}>
        <icosahedronGeometry args={[0.35, 1]} />
        <meshStandardMaterial
          color="#111"
          emissive="#00D4FF"
          emissiveIntensity={2}
          wireframe
        />
      </mesh>
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial
          color="#00D4FF"
          emissive="#00D4FF"
          emissiveIntensity={3}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/* ─── Glowing Connection Lines ─── */
function ConnectionLines({ hoveredIndex }: { hoveredIndex: number | null }) {
  const lineRefs = useRef<(THREE.Mesh | null)[]>([]);

  const lines = useMemo(() => {
    return connections.map(([a, b]) => {
      const toolA = tools[a];
      const toolB = tools[b];
      const start = new THREE.Vector3(
        Math.cos((a * Math.PI * 2) / tools.length) * toolA.radius,
        toolA.yOffset,
        Math.sin((a * Math.PI * 2) / tools.length) * toolA.radius,
      );
      const end = new THREE.Vector3(
        Math.cos((b * Math.PI * 2) / tools.length) * toolB.radius,
        toolB.yOffset,
        Math.sin((b * Math.PI * 2) / tools.length) * toolB.radius,
      );
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      return { start, end, mid, dist, a, b };
    });
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    lineRefs.current.forEach((ref, i) => {
      if (!ref) return;
      const line = lines[i];
      const isActive =
        hoveredIndex !== null &&
        (hoveredIndex === line.a || hoveredIndex === line.b);
      const mat = ref.material as THREE.MeshBasicMaterial;
      mat.opacity = isActive ? 0.7 + Math.sin(t * 3) * 0.3 : 0.08;
      mat.color.set(isActive ? tools[hoveredIndex!].color : "#333");
    });
  });

  return (
    <group>
      {lines.map((line, i) => (
        <mesh
          key={i}
          ref={(el) => {
            lineRefs.current[i] = el;
          }}
          position={line.mid}
          lookAt={line.end}
        >
          <cylinderGeometry args={[0.015, 0.015, line.dist, 8]} />
          <meshBasicMaterial color="#333" transparent opacity={0.08} />
        </mesh>
      ))}
    </group>
  );
}

/* ─── Orbital Tool with Chrome Material ─── */
function OrbitalTool({
  tool,
  index,
  hovered,
  onHover,
  onLeave,
}: {
  tool: (typeof tools)[0];
  index: number;
  hovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const angleRef = useRef((index * Math.PI * 2) / tools.length);

  useFrame((state) => {
    if (!groupRef.current || !meshRef.current) return;
    const t = state.clock.getElapsedTime();

    angleRef.current += tool.speed * 0.004;
    const x = Math.cos(angleRef.current) * tool.radius;
    const z = Math.sin(angleRef.current) * tool.radius;
    const y = tool.yOffset + Math.sin(t * 0.4 + index * 1.5) * 0.15;

    const targetZ = hovered ? z + 2 : z;
    const targetY = hovered ? y + 0.6 : y;
    const targetScale = hovered ? 1.5 : 1;

    groupRef.current.position.x = x;
    groupRef.current.position.z = targetZ;
    groupRef.current.position.y = targetY;
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.08,
    );

    meshRef.current.rotation.x = t * 0.25 + index;
    meshRef.current.rotation.y = t * 0.4 + index;

    const mat = meshRef.current.material as THREE.MeshPhysicalMaterial;
    mat.emissiveIntensity = hovered
      ? 2.5
      : 0.4 + Math.sin(t * 1.5 + index) * 0.2;
  });

  const renderGeometry = () => {
    switch (tool.geo) {
      case "cube":
        return <boxGeometry args={[tool.size, tool.size, tool.size]} />;
      case "cone":
        return <coneGeometry args={[tool.size * 0.55, tool.size * 1.2, 5]} />;
      case "torus":
        return (
          <torusGeometry args={[tool.size * 0.5, tool.size * 0.18, 12, 32]} />
        );
      case "dodecahedron":
        return <dodecahedronGeometry args={[tool.size, 0]} />;
      case "octahedron":
        return <octahedronGeometry args={[tool.size, 0]} />;
      case "icosahedron":
        return <icosahedronGeometry args={[tool.size, 0]} />;
      default:
        return <boxGeometry args={[0.3, 0.3, 0.3]} />;
    }
  };

  return (
    <group ref={groupRef}>
      <group onPointerOver={onHover} onPointerOut={onLeave}>
        <mesh ref={meshRef} castShadow>
          {renderGeometry()}
          <meshPhysicalMaterial
            color="#1a1a1a"
            metalness={0.95}
            roughness={0.08}
            clearcoat={0.8}
            clearcoatRoughness={0.1}
            emissive={tool.color}
            emissiveIntensity={0.4}
          />
        </mesh>
        <Text
          fontSize={0.14}
          anchorX="center"
          anchorY="middle"
          position={[0, -tool.size - 0.35, 0]}
        >
          {tool.name}
          <meshStandardMaterial
            color={hovered ? tool.color : "#555"}
            emissive={hovered ? tool.color : "#000"}
            emissiveIntensity={hovered ? 1 : 0}
          />
        </Text>
      </group>
    </group>
  );
}

/* ─── Reflective Floor ─── */
function ReflectiveFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]} receiveShadow>
      <planeGeometry args={[40, 40]} />
      <meshPhysicalMaterial
        color="#050505"
        metalness={0.8}
        roughness={0.2}
        clearcoat={0.5}
      />
    </mesh>
  );
}

function Scene() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * 0.03;
    state.camera.position.x = Math.sin(t) * 0.8;
    state.camera.position.z = 7 + Math.cos(t) * 0.5;
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.2} />
      <spotLight
        position={[6, 8, 4]}
        intensity={100}
        color="#fff5e6"
        angle={0.5}
        penumbra={0.8}
        castShadow
      />
      <spotLight
        position={[-6, 5, 2]}
        intensity={60}
        color="#00D4FF"
        angle={0.6}
        penumbra={1}
      />
      <pointLight
        position={[0, 3, -4]}
        intensity={30}
        color="#FF003C"
        distance={12}
      />
      <pointLight
        position={[-4, -2, 4]}
        intensity={20}
        color="#00D4FF"
        distance={10}
      />

      <CentralCore />
      <ConnectionLines hoveredIndex={hoveredIndex} />
      <ReflectiveFloor />
      <ContactShadows
        position={[0, -2.48, 0]}
        opacity={0.5}
        scale={20}
        blur={2}
        far={6}
        color="#000"
      />

      {tools.map((tool, i) => (
        <OrbitalTool
          key={i}
          tool={tool}
          index={i}
          hovered={hoveredIndex === i}
          onHover={() => setHoveredIndex(i)}
          onLeave={() => setHoveredIndex(null)}
        />
      ))}

      <Grid
        position={[0, -2.49, 0]}
        args={[40, 40]}
        cellSize={1}
        cellThickness={0.3}
        cellColor="#00D4FF"
        sectionSize={5}
        sectionThickness={0.8}
        sectionColor="#00D4FF"
        fadeDistance={25}
        fadeStrength={1.5}
        infiniteGrid
      />

      <fog attach="fog" args={["#050505", 10, 28]} />
    </>
  );
}

export function TechStackCanvas() {
  return (
    <section className="relative min-h-screen py-24 md:py-32 border-t border-neutral-900">
      <div className="absolute inset-0 z-0">
        <Canvas
          shadows
          camera={{ position: [0, 1, 7], fov: 48 }}
          dpr={[1, 2]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <Scene />
        </Canvas>
      </div>

      <div className="relative z-10 px-6 md:px-12 pointer-events-none">
        <SectionReveal>
          <span className="font-mono text-xs text-kort-blue tracking-[0.2em] uppercase mb-6 block">
            Software
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-kort-white leading-tight mb-4">
            Digital
            <br />
            <span className="text-neutral-600">Arsenal</span>
          </h2>
          <p className="text-neutral-500 max-w-md text-sm">
            An orbital constellation of tools. Hover to trace connections.
          </p>
        </SectionReveal>
      </div>
    </section>
  );
}

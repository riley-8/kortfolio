"use client";

import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MacGuffinSceneProps {
  scrollProgress: number;
  hoveredBracket?: "red" | "blue" | null;
}

/* ─── Orbiting Data Particles ─── */
function OrbitingParticle({
  index,
  opacity,
  radius = 1.6,
  color = "#777",
}: {
  index: number;
  opacity: number;
  radius?: number;
  color?: string;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const r = radius + index * 0.35;
  const speed = 0.4 + index * 0.25;
  const offset = (index * Math.PI * 2) / 3;

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime() * speed + offset;
    ref.current.position.x = Math.cos(t) * r;
    ref.current.position.z = Math.sin(t) * r;
    ref.current.position.y = Math.sin(t * 2.3) * 0.25;
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.035, 12, 12]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.2}
        transparent
        opacity={opacity}
      />
    </mesh>
  );
}

/* ─── Central Mystery Object ─── */
function MacGuffinArtifact({
  scrollProgress,
  hovered,
  reducedMotion,
}: {
  scrollProgress: number;
  hovered: boolean;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!groupRef.current || !innerRef.current || !wireRef.current) return;
    if (reducedMotion) return;

    const t = state.clock.getElapsedTime();
    const speed = hovered ? 2.2 : 0.6;

    groupRef.current.rotation.y = t * 0.12 * speed;
    groupRef.current.rotation.x = Math.sin(t * 0.08) * 0.08;
    groupRef.current.position.y = Math.sin(t * 0.7) * 0.12;

    const pulse = 1 + Math.sin(t * 1.8) * 0.06;
    innerRef.current.scale.setScalar(pulse);

    wireRef.current.rotation.y = -t * 0.15 * speed;
    wireRef.current.rotation.z = t * 0.04;
  });

  const macScale = Math.max(0, 1 - scrollProgress * 2.8);
  const macOpacity = Math.max(0, 1 - scrollProgress * 3.5);

  if (macScale <= 0.01) return null;

  return (
    <group ref={groupRef} scale={macScale}>
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.25, 1]} />
        <meshBasicMaterial
          color="#3a3a3a"
          wireframe
          transparent
          opacity={macOpacity * 0.5}
        />
      </mesh>

      <mesh ref={innerRef}>
        <torusKnotGeometry args={[0.52, 0.2, 128, 16]} />
        <meshStandardMaterial
          color="#141414"
          metalness={0.95}
          roughness={0.12}
          emissive="#1f1f1f"
          emissiveIntensity={0.4}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.28, 32, 32]} />
        <meshStandardMaterial
          color="#e0e0e0"
          emissive="#ffffff"
          emissiveIntensity={reducedMotion ? 1 : 2.5}
          toneMapped={false}
        />
      </mesh>

      {[0, 1, 2].map((i) => (
        <OrbitingParticle key={i} index={i} opacity={macOpacity} />
      ))}
    </group>
  );
}

/* ─── Bracket MacGuffin: draggable 3D artifact with </> inside ─── */
function BracketMacGuffin({
  scrollProgress,
  color,
  text,
  hovered,
  reducedMotion,
  side,
}: {
  scrollProgress: number;
  color: string;
  text: string;
  hovered: boolean;
  reducedMotion: boolean;
  side: "left" | "right";
}) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const isDragging = useRef(false);
  const lastPointerX = useRef(0);
  const rotationVelocity = useRef(side === "left" ? 0.005 : -0.005);

  const { opacity, spacing } = useMemo(() => {
    if (scrollProgress < 0.18) return { opacity: 0, spacing: 0 };
    return {
      opacity: Math.min(1, (scrollProgress - 0.18) * 2),
      spacing: (scrollProgress - 0.18) * 3.5,
    };
  }, [scrollProgress]);

  useFrame((state) => {
    if (
      !groupRef.current ||
      !innerRef.current ||
      !wireRef.current ||
      !coreRef.current
    )
      return;

    const t = state.clock.getElapsedTime();

    /* Drag-to-spin interaction */
    if (isDragging.current) {
      const delta = state.pointer.x - lastPointerX.current;
      rotationVelocity.current += delta * 0.25;
      lastPointerX.current = state.pointer.x;
    } else if (!reducedMotion) {
      rotationVelocity.current *= 0.96; // inertia
      rotationVelocity.current += (side === "left" ? 1 : -1) * 0.0008; // auto-spin
    }

    groupRef.current.rotation.y += rotationVelocity.current;

    /* Slow color pulsation */
    if (!reducedMotion) {
      const pulse = 1 + Math.sin(t * 1.5) * 0.08;
      innerRef.current.scale.setScalar(pulse);

      const emissivePulse = hovered
        ? 2.8 + Math.sin(t * 2.2) * 0.6
        : 1.4 + Math.sin(t * 2.2) * 0.4;

      (
        coreRef.current.material as THREE.MeshStandardMaterial
      ).emissiveIntensity = emissivePulse;
      (
        innerRef.current.material as THREE.MeshStandardMaterial
      ).emissiveIntensity = emissivePulse * 0.5;
    }

    /* Gentle float */
    groupRef.current.position.y =
      Math.sin(t * 0.6 + (side === "left" ? 0 : 1.5)) * 0.08;
  });

  if (opacity <= 0) return null;

  const xPos = side === "left" ? -spacing : spacing;

  return (
    <group ref={groupRef} position={[xPos, 0, 0]} scale={opacity}>
      <group
        onPointerDown={(e) => {
          e.stopPropagation();
          isDragging.current = true;
          lastPointerX.current = e.pointer.x;
        }}
        onPointerUp={() => {
          isDragging.current = false;
        }}
        onPointerOut={() => {
          isDragging.current = false;
        }}
      >
        {/* Outer structural wireframe */}
        <mesh ref={wireRef}>
          <icosahedronGeometry args={[1.25, 1]} />
          <meshBasicMaterial
            color={color}
            wireframe
            transparent
            opacity={opacity * 0.5}
          />
        </mesh>

        {/* Inner torus knot — tinted */}
        <mesh ref={innerRef}>
          <torusKnotGeometry args={[0.52, 0.2, 128, 16]} />
          <meshStandardMaterial
            color={color}
            metalness={0.95}
            roughness={0.12}
            emissive={color}
            emissiveIntensity={0.6}
            transparent
            opacity={opacity}
          />
        </mesh>

        {/* Core — pulses with color */}
        <mesh ref={coreRef}>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshStandardMaterial
            color="#e0e0e0"
            emissive={color}
            emissiveIntensity={reducedMotion ? 1 : 2.5}
            toneMapped={false}
            transparent
            opacity={opacity}
          />
        </mesh>

        {/* Bracket text floating inside */}
        <Text
          fontSize={0.7}
          anchorX="center"
          anchorY="middle"
          position={[0, 0, 0.5]}
        >
          {text}
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 5 : 3}
            toneMapped={false}
            transparent
            opacity={opacity}
          />
        </Text>

        {/* Tinted orbiting particles */}
        {[0, 1, 2].map((i) => (
          <OrbitingParticle key={i} index={i} opacity={opacity} color={color} />
        ))}
      </group>
    </group>
  );
}

/* ─── Camera Character ─── */
function CameraRig({ scrollProgress }: { scrollProgress: number }) {
  useFrame((state) => {
    const targetZ = 5 - scrollProgress * 1.8;
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetZ,
      0.04,
    );
  });
  return null;
}

/* ─── Scene Composition ─── */
function Scene({
  scrollProgress,
  hoveredBracket,
}: {
  scrollProgress: number;
  hoveredBracket?: "red" | "blue" | null;
}) {
  const [hovered, setHovered] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <>
      <CameraRig scrollProgress={scrollProgress} />

      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 8, 5]} intensity={0.8} color="#fff5e6" />
      <pointLight position={[-8, 4, -5]} intensity={0.4} color="#e6f0ff" />
      <pointLight position={[0, -5, 2]} intensity={0.2} color="#ffeedd" />

      {/* Original central MacGuffin */}
      <group
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <MacGuffinArtifact
          scrollProgress={scrollProgress}
          hovered={hovered}
          reducedMotion={reducedMotion}
        />
      </group>

      {/* Left Bracket MacGuffin — Red */}
      <BracketMacGuffin
        scrollProgress={scrollProgress}
        color="#FF003C"
        text="</"
        hovered={hoveredBracket === "red"}
        reducedMotion={reducedMotion}
        side="left"
      />

      {/* Right Bracket MacGuffin — Blue */}
      <BracketMacGuffin
        scrollProgress={scrollProgress}
        color="#00D4FF"
        text="/>"
        hovered={hoveredBracket === "blue"}
        reducedMotion={reducedMotion}
        side="right"
      />

      <ContactShadows
        position={[0, -2.2, 0]}
        opacity={0.35}
        scale={12}
        blur={2.5}
        far={5}
        color="#000"
      />
    </>
  );
}

/* ─── Exported Canvas Wrapper ─── */
export function MacGuffinScene({
  scrollProgress,
  hoveredBracket,
}: MacGuffinSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 42, near: 0.1, far: 50 }}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ background: "transparent", position: "absolute", inset: 0 }}
    >
      <spotLight position={[-3, 4, 6]} intensity={10} />
      <Scene scrollProgress={scrollProgress} hoveredBracket={hoveredBracket} />
    </Canvas>
  );
}

"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";

function ArchitecturalSculpture() {
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const root = rootRef.current;
    if (root) {
      // Smooth pointer-responsive parallax
      const targetX = state.pointer.y * 0.22;
      const targetY = state.pointer.x * 0.35;
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, targetX, dt * 3);
      root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, targetY, dt * 3);
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.14;
      outerRingRef.current.rotation.x += dt * 0.07;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.y -= dt * 0.2;
      innerRingRef.current.rotation.z -= dt * 0.08;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.22;
      coreRef.current.rotation.x += dt * 0.11;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Matte Obsidian Architectural Frame Pillars */}
      <group rotation={[0.35, 0.45, 0.15]}>
        <mesh position={[0, 0, 0]}>
          <octahedronGeometry args={[1.25, 0]} />
          <meshStandardMaterial color="#141418" roughness={0.48} metalness={0.35} />
        </mesh>

        {/* Gold Wireframe Structural Cage */}
        <mesh scale={1.28}>
          <octahedronGeometry args={[1.05, 0]} />
          <meshStandardMaterial
            color="#C9A24D"
            metalness={0.92}
            roughness={0.22}
            wireframe
          />
        </mesh>
      </group>

      {/* Brushed Gold Precision Rings */}
      <mesh ref={outerRingRef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[1.78, 0.024, 16, 96]} />
        <meshStandardMaterial color="#C9A24D" metalness={0.94} roughness={0.2} />
      </mesh>

      <mesh ref={innerRingRef} rotation={[-Math.PI / 4, 0.6, 0.3]}>
        <torusGeometry args={[1.48, 0.018, 16, 84]} />
        <meshStandardMaterial color="#E5C883" metalness={0.9} roughness={0.25} />
      </mesh>

      {/* Inner Champagne Gold Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#E5C883"
          metalness={0.96}
          roughness={0.16}
          emissive="#4a3812"
          emissiveIntensity={0.35}
        />
      </mesh>
    </group>
  );
}

function GoldParticleField({ count = 160 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    // Deterministic Fibonacci-like spiral distribution (no impure Math.random in render)
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const phi = Math.acos(1 - 2 * t);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.3 + (i % 7) * 0.24;
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.78;
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += Math.min(delta, 0.05) * 0.045;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#E5C883"
        size={0.032}
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function HeroSculptureCanvas({ active }: { active: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0.2, 5.2], fov: 42 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 4]} intensity={2.2} color="#FFF3D6" />
      <directionalLight position={[-4, -3, 2]} intensity={0.9} color="#C9A24D" />
      <pointLight position={[0, 2, 3]} intensity={1.4} color="#E5C883" />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#F5E1AF"
          position={[3, 3, 4]}
          scale={[6, 2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#C9A24D"
          position={[-4, -2, 2]}
          scale={[4, 2, 1]}
        />
      </Environment>

      <ArchitecturalSculpture />
      <GoldParticleField count={160} />
    </Canvas>
  );
}

"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { useAdaptiveMotion } from "@/hooks/useAdaptiveMotion";

interface SkillsSceneProps {
  accentColor: string;
}

function OrbitingConstellation({ accentColor }: SkillsSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.28,
        dt * 2.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.2,
        dt * 2.5
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.22;
      coreRef.current.rotation.x += dt * 0.14;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.18;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.14;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
      <group ref={groupRef} position={[0, 0, 0]}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshBasicMaterial
            color={accentColor}
            wireframe
            transparent
            opacity={0.14}
          />
        </mesh>

        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[2.35, 0.012, 12, 96]} />
          <meshBasicMaterial color={accentColor} transparent opacity={0.28} />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.5, 0]}>
          <torusGeometry args={[2.85, 0.01, 12, 96]} />
          <meshBasicMaterial color="#FFC857" transparent opacity={0.18} />
        </mesh>
      </group>
    </Float>
  );
}

export function SkillsScene({ accentColor }: SkillsSceneProps) {
  const { isMobile, prefersReducedMotion } = useAdaptiveMotion();

  // Reduce 3D complexity on mobile and disable under reduced motion
  if (isMobile || prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-65"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <OrbitingConstellation accentColor={accentColor} />
      </Canvas>
    </div>
  );
}

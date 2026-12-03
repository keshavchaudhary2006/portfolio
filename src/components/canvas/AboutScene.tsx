"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useAdaptiveMotion } from "@/hooks/useAdaptiveMotion";
import { WebGLBoundary } from "@/components/canvas/WebGLBoundary";

function FloatingPolyhedra({
  isMobile,
  prefersReducedMotion,
}: {
  isMobile: boolean;
  prefersReducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const octaRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (prefersReducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current && !isMobile) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.35,
        dt * 3
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.25,
        dt * 3
      );
    }

    if (octaRef.current) {
      octaRef.current.rotation.y += dt * 0.45;
      octaRef.current.rotation.z += dt * 0.2;
    }

    if (wireRef.current) {
      wireRef.current.rotation.y -= dt * 0.3;
      wireRef.current.rotation.x += dt * 0.22;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.4;
      ringRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.12;
    }
  });

  return (
    <Float
      speed={prefersReducedMotion ? 0 : 1.8}
      rotationIntensity={prefersReducedMotion ? 0 : 0.35}
      floatIntensity={prefersReducedMotion ? 0 : 0.6}
    >
      <group ref={groupRef} scale={isMobile ? 0.85 : 1}>
        <mesh ref={octaRef}>
          <octahedronGeometry args={[1.05, 0]} />
          <meshStandardMaterial
            color="#3d2d0a"
            emissive="#8a5a00"
            emissiveIntensity={0.62}
            metalness={0.94}
            roughness={0.14}
          />
        </mesh>

        <mesh ref={wireRef} scale={1.38}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color="#FFC857"
            emissive="#FFC857"
            emissiveIntensity={0.8}
            wireframe
            transparent
            opacity={0.34}
          />
        </mesh>

        <mesh ref={ringRef} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.75, 0.018, 12, isMobile ? 64 : 100]} />
          <meshStandardMaterial
            color="#FFD43B"
            emissive="#FFD43B"
            emissiveIntensity={1.45}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Float>
  );
}

export function AboutScene() {
  const { isMobile, prefersReducedMotion } = useAdaptiveMotion();

  return (
    <div className="relative h-full w-full min-h-[260px]">
      <WebGLBoundary>
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0, 5.2], fov: 44 }}
          gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.48} color="#FFF8E7" />
          <directionalLight position={[3, 5, 4]} intensity={1.6} color="#FFF8E7" />
          <pointLight position={[4, 4, 4]} intensity={35} color="#FFD43B" distance={14} />
          <pointLight position={[-4, -3, 3]} intensity={30} color="#F5B82E" distance={14} />
          {!prefersReducedMotion && (
            <Sparkles
              count={isMobile ? 16 : 36}
              scale={[5, 4, 4]}
              size={1.5}
              speed={0.3}
              opacity={0.5}
              color="#FFD43B"
            />
          )}
          <FloatingPolyhedra
            isMobile={isMobile}
            prefersReducedMotion={prefersReducedMotion}
          />
        </Canvas>
      </WebGLBoundary>
    </div>
  );
}

"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useAdaptiveMotion } from "@/hooks/useAdaptiveMotion";
import { WebGLBoundary } from "@/components/canvas/WebGLBoundary";

interface AssemblyProps {
  isMobile: boolean;
  prefersReducedMotion: boolean;
}

function MetallicOrbAssembly({ isMobile, prefersReducedMotion }: AssemblyProps) {
  const groupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const goldRingRef = useRef<THREE.Mesh>(null);
  const amberRingRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);

  const [hovered, setHovered] = useState(false);
  const impulseRef = useRef(0);

  const basePos: [number, number, number] = isMobile
    ? [0, 0.35, -1.1]
    : [1.45, 0.08, 0];

  useFrame((state, delta) => {
    if (prefersReducedMotion) return;
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    impulseRef.current = THREE.MathUtils.lerp(impulseRef.current, 0, dt * 3.2);
    const boost = 1 + impulseRef.current * 2.4;

    if (groupRef.current) {
      const parallaxScale = isMobile ? 0.14 : 0.42;
      const targetRotY = state.pointer.x * parallaxScale;
      const targetRotX = -state.pointer.y * (parallaxScale * 0.75);
      const targetPosX = basePos[0] + (isMobile ? 0 : state.pointer.x * 0.18);
      const targetPosY = basePos[1] + (isMobile ? 0 : state.pointer.y * 0.14);

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        dt * 3.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        dt * 3.5
      );
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        targetPosX,
        dt * 3
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetPosY,
        dt * 3
      );

      const baseScale = isMobile ? 0.78 : 1;
      const targetScale =
        baseScale * ((hovered ? 1.06 : 1) + impulseRef.current * 0.12);
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, dt * 5)
      );
    }

    if (sphereRef.current) {
      sphereRef.current.rotation.y += dt * 0.25 * boost;
    }

    if (shellRef.current) {
      shellRef.current.rotation.y -= dt * 0.18 * boost;
      shellRef.current.rotation.x += dt * 0.12 * boost;
    }

    if (goldRingRef.current) {
      goldRingRef.current.rotation.z = t * 0.45 + impulseRef.current;
      goldRingRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.1;
    }

    if (amberRingRef.current) {
      amberRingRef.current.rotation.z = -t * 0.38 - impulseRef.current * 0.8;
      amberRingRef.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.35) * 0.12;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.22;
      outerRingRef.current.rotation.x = -Math.PI / 3.4;
    }
  });

  const sphereSegments = isMobile ? 32 : 64;

  return (
    <Float
      speed={prefersReducedMotion ? 0 : 1.5}
      rotationIntensity={prefersReducedMotion ? 0 : 0.2}
      floatIntensity={prefersReducedMotion ? 0 : 0.5}
    >
      <group
        ref={groupRef}
        position={basePos}
        scale={isMobile ? 0.78 : 1}
        onPointerOver={() => {
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
        onClick={() => {
          impulseRef.current = 1.0;
        }}
      >
        <mesh ref={sphereRef}>
          <sphereGeometry args={[1.18, sphereSegments, sphereSegments]} />
          <MeshDistortMaterial
            color="#362809"
            emissive="#9a6405"
            emissiveIntensity={hovered ? 0.78 : 0.52}
            roughness={0.14}
            metalness={0.96}
            distort={prefersReducedMotion ? 0 : hovered ? 0.28 : 0.18}
            speed={prefersReducedMotion ? 0 : 2.0}
          />
        </mesh>

        <mesh ref={shellRef} scale={1.28}>
          <icosahedronGeometry args={[1.18, isMobile ? 1 : 2]} />
          <meshStandardMaterial
            color="#FFC857"
            emissive="#FFC857"
            emissiveIntensity={hovered ? 1.0 : 0.55}
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>

        <mesh ref={goldRingRef} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.95, 0.02, 14, isMobile ? 72 : 128]} />
          <meshStandardMaterial
            color="#FFD43B"
            emissive="#FFD43B"
            emissiveIntensity={1.55}
            toneMapped={false}
          />
        </mesh>

        <mesh ref={amberRingRef} rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
          <torusGeometry args={[2.32, 0.016, 14, isMobile ? 72 : 128]} />
          <meshStandardMaterial
            color="#FFC857"
            emissive="#FFC857"
            emissiveIntensity={1.4}
            toneMapped={false}
          />
        </mesh>

        {!isMobile && (
          <mesh ref={outerRingRef} rotation={[-Math.PI / 3.4, -0.35, 0]}>
            <torusGeometry args={[2.68, 0.01, 14, 128]} />
            <meshBasicMaterial color="#F5B82E" transparent opacity={0.42} />
          </mesh>
        )}
      </group>
    </Float>
  );
}

function FloatingParticles({ isMobile, prefersReducedMotion }: AssemblyProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = isMobile ? 260 : 750;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const palette = [
      new THREE.Color("#FFD43B"),
      new THREE.Color("#F5B82E"),
      new THREE.Color("#FFC857"),
      new THREE.Color("#FFF8E7"),
    ];

    for (let i = 0; i < count; i++) {
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const seed3 = Math.sin(i * 39.346) * 43758.5453;
      const rx = seed1 - Math.floor(seed1);
      const ry = seed2 - Math.floor(seed2);
      const rz = seed3 - Math.floor(seed3);

      pos[i * 3] = (rx - 0.5) * 24;
      pos[i * 3 + 1] = (ry - 0.5) * 16;
      pos[i * 3 + 2] = (rz - 0.5) * 14 - 3;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [isMobile]);

  useFrame((state, delta) => {
    if (prefersReducedMotion || !pointsRef.current) return;
    const dt = Math.min(delta, 0.05);
    pointsRef.current.rotation.y += dt * 0.024;
    if (!isMobile) {
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        state.pointer.y * 0.07,
        dt * 2
      );
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={isMobile ? 0.055 : 0.045}
        vertexColors
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export function HeroScene() {
  const { isMobile, prefersReducedMotion } = useAdaptiveMotion();

  return (
    <div className="absolute inset-0 z-0 pointer-events-auto">
      <WebGLBoundary>
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0, 7.2], fov: 45 }}
          gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
        >
          <color attach="background" args={["#0D0D0B"]} />
          <fog attach="fog" args={["#0D0D0B", 7.5, 21]} />

          <ambientLight intensity={0.45} color="#FFF8E7" />
          <directionalLight position={[-5, 6, 4]} intensity={2.0} color="#FFF8E7" />
          <pointLight position={[5, 4, 4]} intensity={48} color="#FFD43B" distance={18} />
          <pointLight position={[-4, -3, 3]} intensity={40} color="#FFC857" distance={16} />
          <pointLight position={[0, 5, -4]} intensity={32} color="#F5B82E" distance={18} />

          <FloatingParticles
            isMobile={isMobile}
            prefersReducedMotion={prefersReducedMotion}
          />
          {!prefersReducedMotion && (
            <Sparkles
              count={isMobile ? 20 : 55}
              scale={[10, 6, 6]}
              size={1.6}
              speed={0.35}
              opacity={0.5}
              color="#FFD43B"
            />
          )}
          <MetallicOrbAssembly
            isMobile={isMobile}
            prefersReducedMotion={prefersReducedMotion}
          />
        </Canvas>
      </WebGLBoundary>
    </div>
  );
}

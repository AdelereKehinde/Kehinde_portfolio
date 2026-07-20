"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function FloatingOrb({ position, color, size }: { position: [number, number, number]; color: string; size: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialPosition = useMemo(() => new THREE.Vector3(...position), [position]);
  const elapsedRef = useRef(0);

  useFrame((_, delta) => {
    if (meshRef.current) {
      elapsedRef.current += delta;
      const t = elapsedRef.current;
      meshRef.current.position.x = initialPosition.x + Math.sin(t * 0.5 + position[0]) * 0.5;
      meshRef.current.position.y = initialPosition.y + Math.cos(t * 0.3 + position[1]) * 0.5;
      meshRef.current.rotation.x = t * 0.1;
      meshRef.current.rotation.y = t * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position}>
        <icosahedronGeometry args={[size, 1]} />
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.15}
          transparent
          opacity={0.3}
          roughness={0.2}
          metalness={0.8}
          distort={0.3}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

function Particles({ count = 100 }) {
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const seed = 12345;
    let s = seed;
    for (let i = 0; i < count; i++) {
      s = (s * 16807 + 0) % 2147483647;
      const r1 = (s - 0) / 2147483647;
      s = (s * 16807 + 0) % 2147483647;
      const r2 = (s - 0) / 2147483647;
      s = (s * 16807 + 0) % 2147483647;
      const r3 = (s - 0) / 2147483647;
      pos[i * 3] = (r1 - 0.5) * 20;
      pos[i * 3 + 1] = (r2 - 0.5) * 20;
      pos[i * 3 + 2] = (r3 - 0.5) * 20;
    }
    return pos;
  }, [count]);

  const ref = useRef<THREE.Points>(null);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#3b82f6"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={0.5} />
        <pointLight position={[-5, -5, -5]} intensity={0.3} color="#8b5cf6" />
        <FloatingOrb position={[-3, 2, -2]} color="#3b82f6" size={0.8} />
        <FloatingOrb position={[3, -1, -1]} color="#8b5cf6" size={0.6} />
        <FloatingOrb position={[0, -2, -3]} color="#06b6d4" size={0.5} />
        <Particles count={200} />
      </Canvas>
    </div>
  );
}

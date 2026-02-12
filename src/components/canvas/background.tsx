"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial, Points, PointMaterial } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function DriftingPetals() {
  const count = 40;
  // Create organic petal-like positions
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 15;
      p[i * 3 + 1] = (Math.random() - 0.5) * 20;
      p[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return p;
  }, []);

  const ref = useRef<THREE.Points>(null!);
  useFrame((state) => {
    // Gentle vertical drift
    ref.current.position.y -= 0.005;
    if (ref.current.position.y < -10) ref.current.position.y = 10;
    ref.current.rotation.y += 0.001;
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#fbcfe8"
        size={0.15}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.4}
      />
    </Points>
  );
}
export default function Background() {
  return (
    <div className="fixed inset-0 w-full h-full -z-10 bg-[#1e0b36]">
      {/* The background color here must match your deepest nebula color to hide seams */}
      
      <Canvas 
        camera={{ position: [0, 0, 5], fov: 75 }}
        style={{ pointerEvents: 'none' }}
        dpr={[1, 2]}
        >
        <ambientLight intensity={0.8} color="#BE9FE1" />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#fbcfe8" />
        
        <DriftingPetals />

        {/* Left Orb - Deep Purple (Moved slightly right from the edge) */}
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={1}>
            <Sphere args={[1.8, 64, 64]} position={[-2, 1.5, -4]}>
            <MeshDistortMaterial color="#6D28D9" speed={2} distort={0.4} opacity={0.15} transparent />
            </Sphere>
        </Float>
        
        {/* Right Orb - Baby Pink (Pulled in to ensure it's on screen) */}
        <Float speed={2} rotationIntensity={0.3} floatIntensity={1.2}>
            <Sphere args={[1.2, 64, 64]} position={[1.8, -1.5, -2]}>
            <MeshDistortMaterial color="#fbcfe8" speed={3} distort={0.3} opacity={0.12} transparent />
            </Sphere>
        </Float>

        {/* Optional: Small "Star" center orb to bridge the gap */}
        <Float speed={3}>
            <Sphere args={[0.8, 32, 32]} position={[0, 0, -6]}>
            <MeshDistortMaterial color="#C084FC" speed={1} distort={0.2} opacity={0.05} transparent />
            </Sphere>
        </Float>
        </Canvas>
    </div>
  );
}
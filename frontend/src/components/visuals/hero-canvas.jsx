"use client";

import React, { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls } from "@react-three/drei";

function Orb({ position, color, speed }) {
  const distort = useMemo(() => 0.35 + Math.random() * 0.25, []);
  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh position={position}>
        <sphereGeometry args={[1.05, 64, 64]} />
        <MeshDistortMaterial
          color={color}
          roughness={0.2}
          metalness={0.6}
          distort={distort}
          speed={1.2}
          transparent
          opacity={0.55}
        />
      </mesh>
    </Float>
  );
}

export function HeroCanvas() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-linear-to-b from-black/30 via-black/70 to-black" />
      <Canvas camera={{ position: [0, 0, 5.8], fov: 52 }} dpr={[1, 1.7]}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 4]} intensity={1.2} />
        <Suspense fallback={null}>
          <group>
            <Orb position={[-2.35, 0.15, 0]} color="#7c3aed" speed={1.6} />
            <Orb position={[2.15, -0.95, -0.2]} color="#38bdf8" speed={1.2} />
            <Orb position={[0.0, 0.95, -0.6]} color="#10b981" speed={1.4} />
          </group>
          <OrbitControls enablePan={false} enableZoom={false} enableRotate={false} />
        </Suspense>
      </Canvas>
    </div>
  );
}

"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Float, Stars, Torus, Ring } from "@react-three/drei";
import * as THREE from "three";

function CoreSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.4) * 0.06;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.25} floatIntensity={2}>
      <mesh ref={meshRef} scale={2.1}>
        <sphereGeometry args={[1, 80, 80]} />
        <MeshDistortMaterial
          color="#C2185B"
          emissive="#B5179E"
          emissiveIntensity={0.08}
          distort={0.38}
          speed={1.8}
          roughness={0.2}
          metalness={0.6}
          attach="material"
        />
      </mesh>
    </Float>
  );
}

function OrbitRing({ index, radius, color, speed }: {
  index: number;
  radius: number;
  color: string;
  speed: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z += speed;
      ref.current.rotation.x =
        Math.PI / 4 + Math.sin(state.clock.elapsedTime * 0.25 + index) * 0.1;
    }
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.022, 20, 140]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        roughness={0.1}
        metalness={0.95}
        transparent
        opacity={0.7}
      />
    </mesh>
  );
}

function PetalParticles() {
  const count = 180;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const colorPalette = [
    new THREE.Color("#E01F7A"),
    new THREE.Color("#B5179E"),
    new THREE.Color("#6B0FA0"),
    new THREE.Color("#0D9488"),
  ];

  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos((Math.random() * 2) - 1);
    const r = 4 + Math.random() * 8;

    positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);

    const c = colorPalette[Math.floor(Math.random() * colorPalette.length)];
    colors[i * 3]     = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.65}
        sizeAttenuation
      />
    </points>
  );
}

export default function ThreeLotus() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 46 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={1.2} color="#FFF5FA" />
      <directionalLight position={[5, 8, 5]} intensity={1.5} color="#E01F7A" />
      <pointLight position={[-5, -5, 5]} intensity={1.2} color="#0D9488" />
      <pointLight position={[0, 5, 8]} intensity={0.8} color="#B5179E" />
      <pointLight position={[6, 0, 2]} intensity={0.6} color="#F59E0B" />

      <CoreSphere />

      <OrbitRing index={0} radius={3.2} color="#E01F7A" speed={0.006} />
      <OrbitRing index={1} radius={4.0} color="#0D9488" speed={-0.004} />
      <OrbitRing index={2} radius={4.9} color="#B5179E" speed={0.003} />
      <OrbitRing index={3} radius={5.8} color="#6B0FA0" speed={-0.0025} />

      <PetalParticles />
    </Canvas>
  );
}

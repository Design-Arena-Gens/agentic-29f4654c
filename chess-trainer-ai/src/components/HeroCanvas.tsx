"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function ChessPieces() {
  const baseGeometry = useMemo(
    () => new THREE.CylinderGeometry(0.4, 0.5, 0.4, 32),
    []
  );
  const headGeometry = useMemo(
    () => new THREE.ConeGeometry(0.35, 0.7, 32),
    []
  );
  const crownGeometry = useMemo(
    () => new THREE.SphereGeometry(0.22, 32, 32),
    []
  );

  const highlightMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#eab308",
        emissive: "#facc15",
        emissiveIntensity: 0.3,
        metalness: 0.6,
        roughness: 0.2,
      }),
    []
  );

  const shadowMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#c4c9ff",
        metalness: 0.3,
        roughness: 0.4,
      }),
    []
  );

  const pieces = useMemo(
    () => [
      { position: [-2, 0, 2.5], material: highlightMaterial, float: true },
      { position: [1.5, 0, 1.5], material: shadowMaterial, float: false },
      { position: [-1, 0, -1.5], material: shadowMaterial, float: false },
      { position: [2.5, 0, -2.5], material: highlightMaterial, float: true },
    ],
    [highlightMaterial, shadowMaterial]
  );

  return (
    <group>
      {pieces.map((piece, index) => {
        const group = (
          <group position={[piece.position[0], 0.45, piece.position[2]]} key={index}>
            <mesh
              castShadow
              receiveShadow
              geometry={baseGeometry}
              material={piece.material}
            />
            <mesh
              castShadow
              receiveShadow
              position={[0, 0.45, 0]}
              geometry={headGeometry}
              material={piece.material}
            />
            <mesh
              castShadow
              receiveShadow
              position={[0, 0.85, 0]}
              geometry={crownGeometry}
              material={piece.material}
            />
          </group>
        );

        if (piece.float) {
          return (
            <Float
              key={`piece-${index}`}
              speed={2}
              rotationIntensity={1}
              floatIntensity={0.6}
            >
              {group}
            </Float>
          );
        }

        return group;
      })}
    </group>
  );
}

function SparkParticles() {
  const points = useMemo(() => {
    const count = 400;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 6.5 * Math.random();
      const angle = Math.random() * Math.PI * 2;
      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 1] = Math.random() * 2.5 + 0.5;
      positions[i * 3 + 2] = Math.sin(angle) * r;
    }
    return positions;
  }, []);

  const ref = useRef<THREE.Points>(null);

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[points, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        sizeAttenuation
        color="#818cf8"
        transparent
        opacity={0.6}
      />
    </points>
  );
}

function ChessBoard() {
  const boardRef = useRef<THREE.Group>(null);

  useFrame((_state, delta) => {
    if (boardRef.current) {
      boardRef.current.rotation.y += delta * 0.25;
      boardRef.current.position.y = Math.sin(_state.clock.elapsedTime * 0.6) * 0.2;
    }
  });

  const squares = useMemo(() => {
    const data: Array<{ position: [number, number, number]; color: string }> = [];
    const size = 0.95;
    for (let x = 0; x < 8; x++) {
      for (let z = 0; z < 8; z++) {
        const isDark = (x + z) % 2 === 0;
        data.push({
          position: [(x - 3.5) * size, 0.11, (z - 3.5) * size],
          color: isDark ? "#020617" : "#f8fafc",
        });
      }
    }
    return data;
  }, []);

  return (
    <group ref={boardRef}>
      <mesh
        castShadow
        receiveShadow
        position={[0, -0.05, 0]}
        geometry={new THREE.BoxGeometry(8, 0.4, 8)}
      >
        <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh
        castShadow
        receiveShadow
        position={[0, 0.16, 0]}
        geometry={new THREE.BoxGeometry(8.4, 0.1, 8.4)}
      >
        <meshStandardMaterial
          color="#1e293b"
          metalness={0.8}
          roughness={0.25}
          emissive="#38bdf8"
          emissiveIntensity={0.08}
        />
      </mesh>
      {squares.map((square, index) => (
        <mesh key={index} position={square.position} receiveShadow castShadow>
          <boxGeometry args={[0.95, 0.12, 0.95]} />
          <meshStandardMaterial
            color={square.color}
            metalness={square.color === "#f8fafc" ? 0.1 : 0.5}
            roughness={0.35}
          />
        </mesh>
      ))}
      <ChessPieces />
      <SparkParticles />
    </group>
  );
}

function EnergyRing() {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((_state, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.6;
    }
  });

  return (
    <mesh ref={ringRef} rotation-x={Math.PI / 2} position={[0, 0, 0]}>
      <torusGeometry args={[5.2, 0.01, 32, 320]} />
      <meshBasicMaterial color="#38bdf8" transparent opacity={0.18} />
    </mesh>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas
      shadows
      className="h-full w-full"
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
    >
      <color attach="background" args={["#020617"]} />
      <fog attach="fog" args={["#020617", 12, 30]} />
      <PerspectiveCamera makeDefault position={[7, 6, 7]} fov={40} />
      <ambientLight intensity={0.8} />
      <directionalLight
        castShadow
        position={[6, 8, 4]}
        intensity={1.4}
        color="#f8fafc"
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <spotLight
        position={[-6, 10, -4]}
        intensity={1}
        angle={0.6}
        penumbra={0.4}
        color="#22d3ee"
      />
      <hemisphereLight intensity={0.18} color="#f8fafc" groundColor="#020617" />
      <EnergyRing />
      <ChessBoard />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate={false}
        minPolarAngle={Math.PI / 3.5}
        maxPolarAngle={Math.PI / 3.5}
      />
    </Canvas>
  );
}

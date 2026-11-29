"use client";

import { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, PerspectiveCamera, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function Disc({ radius, height, color, position }: any) {
  return (
    <mesh position={position} castShadow>
      <cylinderGeometry args={[radius, radius, height, 32]} />
      <meshStandardMaterial color={color} metalness={0.3} roughness={0.5} />
    </mesh>
  );
}

function Peg({ position }: any) {
  return (
    <group position={position}>
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 2, 16]} />
        <meshStandardMaterial color="#aaaaaa" metalness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.1, 32]} />
        <meshStandardMaterial color="#666666" />
      </mesh>
    </group>
  );
}

function Gantry() {
  const gantryRef = useRef<THREE.Group>(null);
  const gripperRef = useRef<THREE.Group>(null);
  const [animationTime, setAnimationTime] = useState(0);

  useFrame((state, delta) => {
    setAnimationTime((prev) => prev + delta * 0.3);

    if (gantryRef.current) {
      const xPos = Math.sin(animationTime) * 2;
      gantryRef.current.position.x = xPos;
    }

    if (gripperRef.current) {
      const yPos = 2 + Math.abs(Math.sin(animationTime * 2)) * 0.5;
      gripperRef.current.position.y = yPos;

      const jawOpen = Math.abs(Math.sin(animationTime * 2)) > 0.5 ? 0.15 : 0.05;
      gripperRef.current.children.forEach((child: any, i) => {
        if (i < 2) {
          child.position.z = i === 0 ? jawOpen : -jawOpen;
        }
      });
    }
  });

  return (
    <group ref={gantryRef}>
      {/* Gantry bridge */}
      <mesh position={[0, 3, 0]}>
        <boxGeometry args={[0.2, 0.2, 6]} />
        <meshStandardMaterial color="#2a5bd7" metalness={0.6} />
      </mesh>

      {/* Vertical supports */}
      <mesh position={[0, 1.5, 3]}>
        <boxGeometry args={[0.15, 3, 0.15]} />
        <meshStandardMaterial color="#2a5bd7" metalness={0.6} />
      </mesh>
      <mesh position={[0, 1.5, -3]}>
        <boxGeometry args={[0.15, 3, 0.15]} />
        <meshStandardMaterial color="#2a5bd7" metalness={0.6} />
      </mesh>

      {/* Four-bar linkage (simplified) */}
      <group ref={gripperRef} position={[0, 2.5, 0]}>
        {/* Upper links */}
        <mesh position={[-0.2, 0.3, 0]} rotation={[0, 0, -0.3]}>
          <boxGeometry args={[0.05, 0.6, 0.05]} />
          <meshStandardMaterial color="#4fbf5a" metalness={0.5} />
        </mesh>
        <mesh position={[0.2, 0.3, 0]} rotation={[0, 0, 0.3]}>
          <boxGeometry args={[0.05, 0.6, 0.05]} />
          <meshStandardMaterial color="#4fbf5a" metalness={0.5} />
        </mesh>

        {/* Gripper jaws */}
        <mesh position={[0, 0, 0.1]} castShadow>
          <boxGeometry args={[0.3, 0.1, 0.05]} />
          <meshStandardMaterial color="#f2877a" />
        </mesh>
        <mesh position={[0, 0, -0.1]} castShadow>
          <boxGeometry args={[0.3, 0.1, 0.05]} />
          <meshStandardMaterial color="#f2877a" />
        </mesh>
      </group>
    </group>
  );
}

export default function HanoiScene() {
  const discHeight = 0.2;
  const discColors = ["#e0427a", "#f4a261", "#2a9d8f"];

  return (
    <>
      <PerspectiveCamera makeDefault position={[6, 4, 6]} fov={50} />
      <OrbitControls
        enablePan={false}
        minDistance={5}
        maxDistance={12}
        maxPolarAngle={Math.PI / 2}
      />
      <ambientLight intensity={0.4} />
      <spotLight position={[5, 8, 5]} intensity={1.5} castShadow />
      <spotLight position={[-5, 8, 5]} intensity={0.8} />
      <Environment preset="warehouse" />

      {/* Base platform */}
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <boxGeometry args={[8, 0.2, 7]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
      </mesh>

      {/* Three pegs */}
      <Peg position={[-2, 0, 0]} />
      <Peg position={[0, 0, 0]} />
      <Peg position={[2, 0, 0]} />

      {/* Discs on first peg */}
      <Disc
        radius={0.6}
        height={discHeight}
        color={discColors[0]}
        position={[-2, 0.15, 0]}
      />
      <Disc
        radius={0.45}
        height={discHeight}
        color={discColors[1]}
        position={[-2, 0.35, 0]}
      />
      <Disc
        radius={0.3}
        height={discHeight}
        color={discColors[2]}
        position={[-2, 0.55, 0]}
      />

      {/* Animated gantry system */}
      <Gantry />

      {/* Grid floor */}
      <gridHelper args={[10, 20, "#333333", "#1a1a1a"]} position={[0, -0.2, 0]} />
    </>
  );
}

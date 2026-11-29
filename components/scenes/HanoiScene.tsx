"use client";

import { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, PerspectiveCamera, OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";

function Disc({ radius, height, color, position }: any) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <cylinderGeometry args={[radius, radius, height, 32]} />
      <meshStandardMaterial color={color} metalness={0.4} roughness={0.5} />
    </mesh>
  );
}

function Peg({ position, color }: any) {
  return (
    <group position={position}>
      {/* Peg rod */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 1, 16]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Base plate */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <cylinderGeometry args={[0.25, 0.3, 0.05, 32]} />
        <meshStandardMaterial color="#555555" metalness={0.5} roughness={0.6} />
      </mesh>
    </group>
  );
}

// Fixed-bridge gantry with four-bar lift
function HanoiGantry() {
  const gantryRef = useRef<THREE.Group>(null);
  const trolleyRef = useRef<THREE.Group>(null);
  const fourBarRef = useRef<THREE.Group>(null);
  const gripperRef = useRef<THREE.Group>(null);
  const [animationTime, setAnimationTime] = useState(0);

  useFrame((state, delta) => {
    setAnimationTime((prev) => prev + delta * 0.4);

    if (trolleyRef.current) {
      // Trolley travels left-right along the bridge
      const xPos = Math.sin(animationTime) * 1.8;
      trolleyRef.current.position.x = xPos;
    }

    if (fourBarRef.current && gripperRef.current) {
      // Four-bar linkage moves up-down while keeping gripper level
      const liftHeight = 0.8 + Math.abs(Math.sin(animationTime * 1.5)) * 0.6;
      fourBarRef.current.position.y = liftHeight;
      
      // Gripper opens/closes
      const jawOpen = Math.abs(Math.sin(animationTime * 1.5)) > 0.6 ? 0.12 : 0.04;
      gripperRef.current.children.forEach((child: any, i) => {
        if (i < 2) {
          child.position.z = i === 0 ? jawOpen : -jawOpen;
        }
      });
    }
  });

  const gantryColor = "#2a5bd7";
  const linkageColor = "#4fbf5a";
  const gripperColor = "#f2877a";

  return (
    <group ref={gantryRef}>
      {/* Fixed bridge - horizontal beam */}
      <mesh position={[0, 1.8, 0]} castShadow>
        <boxGeometry args={[4.5, 0.12, 0.12]} />
        <meshStandardMaterial color={gantryColor} metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Vertical towers (left and right) */}
      <mesh position={[-2.25, 0.9, 0]} castShadow>
        <boxGeometry args={[0.12, 1.8, 0.12]} />
        <meshStandardMaterial color={gantryColor} metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[2.25, 0.9, 0]} castShadow>
        <boxGeometry args={[0.12, 1.8, 0.12]} />
        <meshStandardMaterial color={gantryColor} metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Trolley that moves along the bridge */}
      <group ref={trolleyRef} position={[0, 1.8, 0]}>
        {/* Trolley body */}
        <mesh position={[0, -0.1, 0]} castShadow>
          <boxGeometry args={[0.25, 0.15, 0.2]} />
          <meshStandardMaterial color="#333333" metalness={0.5} roughness={0.5} />
        </mesh>

        {/* Wheels on bridge */}
        {[-0.1, 0.1].map((offset, i) => (
          <mesh key={i} position={[offset, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.03, 0.03, 0.04, 16]} />
            <meshStandardMaterial color="#222222" metalness={0.3} />
          </mesh>
        ))}

        {/* Four-bar linkage mechanism */}
        <group ref={fourBarRef} position={[0, -0.4, 0]}>
          {/* Upper parallel links (keep gripper level) */}
          <mesh position={[-0.08, 0.15, 0]} rotation={[0, 0, -0.4]} castShadow>
            <boxGeometry args={[0.04, 0.35, 0.04]} />
            <meshStandardMaterial color={linkageColor} metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0.08, 0.15, 0]} rotation={[0, 0, 0.4]} castShadow>
            <boxGeometry args={[0.04, 0.35, 0.04]} />
            <meshStandardMaterial color={linkageColor} metalness={0.5} roughness={0.4} />
          </mesh>

          {/* Lower parallel links */}
          <mesh position={[-0.08, -0.15, 0]} rotation={[0, 0, 0.4]} castShadow>
            <boxGeometry args={[0.04, 0.35, 0.04]} />
            <meshStandardMaterial color={linkageColor} metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0.08, -0.15, 0]} rotation={[0, 0, -0.4]} castShadow>
            <boxGeometry args={[0.04, 0.35, 0.04]} />
            <meshStandardMaterial color={linkageColor} metalness={0.5} roughness={0.4} />
          </mesh>

          {/* Gripper mount */}
          <mesh position={[0, -0.35, 0]} castShadow>
            <boxGeometry args={[0.2, 0.08, 0.15]} />
            <meshStandardMaterial color="#444444" metalness={0.5} roughness={0.5} />
          </mesh>

          {/* Two-jaw gripper */}
          <group ref={gripperRef} position={[0, -0.42, 0]}>
            <mesh position={[0, 0, 0.08]} castShadow>
              <boxGeometry args={[0.12, 0.08, 0.03]} />
              <meshStandardMaterial color={gripperColor} roughness={0.4} />
            </mesh>
            <mesh position={[0, 0, -0.08]} castShadow>
              <boxGeometry args={[0.12, 0.08, 0.03]} />
              <meshStandardMaterial color={gripperColor} roughness={0.4} />
            </mesh>
            {/* Gripper fingers */}
            <mesh position={[0, -0.08, 0.08]} castShadow>
              <boxGeometry args={[0.1, 0.12, 0.02]} />
              <meshStandardMaterial color={gripperColor} roughness={0.4} />
            </mesh>
            <mesh position={[0, -0.08, -0.08]} castShadow>
              <boxGeometry args={[0.1, 0.12, 0.02]} />
              <meshStandardMaterial color={gripperColor} roughness={0.4} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

export default function HanoiScene() {
  const discHeight = 0.12;
  const discColors = ["#e0427a", "#f4a261", "#2a9d8f", "#e76f51"];

  return (
    <>
      <PerspectiveCamera makeDefault position={[5, 3.5, 5]} fov={50} />
      <OrbitControls
        enablePan={false}
        minDistance={4}
        maxDistance={12}
        maxPolarAngle={Math.PI / 2}
        target={[0, 0.8, 0]}
      />
      <ambientLight intensity={0.5} />
      <spotLight position={[6, 8, 6]} intensity={2.5} angle={0.4} penumbra={0.5} castShadow shadow-mapSize={[2048, 2048]} />
      <spotLight position={[-6, 8, 6]} intensity={1.5} angle={0.4} />
      <pointLight position={[0, 2, 3]} intensity={0.5} color="#4fbf5a" />
      <Environment preset="warehouse" />

      {/* Base platform */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <boxGeometry args={[6, 0.1, 3]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.8} />
      </mesh>

      {/* Three pegs with VEX colors */}
      <Peg position={[-1.8, 0, 0]} color="#2a5bd7" />
      <Peg position={[0, 0, 0]} color="#4fbf5a" />
      <Peg position={[1.8, 0, 0]} color="#e0427a" />

      {/* Discs stacked on first peg */}
      <Disc
        radius={0.4}
        height={discHeight}
        color={discColors[0]}
        position={[-1.8, 0.06, 0]}
      />
      <Disc
        radius={0.32}
        height={discHeight}
        color={discColors[1]}
        position={[-1.8, 0.18, 0]}
      />
      <Disc
        radius={0.24}
        height={discHeight}
        color={discColors[2]}
        position={[-1.8, 0.3, 0]}
      />
      <Disc
        radius={0.16}
        height={discHeight}
        color={discColors[3]}
        position={[-1.8, 0.42, 0]}
      />

      {/* Animated gantry system */}
      <HanoiGantry />

      {/* Grid floor */}
      <gridHelper args={[8, 32, "#2a5bd7", "#1a1a1a"]} position={[0, -0.04, 0]} />
      
      {/* Info label */}
      <Html position={[0, 2.5, 0]} center distanceFactor={10}>
        <div className="font-mono text-xs text-teal bg-background/90 px-3 py-2 rounded backdrop-blur-sm pointer-events-none">
          <div>Tower of Hanoi Gantry</div>
          <div className="text-foreground/60 mt-1">Four-bar lift · Two-jaw gripper · VEX IQ</div>
        </div>
      </Html>
    </>
  );
}

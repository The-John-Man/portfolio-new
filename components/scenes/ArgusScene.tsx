"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, PerspectiveCamera, OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";

function Drone() {
  const droneRef = useRef<THREE.Group>(null);
  const propRefs = [
    useRef<THREE.Group>(null),
    useRef<THREE.Group>(null),
    useRef<THREE.Group>(null),
    useRef<THREE.Group>(null),
  ];

  useFrame((state) => {
    if (droneRef.current) {
      droneRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.2;
      droneRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
      droneRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.4) * 0.05;
    }

    propRefs.forEach((ref, i) => {
      if (ref.current) {
        const dir = i % 2 === 0 ? 1 : -1;
        ref.current.rotation.y += 0.5 * dir;
      }
    });
  });

  const motorPositions = [
    [0.35, 0, 0.35],
    [0.35, 0, -0.35],
    [-0.35, 0, -0.35],
    [-0.35, 0, 0.35],
  ];

  return (
    <group ref={droneRef}>
      {/* Frame - TBS Source One V5.1 inspired */}
      <mesh>
        <boxGeometry args={[0.2, 0.05, 0.2]} />
        <meshStandardMaterial color="#26282b" metalness={0.3} roughness={0.6} />
      </mesh>

      {/* Arms */}
      {[0, 1, 2, 3].map((i) => {
        const angle = (i / 4) * Math.PI * 2 + Math.PI / 4;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.2, 0, Math.sin(angle) * 0.2]}
            rotation={[0, angle, 0]}
          >
            <boxGeometry args={[0.3, 0.03, 0.05]} />
            <meshStandardMaterial color="#26282b" metalness={0.3} roughness={0.6} />
          </mesh>
        );
      })}

      {/* Motors */}
      {motorPositions.map((pos, i) => (
        <group key={i} position={pos as [number, number, number]}>
          <mesh>
            <cylinderGeometry args={[0.055, 0.055, 0.04, 16]} />
            <meshStandardMaterial color="#2e2f33" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.03, 0]}>
            <cylinderGeometry args={[0.058, 0.058, 0.03, 16]} />
            <meshStandardMaterial color="#c8312f" metalness={0.5} roughness={0.4} />
          </mesh>

          {/* Props */}
          <group ref={propRefs[i]} position={[0, 0.06, 0]}>
            {[0, 1, 2].map((j) => {
              const propAngle = (j / 3) * Math.PI * 2;
              return (
                <mesh key={j} rotation={[0, propAngle, 0]}>
                  <boxGeometry args={[0.25, 0.01, 0.03]} />
                  <meshStandardMaterial
                    color="#f47230"
                    transparent
                    opacity={0.7}
                    metalness={0.2}
                  />
                </mesh>
              );
            })}
          </group>
        </group>
      ))}

      {/* OAK-D Lite camera */}
      <mesh position={[0.15, 0, 0]}>
        <boxGeometry args={[0.09, 0.03, 0.02]} />
        <meshStandardMaterial color="#2b2d31" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0.18, 0, -0.04]}>
        <cylinderGeometry args={[0.008, 0.008, 0.005, 16]} />
        <meshStandardMaterial color="#0b0d10" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0.18, 0, 0.04]}>
        <cylinderGeometry args={[0.008, 0.008, 0.005, 16]} />
        <meshStandardMaterial color="#0b0d10" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Raspberry Pi 5 */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[0.17, 0.03, 0.11]} />
        <meshStandardMaterial color="#1f6b3a" roughness={0.6} />
      </mesh>

      {/* Battery underneath */}
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[0.15, 0.08, 0.08]} />
        <meshStandardMaterial color="#2f6fb0" roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[0.16, 0.02, 0.09]} />
        <meshStandardMaterial color="#f2a600" roughness={0.6} />
      </mesh>

      {/* TF-Luna rangefinder */}
      <mesh position={[0, -0.12, 0]}>
        <boxGeometry args={[0.07, 0.025, 0.04]} />
        <meshStandardMaterial color="#111111" roughness={0.6} />
      </mesh>
    </group>
  );
}

function TargetLockHUD() {
  return (
    <Html
      position={[0, 0, 0]}
      center
      distanceFactor={8}
      style={{
        pointerEvents: "none",
        userSelect: "none",
      }}
    >
      <div className="relative w-80 h-80">
        {/* Reticle */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 200 200"
          fill="none"
        >
          {/* Outer circle */}
          <circle
            cx="100"
            cy="100"
            r="80"
            stroke="#14b8a6"
            strokeWidth="1"
            opacity="0.6"
          />
          <circle
            cx="100"
            cy="100"
            r="60"
            stroke="#14b8a6"
            strokeWidth="1"
            opacity="0.4"
          />

          {/* Crosshair */}
          <line
            x1="100"
            y1="10"
            x2="100"
            y2="40"
            stroke="#14b8a6"
            strokeWidth="2"
          />
          <line
            x1="100"
            y1="160"
            x2="100"
            y2="190"
            stroke="#14b8a6"
            strokeWidth="2"
          />
          <line
            x1="10"
            y1="100"
            x2="40"
            y2="100"
            stroke="#14b8a6"
            strokeWidth="2"
          />
          <line
            x1="160"
            y1="100"
            x2="190"
            y2="100"
            stroke="#14b8a6"
            strokeWidth="2"
          />

          {/* Corner brackets */}
          {[0, 90, 180, 270].map((angle, i) => (
            <g
              key={i}
              transform={`rotate(${angle} 100 100)`}
              stroke="#a855f7"
              strokeWidth="2"
            >
              <line x1="100" y1="20" x2="100" y2="35" />
              <line x1="100" y1="20" x2="85" y2="20" />
            </g>
          ))}

          {/* Center dot */}
          <circle cx="100" cy="100" r="2" fill="#14b8a6" />
        </svg>

        {/* Telemetry labels */}
        <div className="absolute top-0 left-0 font-mono text-xs text-teal space-y-1">
          <div>ALT: 2.4m</div>
          <div>SPD: 1.2m/s</div>
          <div>TRK: LOCKED</div>
        </div>
      </div>
    </Html>
  );
}

export default function ArgusScene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[2, 1.5, 2]} fov={50} />
      <OrbitControls
        enablePan={false}
        minDistance={2}
        maxDistance={6}
        maxPolarAngle={Math.PI / 2}
      />
      <ambientLight intensity={0.3} />
      <spotLight position={[3, 5, 3]} intensity={1.2} castShadow />
      <spotLight position={[-3, 5, 3]} intensity={0.6} />
      <pointLight position={[0, 0, 2]} intensity={0.8} color="#14b8a6" />
      <Environment preset="night" />

      <Drone />
      <TargetLockHUD />

      {/* Dark volume floor */}
      <mesh position={[0, -1, 0]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#050507" roughness={0.9} />
      </mesh>

      {/* Wireframe grid */}
      <gridHelper
        args={[10, 30, "#14b8a6", "#0a0c10"]}
        position={[0, -1, 0]}
      />

      {/* Target indicator on ground */}
      <mesh position={[0, -0.98, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.3, 0.35, 32]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.6} />
      </mesh>
    </>
  );
}

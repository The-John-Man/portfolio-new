"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, PerspectiveCamera, OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";

// ARGUS drone based on Nov 28 BOM: TBS Source One V5.1, 226mm wheelbase
function ArgusDrone() {
  const droneRef = useRef<THREE.Group>(null);
  const propRefs = [
    useRef<THREE.Group>(null),
    useRef<THREE.Group>(null),
    useRef<THREE.Group>(null),
    useRef<THREE.Group>(null),
  ];

  useFrame((state) => {
    if (droneRef.current) {
      droneRef.current.position.y = 1.2 + Math.sin(state.clock.elapsedTime * 0.6) * 0.15;
      droneRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.08;
      droneRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.35) * 0.04;
    }

    propRefs.forEach((ref, i) => {
      if (ref.current) {
        const dir = i % 2 === 0 ? 1 : -1;
        ref.current.rotation.y += 0.6 * dir;
      }
    });
  });

  // 226mm wheelbase = 0.226m, motor offset = 226/(2*sqrt(2)) = 79.9mm each axis
  const motorOffset = 0.08;
  const motorPositions: [number, number, number][] = [
    [motorOffset, 0, motorOffset],    // Front right
    [motorOffset, 0, -motorOffset],   // Front left
    [-motorOffset, 0, -motorOffset],  // Rear left
    [-motorOffset, 0, motorOffset],   // Rear right
  ];

  const carbonColor = "#1a1c1e";
  const motorColor = "#2e2f33";
  const propColor = "#f47230";
  const boardColor = "#1f6b3a";
  const batteryColor = "#2f6fb0";

  return (
    <group ref={droneRef}>
      {/* Center plates (Source One frame) */}
      <mesh castShadow>
        <boxGeometry args={[0.08, 0.025, 0.08]} />
        <meshStandardMaterial color={carbonColor} metalness={0.4} roughness={0.6} />
      </mesh>
      
      {/* Top plate for electronics stack */}
      <mesh position={[0, 0.03, 0]} castShadow>
        <boxGeometry args={[0.095, 0.002, 0.095]} />
        <meshStandardMaterial color={carbonColor} metalness={0.4} roughness={0.6} />
      </mesh>

      {/* Four carbon fiber arms */}
      {motorPositions.map((pos, i) => {
        const angle = Math.atan2(pos[2], pos[0]);
        return (
          <mesh
            key={`arm-${i}`}
            position={[pos[0] / 2, 0, pos[2] / 2]}
            rotation={[0, angle, 0]}
            castShadow
          >
            <boxGeometry args={[0.09, 0.015, 0.025]} />
            <meshStandardMaterial color={carbonColor} metalness={0.4} roughness={0.6} />
          </mesh>
        );
      })}

      {/* Motors (Emax ECO II 2207) */}
      {motorPositions.map((pos, i) => (
        <group key={`motor-${i}`} position={pos}>
          {/* Motor base */}
          <mesh castShadow>
            <cylinderGeometry args={[0.011, 0.011, 0.02, 24]} />
            <meshStandardMaterial color={motorColor} metalness={0.7} roughness={0.3} />
          </mesh>
          {/* Motor bell */}
          <mesh position={[0, 0.015, 0]} castShadow>
            <cylinderGeometry args={[0.0115, 0.0115, 0.015, 24]} />
            <meshStandardMaterial color="#c9ccd0" metalness={0.9} roughness={0.2} />
          </mesh>
          {/* Red accent ring */}
          <mesh position={[0, 0.025, 0]}>
            <cylinderGeometry args={[0.0118, 0.0118, 0.002, 24]} />
            <meshStandardMaterial color="#c8312f" metalness={0.6} roughness={0.4} />
          </mesh>

          {/* Props (5-inch tri-blade) */}
          <group ref={propRefs[i]} position={[0, 0.03, 0]}>
            {[0, 1, 2].map((j) => {
              const propAngle = (j / 3) * Math.PI * 2;
              return (
                <mesh key={j} rotation={[0, propAngle, 0]} castShadow>
                  <boxGeometry args={[0.063, 0.006, 0.015]} />
                  <meshStandardMaterial
                    color={propColor}
                    transparent
                    opacity={0.75}
                    metalness={0.2}
                    roughness={0.5}
                  />
                </mesh>
              );
            })}
            {/* Prop hub */}
            <mesh>
              <cylinderGeometry args={[0.004, 0.004, 0.003, 16]} />
              <meshStandardMaterial color="#9aa0a6" metalness={0.9} roughness={0.2} />
            </mesh>
          </group>
        </group>
      ))}

      {/* OAK-D Lite at front (91 x 28 x 17.5 mm) */}
      <mesh position={[0.055, 0.04, 0]} castShadow>
        <boxGeometry args={[0.0175, 0.028, 0.091]} />
        <meshStandardMaterial color="#2b2d31" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Stereo camera lenses (75mm baseline) */}
      <mesh position={[0.064, 0.04, -0.0375]} rotation={[0, Math.PI / 2, 0]}>
        <cylinderGeometry args={[0.004, 0.004, 0.002, 16]} />
        <meshStandardMaterial color="#0b0d10" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0.064, 0.04, 0.0375]} rotation={[0, Math.PI / 2, 0]}>
        <cylinderGeometry args={[0.004, 0.004, 0.002, 16]} />
        <meshStandardMaterial color="#0b0d10" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* RGB camera */}
      <mesh position={[0.064, 0.04, -0.008]} rotation={[0, Math.PI / 2, 0]}>
        <cylinderGeometry args={[0.0045, 0.0045, 0.002, 16]} />
        <meshStandardMaterial color="#0b0d10" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Electronics stack */}
      {/* FC (MicoAir743 V2) */}
      <mesh position={[0, 0.045, 0]} castShadow>
        <boxGeometry args={[0.036, 0.004, 0.036]} />
        <meshStandardMaterial color={boardColor} roughness={0.6} />
      </mesh>
      
      {/* ESC (Skystars KO45) below FC */}
      <mesh position={[0, 0.038, 0]} castShadow>
        <boxGeometry args={[0.04, 0.005, 0.042]} />
        <meshStandardMaterial color="#18202b" roughness={0.6} />
      </mesh>

      {/* Raspberry Pi 5 on top deck */}
      <mesh position={[-0.01, 0.065, 0]} castShadow>
        <boxGeometry args={[0.085, 0.0016, 0.056]} />
        <meshStandardMaterial color={boardColor} roughness={0.6} />
      </mesh>
      {/* Pi active cooler */}
      <mesh position={[-0.015, 0.075, 0.005]} castShadow>
        <boxGeometry args={[0.056, 0.012, 0.04]} />
        <meshStandardMaterial color="#9aa0a6" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Battery underneath (75 x 42 x 42 mm, 4S 4500mAh) */}
      <mesh position={[0, -0.03, 0]} castShadow>
        <boxGeometry args={[0.075, 0.042, 0.042]} />
        <meshStandardMaterial color={batteryColor} roughness={0.5} />
      </mesh>
      {/* Battery label */}
      <mesh position={[0, -0.03, 0.022]}>
        <planeGeometry args={[0.07, 0.015]} />
        <meshStandardMaterial color="#f2a600" roughness={0.6} />
      </mesh>

      {/* TF-Luna rangefinder pointing down */}
      <mesh position={[0, -0.055, 0]} castShadow>
        <boxGeometry args={[0.035, 0.0125, 0.021]} />
        <meshStandardMaterial color="#111111" roughness={0.6} />
      </mesh>
      <mesh position={[0, -0.063, 0]}>
        <circleGeometry args={[0.004, 16]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* ELRS receiver antenna */}
      <mesh position={[-0.055, 0.045, 0.03]} rotation={[0, 0, Math.PI / 6]}>
        <cylinderGeometry args={[0.0005, 0.0005, 0.03, 8]} />
        <meshStandardMaterial color="#222222" />
      </mesh>
    </group>
  );
}

function TargetLockHUD() {
  return (
    <Html position={[0, 1.2, 0]} center distanceFactor={6}>
      <div className="relative w-80 h-80 pointer-events-none select-none">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200" fill="none">
          {/* Outer circle */}
          <circle cx="100" cy="100" r="85" stroke="#14b8a6" strokeWidth="0.8" opacity="0.5" />
          <circle cx="100" cy="100" r="65" stroke="#14b8a6" strokeWidth="0.8" opacity="0.4" />
          <circle cx="100" cy="100" r="45" stroke="#14b8a6" strokeWidth="0.8" opacity="0.3" />

          {/* Crosshair */}
          <line x1="100" y1="8" x2="100" y2="35" stroke="#14b8a6" strokeWidth="2" />
          <line x1="100" y1="165" x2="100" y2="192" stroke="#14b8a6" strokeWidth="2" />
          <line x1="8" y1="100" x2="35" y2="100" stroke="#14b8a6" strokeWidth="2" />
          <line x1="165" y1="100" x2="192" y2="100" stroke="#14b8a6" strokeWidth="2" />

          {/* Corner brackets */}
          {[0, 90, 180, 270].map((angle, i) => (
            <g key={i} transform={`rotate(${angle} 100 100)`} stroke="#a855f7" strokeWidth="2.5">
              <line x1="100" y1="15" x2="100" y2="32" />
              <line x1="100" y1="15" x2="83" y2="15" />
            </g>
          ))}

          {/* Center dot with pulse */}
          <circle cx="100" cy="100" r="3" fill="#14b8a6">
            <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite" />
          </circle>
          
          {/* Scan line */}
          <line x1="40" y1="100" x2="160" y2="100" stroke="#14b8a6" strokeWidth="1" opacity="0.8">
            <animate attributeName="y1" values="40;160;40" dur="3s" repeatCount="indefinite" />
            <animate attributeName="y2" values="40;160;40" dur="3s" repeatCount="indefinite" />
          </line>
        </svg>

        {/* Telemetry */}
        <div className="absolute top-2 left-2 font-mono text-xs text-teal space-y-0.5">
          <div>ALT: 2.4m</div>
          <div>SPD: 1.2m/s</div>
          <div>TRK: <span className="text-purple">LOCKED</span></div>
        </div>
        
        <div className="absolute bottom-2 right-2 font-mono text-xs text-teal/60">
          <div>927g RTF</div>
          <div>~12min flight</div>
        </div>
      </div>
    </Html>
  );
}

export default function ArgusScene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[1.5, 1.5, 1.8]} fov={50} />
      <OrbitControls
        enablePan={false}
        minDistance={1.5}
        maxDistance={5}
        maxPolarAngle={Math.PI / 2}
        target={[0, 1.2, 0]}
      />
      <ambientLight intensity={0.3} />
      <spotLight position={[3, 5, 3]} intensity={1.5} angle={0.4} penumbra={0.6} castShadow />
      <spotLight position={[-3, 5, 3]} intensity={0.8} angle={0.4} />
      <pointLight position={[0, 1, 2]} intensity={1} color="#14b8a6" />
      <Environment preset="night" />

      <ArgusDrone />
      <TargetLockHUD />

      {/* Dark volume floor */}
      <mesh position={[0, 0, 0]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#050507" roughness={0.95} />
      </mesh>

      {/* Wireframe grid */}
      <gridHelper args={[12, 48, "#14b8a6", "#0a0c10"]} position={[0, 0.001, 0]} />

      {/* Target indicator on ground */}
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.35, 0.4, 32]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.7} />
      </mesh>
      <mesh position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.05, 32]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.5} />
      </mesh>
      
      {/* Info label */}
      <Html position={[0, 0.2, 2.5]} center distanceFactor={8}>
        <div className="font-mono text-xs text-teal bg-background/90 px-3 py-2 rounded backdrop-blur-sm pointer-events-none">
          <div>ARGUS Tracking Drone</div>
          <div className="text-foreground/60 mt-1">OAK-D Lite · Pi 5 · 226mm wheelbase</div>
        </div>
      </Html>
    </>
  );
}

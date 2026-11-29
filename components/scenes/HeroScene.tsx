"use client";

import { useRef, useEffect, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, PerspectiveCamera, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

function BitmojiHead() {
  const groupRef = useRef<THREE.Group>(null);
  const eyesRef = useRef<THREE.Group>(null);
  const [targetRotation, setTargetRotation] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handleChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMouseMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -(event.clientY / window.innerHeight) * 2 + 1;
      setTargetRotation({ x: y * 0.25, y: x * 0.4 });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [prefersReducedMotion]);

  useFrame((state) => {
    if (!groupRef.current || prefersReducedMotion) return;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotation.x,
      0.05
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotation.y,
      0.05
    );
    groupRef.current.position.y = 0.3 + Math.sin(state.clock.elapsedTime * 0.5) * 0.03;

    // Eyes follow cursor more
    if (eyesRef.current) {
      eyesRef.current.rotation.y = targetRotation.y * 0.3;
      eyesRef.current.rotation.x = targetRotation.x * 0.2;
    }
  });

  const skinColor = "#c68642";
  const hairColor = "#0a0a0a";

  return (
    <group ref={groupRef} position={[0, 0.3, 0]}>
      {/* Head - more rounded and proportioned */}
      <mesh position={[0, 0, 0]} castShadow>
        <sphereGeometry args={[0.65, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.9]} />
        <meshStandardMaterial color={skinColor} roughness={0.65} />
      </mesh>
      
      {/* Neck */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.25, 0.3, 0.4, 32]} />
        <meshStandardMaterial color={skinColor} roughness={0.65} />
      </mesh>

      {/* Hair - messy layers */}
      <group position={[0, 0.35, 0]}>
        {/* Main hair mass */}
        <mesh castShadow>
          <sphereGeometry args={[0.68, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.65]} />
          <meshStandardMaterial color={hairColor} roughness={0.95} />
        </mesh>
        
        {/* Messy front bangs */}
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i / 12) * Math.PI * 1.4 - Math.PI * 0.7;
          const radius = 0.6;
          return (
            <mesh
              key={`bang-${i}`}
              position={[
                Math.sin(angle) * radius,
                -0.1 + (Math.random() * 0.1),
                Math.cos(angle) * radius - 0.1,
              ]}
              rotation={[
                Math.random() * 0.4 - 0.2,
                angle,
                Math.random() * 0.3 - 0.15,
              ]}
              castShadow
            >
              <capsuleGeometry args={[0.045, 0.25, 4, 8]} />
              <meshStandardMaterial color={hairColor} roughness={0.9} />
            </mesh>
          );
        })}
      </group>

      {/* Glasses - rectangular grey frames */}
      <group position={[0, 0.08, 0.5]}>
        {/* Left frame */}
        <mesh position={[-0.28, 0, 0]}>
          <boxGeometry args={[0.35, 0.28, 0.02]} />
          <meshStandardMaterial color="#555555" roughness={0.4} metalness={0.3} />
        </mesh>
        {/* Left lens */}
        <mesh position={[-0.28, 0, 0.015]}>
          <boxGeometry args={[0.32, 0.25, 0.005]} />
          <MeshTransmissionMaterial
            transmission={0.95}
            thickness={0.1}
            roughness={0.05}
            color="#b8d4f0"
            ior={1.5}
          />
        </mesh>

        {/* Right frame */}
        <mesh position={[0.28, 0, 0]}>
          <boxGeometry args={[0.35, 0.28, 0.02]} />
          <meshStandardMaterial color="#555555" roughness={0.4} metalness={0.3} />
        </mesh>
        {/* Right lens */}
        <mesh position={[0.28, 0, 0.015]}>
          <boxGeometry args={[0.32, 0.25, 0.005]} />
          <MeshTransmissionMaterial
            transmission={0.95}
            thickness={0.1}
            roughness={0.05}
            color="#b8d4f0"
            ior={1.5}
          />
        </mesh>

        {/* Bridge */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.08, 0.04, 0.02]} />
          <meshStandardMaterial color="#555555" roughness={0.4} />
        </mesh>

        {/* Scanline HUD - animated */}
        <mesh position={[0, 0, 0.025]}>
          <planeGeometry args={[0.65, 0.015]} />
          <meshBasicMaterial color="#14b8a6" transparent opacity={0.8} />
        </mesh>
        
        {/* Corner HUD accents */}
        <mesh position={[-0.42, 0.12, 0.025]}>
          <planeGeometry args={[0.08, 0.02]} />
          <meshBasicMaterial color="#a855f7" transparent opacity={0.6} />
        </mesh>
        <mesh position={[0.42, -0.12, 0.025]}>
          <planeGeometry args={[0.08, 0.02]} />
          <meshBasicMaterial color="#a855f7" transparent opacity={0.6} />
        </mesh>
      </group>

      {/* Eyes with pupils */}
      <group ref={eyesRef} position={[0, 0.08, 0.45]}>
        {/* Left eye */}
        <mesh position={[-0.28, 0, 0]} castShadow>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} />
        </mesh>
        <mesh position={[-0.28, 0, 0.065]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.1} />
        </mesh>
        <mesh position={[-0.28, 0.02, 0.09]}>
          <sphereGeometry args={[0.015, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>

        {/* Right eye */}
        <mesh position={[0.28, 0, 0]} castShadow>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} />
        </mesh>
        <mesh position={[0.28, 0, 0.065]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.1} />
        </mesh>
        <mesh position={[0.28, 0.02, 0.09]}>
          <sphereGeometry args={[0.015, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>

      {/* Nose */}
      <mesh position={[0, -0.05, 0.6]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.08, 0.18, 16]} />
        <meshStandardMaterial color="#b87537" roughness={0.7} />
      </mesh>

      {/* Mouth - subtle smile */}
      <mesh position={[0, -0.25, 0.55]} rotation={[-0.3, 0, 0]}>
        <capsuleGeometry args={[0.15, 0.02, 8, 16]} />
        <meshStandardMaterial color="#8a5a3c" roughness={0.6} />
      </mesh>

      {/* Goatee - shaped patch */}
      <group position={[0, -0.45, 0.45]}>
        <mesh>
          <capsuleGeometry args={[0.1, 0.22, 16, 32]} />
          <meshStandardMaterial color={hairColor} roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.1, 0]}>
          <sphereGeometry args={[0.11, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color={hairColor} roughness={0.85} />
        </mesh>
      </group>

      {/* Hoodie - black with hood shape */}
      <group position={[0, -0.9, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.75, 0.95, 0.6, 32]} />
          <meshStandardMaterial color="#0a0a0a" roughness={0.8} />
        </mesh>
        
        {/* Hood collar */}
        <mesh position={[0, 0.3, -0.15]}>
          <boxGeometry args={[0.8, 0.15, 0.3]} />
          <meshStandardMaterial color="#0a0a0a" roughness={0.8} />
        </mesh>
      </group>

      {/* Tactical vest with purple/yellow accents */}
      <group position={[0, -0.9, 0.6]}>
        {/* Purple zipper */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.04, 0.5, 0.015]} />
          <meshStandardMaterial color="#a855f7" metalness={0.7} roughness={0.3} />
        </mesh>
        
        {/* Yellow stripes */}
        <mesh position={[-0.25, 0.15, 0]}>
          <boxGeometry args={[0.12, 0.025, 0.015]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.4} />
        </mesh>
        <mesh position={[0.25, 0.15, 0]}>
          <boxGeometry args={[0.12, 0.025, 0.015]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.4} />
        </mesh>
        <mesh position={[-0.25, -0.15, 0]}>
          <boxGeometry args={[0.12, 0.025, 0.015]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.4} />
        </mesh>
        <mesh position={[0.25, -0.15, 0]}>
          <boxGeometry args={[0.12, 0.025, 0.015]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.4} />
        </mesh>
      </group>

      {/* Circuit trace particles */}
      {Array.from({ length: 6 }, (_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const radius = 1.3;
        return (
          <mesh
            key={`particle-${i}`}
            position={[
              Math.cos(angle + Date.now() * 0.0001) * radius,
              Math.sin(Date.now() * 0.0003 + i) * 0.3,
              Math.sin(angle + Date.now() * 0.0001) * radius,
            ]}
          >
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshBasicMaterial color={i % 2 === 0 ? "#14b8a6" : "#a855f7"} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function HeroScene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0.3, 4]} fov={45} />
      <ambientLight intensity={0.5} />
      <spotLight position={[3, 4, 3]} intensity={1.5} angle={0.5} penumbra={0.5} castShadow />
      <spotLight position={[-3, 4, 3]} intensity={0.8} angle={0.5} />
      <pointLight position={[0, 0, 2]} intensity={0.4} color="#14b8a6" />
      <Environment preset="city" />
      <BitmojiHead />
    </>
  );
}

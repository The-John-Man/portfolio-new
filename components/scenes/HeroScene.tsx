"use client";

import { useRef, useEffect, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

function BitmojiHead() {
  const groupRef = useRef<THREE.Group>(null);
  const [targetRotation, setTargetRotation] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const { viewport } = useThree();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMouseMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -(event.clientY / window.innerHeight) * 2 + 1;

      setTargetRotation({
        x: y * 0.3,
        y: x * 0.5,
      });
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

    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
  });

  return (
    <group ref={groupRef}>
      {/* Head */}
      <mesh position={[0, 0.2, 0]}>
        <capsuleGeometry args={[0.6, 0.8, 32, 32]} />
        <meshStandardMaterial color="#c68642" roughness={0.6} />
      </mesh>

      {/* Hair - messy black */}
      <group position={[0, 0.9, 0]}>
        <mesh position={[0, 0.1, 0]}>
          <sphereGeometry args={[0.65, 32, 32]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
        </mesh>
        {/* Hair strands for messiness */}
        {[...Array(8)].map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          const offset = 0.5;
          return (
            <mesh
              key={i}
              position={[
                Math.cos(angle) * offset,
                0.2 + Math.random() * 0.1,
                Math.sin(angle) * offset,
              ]}
              rotation={[
                Math.random() * 0.3,
                angle,
                Math.random() * 0.3 - 0.15,
              ]}
            >
              <capsuleGeometry args={[0.08, 0.3, 8, 8]} />
              <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
            </mesh>
          );
        })}
      </group>

      {/* Glasses - grey frames */}
      <group position={[0, 0.3, 0.5]}>
        {/* Left lens */}
        <mesh position={[-0.25, 0, 0]}>
          <ringGeometry args={[0.18, 0.22, 32]} />
          <meshStandardMaterial color="#555555" metalness={0.3} />
        </mesh>
        <mesh position={[-0.25, 0, 0.01]}>
          <circleGeometry args={[0.18, 32]} />
          <meshStandardMaterial
            color="#88ccff"
            transparent
            opacity={0.3}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Right lens */}
        <mesh position={[0.25, 0, 0]}>
          <ringGeometry args={[0.18, 0.22, 32]} />
          <meshStandardMaterial color="#555555" metalness={0.3} />
        </mesh>
        <mesh position={[0.25, 0, 0.01]}>
          <circleGeometry args={[0.18, 32]} />
          <meshStandardMaterial
            color="#88ccff"
            transparent
            opacity={0.3}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Bridge */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.1, 8]} />
          <meshStandardMaterial color="#555555" />
        </mesh>

        {/* Scanline HUD effect */}
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[0.5, 0.02]} />
          <meshBasicMaterial color="#14b8a6" transparent opacity={0.6} />
        </mesh>
      </group>

      {/* Eyes */}
      <group position={[0, 0.3, 0.45]}>
        <mesh position={[-0.25, 0, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[-0.25, 0, 0.05]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial color="#2a2a2a" />
        </mesh>

        <mesh position={[0.25, 0, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0.25, 0, 0.05]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial color="#2a2a2a" />
        </mesh>
      </group>

      {/* Nose */}
      <mesh position={[0, 0.1, 0.55]}>
        <coneGeometry args={[0.08, 0.15, 8]} />
        <meshStandardMaterial color="#b87537" roughness={0.7} />
      </mesh>

      {/* Goatee */}
      <group position={[0, -0.4, 0.4]}>
        <mesh position={[0, 0, 0]}>
          <capsuleGeometry args={[0.12, 0.25, 16, 16]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
        </mesh>
      </group>

      {/* Hoodie - black */}
      <mesh position={[0, -0.9, 0]}>
        <cylinderGeometry args={[0.65, 0.9, 0.8, 32]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.7} />
      </mesh>

      {/* Tactical vest accents */}
      <group position={[0, -0.9, 0.5]}>
        {/* Purple zipper */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.05, 0.6, 0.02]} />
          <meshStandardMaterial color="#a855f7" metalness={0.6} />
        </mesh>
        {/* Yellow accent stripes */}
        <mesh position={[-0.3, 0.2, 0]}>
          <boxGeometry args={[0.15, 0.03, 0.02]} />
          <meshStandardMaterial color="#fbbf24" />
        </mesh>
        <mesh position={[0.3, 0.2, 0]}>
          <boxGeometry args={[0.15, 0.03, 0.02]} />
          <meshStandardMaterial color="#fbbf24" />
        </mesh>
      </group>

      {/* Circuit trace glow effects */}
      <group position={[0, 0, 0]}>
        {[...Array(4)].map((_, i) => {
          const angle = (i / 4) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 1.2, 0, Math.sin(angle) * 1.2]}
            >
              <sphereGeometry args={[0.05, 8, 8]} />
              <meshBasicMaterial color={i % 2 === 0 ? "#14b8a6" : "#a855f7"} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

export default function HeroScene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
      <ambientLight intensity={0.4} />
      <spotLight position={[5, 5, 5]} intensity={1} castShadow />
      <spotLight position={[-5, 5, 5]} intensity={0.5} />
      <pointLight position={[0, -2, 2]} intensity={0.3} color="#14b8a6" />
      <Environment preset="city" />
      <BitmojiHead />
    </>
  );
}

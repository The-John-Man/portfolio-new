"use client";

import { useRef, useState, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, PerspectiveCamera, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function RobotArm() {
  const armRef = useRef<THREE.Group>(null);
  const j1Ref = useRef<THREE.Group>(null);
  const j2Ref = useRef<THREE.Group>(null);
  const j3Ref = useRef<THREE.Group>(null);
  const j4Ref = useRef<THREE.Group>(null);
  const j5Ref = useRef<THREE.Group>(null);
  const [targetPos, setTargetPos] = useState(new THREE.Vector3(1, 1.5, 0));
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
      const x = ((event.clientX / window.innerWidth) * 2 - 1) * viewport.width / 2;
      const y = (-(event.clientY / window.innerHeight) * 2 + 1) * viewport.height / 2;
      
      setTargetPos(new THREE.Vector3(
        Math.max(-1.5, Math.min(1.5, x)),
        Math.max(0.5, Math.min(2, y + 1)),
        0
      ));
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [prefersReducedMotion, viewport]);

  useFrame(() => {
    if (!j1Ref.current || !j2Ref.current || !j3Ref.current || prefersReducedMotion) return;

    const baseToTarget = new THREE.Vector2(targetPos.x, targetPos.z);
    const targetAngle = Math.atan2(baseToTarget.y, baseToTarget.x);
    
    j1Ref.current.rotation.y = THREE.MathUtils.lerp(
      j1Ref.current.rotation.y,
      targetAngle,
      0.05
    );

    const l1 = 0.8;
    const l2 = 0.7;
    const dist = Math.sqrt(targetPos.x * targetPos.x + targetPos.z * targetPos.z);
    const height = targetPos.y - 0.5;
    const reach = Math.sqrt(dist * dist + height * height);
    
    const cosAngle2 = Math.max(-1, Math.min(1, (reach * reach - l1 * l1 - l2 * l2) / (2 * l1 * l2)));
    const angle2 = Math.acos(cosAngle2);
    
    const alpha = Math.atan2(height, dist);
    const beta = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + reach * reach - l2 * l2) / (2 * l1 * reach))));
    const angle1 = alpha + beta;

    j2Ref.current.rotation.z = THREE.MathUtils.lerp(
      j2Ref.current.rotation.z,
      angle1 - Math.PI / 2,
      0.05
    );

    j3Ref.current.rotation.z = THREE.MathUtils.lerp(
      j3Ref.current.rotation.z,
      Math.PI - angle2,
      0.05
    );
  });

  return (
    <group ref={armRef} position={[0, 0, 0]}>
      {/* Base (J1 - Yaw) */}
      <group ref={j1Ref}>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.3, 0.35, 0.5, 32]} />
          <meshStandardMaterial color="#2e2f33" metalness={0.6} roughness={0.4} />
        </mesh>

        {/* Shoulder joint (J2) */}
        <group ref={j2Ref} position={[0, 0.5, 0]}>
          <mesh>
            <sphereGeometry args={[0.15, 32, 32]} />
            <meshStandardMaterial color="#c9ccd0" metalness={0.9} roughness={0.2} />
          </mesh>

          {/* Upper arm link */}
          <mesh position={[0, 0.4, 0]} rotation={[0, 0, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.8, 16]} />
            <meshStandardMaterial color="#9aa0a6" metalness={0.8} roughness={0.3} />
          </mesh>

          {/* Elbow joint (J3) */}
          <group ref={j3Ref} position={[0, 0.8, 0]}>
            <mesh>
              <sphereGeometry args={[0.12, 32, 32]} />
              <meshStandardMaterial color="#c9ccd0" metalness={0.9} roughness={0.2} />
            </mesh>

            {/* Forearm link */}
            <mesh position={[0, 0.35, 0]}>
              <cylinderGeometry args={[0.07, 0.07, 0.7, 16]} />
              <meshStandardMaterial color="#9aa0a6" metalness={0.8} roughness={0.3} />
            </mesh>

            {/* Wrist (J4) */}
            <group ref={j4Ref} position={[0, 0.7, 0]}>
              <mesh>
                <sphereGeometry args={[0.1, 32, 32]} />
                <meshStandardMaterial color="#c9ccd0" metalness={0.9} roughness={0.2} />
              </mesh>

              {/* Wrist roll (J5) */}
              <group ref={j5Ref} position={[0, 0.15, 0]}>
                <mesh>
                  <cylinderGeometry args={[0.06, 0.06, 0.15, 16]} />
                  <meshStandardMaterial color="#2e2f33" metalness={0.6} roughness={0.4} />
                </mesh>

                {/* Gripper (J6) */}
                <group position={[0, 0.15, 0]}>
                  {/* Gripper jaws */}
                  <mesh position={[0, 0.1, 0.08]}>
                    <boxGeometry args={[0.08, 0.2, 0.03]} />
                    <meshStandardMaterial color="#f47230" />
                  </mesh>
                  <mesh position={[0, 0.1, -0.08]}>
                    <boxGeometry args={[0.08, 0.2, 0.03]} />
                    <meshStandardMaterial color="#f47230" />
                  </mesh>

                  {/* Camera mount */}
                  <mesh position={[0.1, 0, 0]}>
                    <boxGeometry args={[0.08, 0.08, 0.08]} />
                    <meshStandardMaterial color="#1f6b3a" />
                  </mesh>
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>

      {/* Base platform */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.4, 0.5, 0.1, 32]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.7} />
      </mesh>
    </group>
  );
}

export default function ArmScene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[3, 2, 3]} fov={50} />
      <OrbitControls
        enablePan={false}
        minDistance={2}
        maxDistance={8}
        maxPolarAngle={Math.PI / 2}
      />
      <ambientLight intensity={0.5} />
      <spotLight position={[3, 5, 3]} intensity={1.5} castShadow />
      <spotLight position={[-3, 5, 3]} intensity={0.8} />
      <pointLight position={[0, 2, 0]} intensity={0.5} color="#14b8a6" />
      <Environment preset="studio" />

      <RobotArm />

      {/* Floor */}
      <mesh position={[0, -0.05, 0]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6, 6]} />
        <meshStandardMaterial color="#0a0c10" roughness={0.9} />
      </mesh>

      <gridHelper args={[6, 20, "#333333", "#1a1a1a"]} position={[0, -0.05, 0]} />
    </>
  );
}

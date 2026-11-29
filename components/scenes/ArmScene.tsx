"use client";

import { useRef, useState, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, PerspectiveCamera, OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";

// Wren 6-DOF arm with realistic proportions from the CAD
function WrenArm() {
  const armRef = useRef<THREE.Group>(null);
  const j1Ref = useRef<THREE.Group>(null);
  const j2Ref = useRef<THREE.Group>(null);
  const j3Ref = useRef<THREE.Group>(null);
  const j4Ref = useRef<THREE.Group>(null);
  const j5Ref = useRef<THREE.Group>(null);
  const j6Ref = useRef<THREE.Group>(null);
  
  const [targetPos, setTargetPos] = useState(new THREE.Vector3(1.2, 1.5, 0));
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handleChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const { viewport } = useThree();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMouseMove = (event: MouseEvent) => {
      const x = ((event.clientX / window.innerWidth) * 2 - 1) * viewport.width / 2.5;
      const y = (-(event.clientY / window.innerHeight) * 2 + 1) * viewport.height / 2.5;
      
      setTargetPos(new THREE.Vector3(
        Math.max(-1.5, Math.min(1.5, x)),
        Math.max(0.6, Math.min(2.2, y + 1)),
        0
      ));
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [prefersReducedMotion, viewport]);

  useFrame(() => {
    if (!j1Ref.current || !j2Ref.current || !j3Ref.current || prefersReducedMotion) return;

    // Inverse kinematics for 2-link planar arm
    const baseToTarget = new THREE.Vector2(targetPos.x, targetPos.z);
    const targetAngle = Math.atan2(baseToTarget.y, baseToTarget.x);
    
    j1Ref.current.rotation.y = THREE.MathUtils.lerp(
      j1Ref.current.rotation.y,
      targetAngle,
      0.06
    );

    const l1 = 0.9; // Upper arm
    const l2 = 0.8; // Forearm
    const dist = Math.sqrt(targetPos.x * targetPos.x + targetPos.z * targetPos.z);
    const height = targetPos.y - 0.6;
    const reach = Math.min(Math.sqrt(dist * dist + height * height), l1 + l2 - 0.1);
    
    const cosAngle2 = Math.max(-1, Math.min(1, (reach * reach - l1 * l1 - l2 * l2) / (2 * l1 * l2)));
    const angle2 = Math.acos(cosAngle2);
    
    const alpha = Math.atan2(height, dist);
    const beta = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + reach * reach - l2 * l2) / (2 * l1 * reach))));
    const angle1 = alpha + beta;

    j2Ref.current.rotation.z = THREE.MathUtils.lerp(
      j2Ref.current.rotation.z,
      angle1 - Math.PI / 2,
      0.06
    );

    j3Ref.current.rotation.z = THREE.MathUtils.lerp(
      j3Ref.current.rotation.z,
      Math.PI - angle2,
      0.06
    );

    // Wrist compensates to keep gripper level
    if (j4Ref.current) {
      const wristAngle = -(angle1 + (Math.PI - angle2) - Math.PI / 2);
      j4Ref.current.rotation.z = THREE.MathUtils.lerp(
        j4Ref.current.rotation.z,
        wristAngle,
        0.06
      );
    }
  });

  const servoColor = "#2e2f33";
  const metalColor = "#9aa0a6";
  const linkColor = "#7a8288";
  const gripperColor = "#f47230";
  const boardColor = "#1f6b3a";

  return (
    <group ref={armRef} position={[0, 0, 0]}>
      {/* Base (J1 - Yaw) with realistic Waveshare board */}
      <group ref={j1Ref}>
        {/* Base housing */}
        <mesh position={[0, 0.3, 0]} castShadow>
          <cylinderGeometry args={[0.35, 0.4, 0.6, 32]} />
          <meshStandardMaterial color={servoColor} metalness={0.6} roughness={0.4} />
        </mesh>
        
        {/* Circuit board on base */}
        <mesh position={[0, 0.65, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <boxGeometry args={[0.5, 0.35, 0.02]} />
          <meshStandardMaterial color={boardColor} roughness={0.6} />
        </mesh>

        {/* Shoulder mount (J2) */}
        <group ref={j2Ref} position={[0, 0.6, 0]}>
          {/* Servo housing */}
          <mesh position={[0, 0, -0.1]} castShadow>
            <boxGeometry args={[0.3, 0.25, 0.25]} />
            <meshStandardMaterial color={servoColor} metalness={0.6} roughness={0.4} />
          </mesh>

          {/* Upper arm link with beveled edges */}
          <mesh position={[0, 0.45, 0]} castShadow>
            <boxGeometry args={[0.12, 0.9, 0.08]} />
            <meshStandardMaterial color={linkColor} metalness={0.7} roughness={0.35} />
          </mesh>
          
          {/* Servo accent stripes */}
          <mesh position={[0, 0.3, 0.05]}>
            <boxGeometry args={[0.13, 0.03, 0.02]} />
            <meshStandardMaterial color="#ff4444" roughness={0.3} />
          </mesh>

          {/* Elbow joint (J3) */}
          <group ref={j3Ref} position={[0, 0.9, 0]}>
            {/* Elbow servo */}
            <mesh castShadow>
              <boxGeometry args={[0.26, 0.22, 0.22]} />
              <meshStandardMaterial color={servoColor} metalness={0.6} roughness={0.4} />
            </mesh>

            {/* Forearm link */}
            <mesh position={[0, 0.4, 0]} castShadow>
              <boxGeometry args={[0.11, 0.8, 0.075]} />
              <meshStandardMaterial color={linkColor} metalness={0.7} roughness={0.35} />
            </mesh>

            {/* Wrist (J4) */}
            <group ref={j4Ref} position={[0, 0.8, 0]}>
              {/* Wrist servo housing */}
              <mesh castShadow>
                <boxGeometry args={[0.2, 0.18, 0.18]} />
                <meshStandardMaterial color={servoColor} metalness={0.6} roughness={0.4} />
              </mesh>

              {/* Wrist roll (J5) */}
              <group ref={j5Ref} position={[0, 0.15, 0]}>
                <mesh>
                  <cylinderGeometry args={[0.07, 0.07, 0.18, 24]} />
                  <meshStandardMaterial color={metalColor} metalness={0.8} roughness={0.3} />
                </mesh>

                {/* Gripper mount (J6) */}
                <group ref={j6Ref} position={[0, 0.15, 0]}>
                  {/* Gripper housing with rack-and-pinion mechanism */}
                  <mesh position={[0, 0.08, 0]} castShadow>
                    <boxGeometry args={[0.16, 0.16, 0.12]} />
                    <meshStandardMaterial color={gripperColor} roughness={0.5} />
                  </mesh>

                  {/* Parallel gripper jaws (rack fingers) */}
                  <mesh position={[0, 0.16, 0.12]} castShadow>
                    <boxGeometry args={[0.08, 0.3, 0.025]} />
                    <meshStandardMaterial color={gripperColor} roughness={0.5} />
                  </mesh>
                  <mesh position={[0, 0.16, -0.12]} castShadow>
                    <boxGeometry args={[0.08, 0.3, 0.025]} />
                    <meshStandardMaterial color={gripperColor} roughness={0.5} />
                  </mesh>

                  {/* Gripper tips */}
                  <mesh position={[0, 0.32, 0.13]}>
                    <boxGeometry args={[0.09, 0.02, 0.02]} />
                    <meshStandardMaterial color="#222222" roughness={0.3} />
                  </mesh>
                  <mesh position={[0, 0.32, -0.13]}>
                    <boxGeometry args={[0.09, 0.02, 0.02]} />
                    <meshStandardMaterial color="#222222" roughness={0.3} />
                  </mesh>

                  {/* Camera mount */}
                  <mesh position={[0.12, 0.08, 0]} castShadow>
                    <boxGeometry args={[0.08, 0.1, 0.1]} />
                    <meshStandardMaterial color={boardColor} roughness={0.6} />
                  </mesh>
                  
                  {/* Camera lens */}
                  <mesh position={[0.16, 0.08, 0]}>
                    <cylinderGeometry args={[0.025, 0.025, 0.02, 16]} />
                    <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.1} />
                  </mesh>
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>

      {/* Base platform */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <cylinderGeometry args={[0.45, 0.5, 0.08, 32]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
      </mesh>
      
      {/* Mounting screws on base */}
      {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((angle, i) => (
        <mesh
          key={i}
          position={[Math.cos(angle) * 0.38, 0.04, Math.sin(angle) * 0.38]}
        >
          <cylinderGeometry args={[0.015, 0.015, 0.01, 16]} />
          <meshStandardMaterial color={metalColor} metalness={0.9} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

export default function ArmScene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[2.5, 1.8, 2.5]} fov={45} />
      <OrbitControls
        enablePan={false}
        minDistance={2.5}
        maxDistance={8}
        maxPolarAngle={Math.PI / 2}
        target={[0, 1, 0]}
      />
      <ambientLight intensity={0.6} />
      <spotLight position={[4, 6, 4]} intensity={2} angle={0.3} penumbra={0.5} castShadow />
      <spotLight position={[-4, 5, 4]} intensity={1.2} angle={0.3} />
      <pointLight position={[0, 2.5, 2]} intensity={0.6} color="#14b8a6" />
      <Environment preset="studio" />

      <WrenArm />

      {/* Floor with subtle pattern */}
      <mesh position={[0, -0.05, 0]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color="#0a0c10" roughness={0.9} />
      </mesh>

      {/* Grid */}
      <gridHelper args={[8, 32, "#14b8a6", "#1a1f24"]} position={[0, -0.04, 0]} />
      
      {/* Info label */}
      <Html position={[0, 2.5, 0]} center distanceFactor={8}>
        <div className="font-mono text-xs text-teal bg-background/90 px-3 py-2 rounded backdrop-blur-sm pointer-events-none">
          <div>Wren 6-DOF Arm</div>
          <div className="text-foreground/60 mt-1">Move cursor to control reach</div>
        </div>
      </Html>
    </>
  );
}

"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useMemo } from "react";
import HeroScene from "@/components/scenes/HeroScene";
import HanoiScene from "@/components/scenes/HanoiScene";
import ArmScene from "@/components/scenes/ArmScene";
import ArgusScene from "@/components/scenes/ArgusScene";

interface StageProps {
  selectedProject: string | null;
}

export default function Stage({ selectedProject }: StageProps) {
  const SceneComponent = useMemo(() => {
    switch (selectedProject) {
      case "hanoi":
        return HanoiScene;
      case "arm":
        return ArmScene;
      case "argus":
        return ArgusScene;
      case "about":
      case "contact":
      default:
        return HeroScene;
    }
  }, [selectedProject]);

  return (
    <div className="fixed inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={["#0a0c10"]} />
        <Suspense fallback={null}>
          <SceneComponent />
        </Suspense>
      </Canvas>
    </div>
  );
}

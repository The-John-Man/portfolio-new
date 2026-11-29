"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Index from "@/components/ui/Index";
import Drawer from "@/components/ui/Drawer";
import Intro from "@/components/ui/Intro";

const Stage = dynamic(() => import("@/components/stage/Stage"), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-background" />,
});

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem("hasSeenIntro");
    if (hasSeenIntro) {
      setShowIntro(false);
    }
  }, []);

  const handleEnter = () => {
    sessionStorage.setItem("hasSeenIntro", "true");
    setShowIntro(false);
  };

  const handleProjectSelect = (projectId: string) => {
    setSelectedProject(projectId);
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
  };

  if (showIntro) {
    return <Intro onEnter={handleEnter} />;
  }

  return (
    <main className="relative w-screen h-screen overflow-hidden">
      <Stage selectedProject={selectedProject} />
      <Index onProjectSelect={handleProjectSelect} />
      <Drawer
        isOpen={drawerOpen}
        onClose={handleCloseDrawer}
        projectId={selectedProject}
      />
    </main>
  );
}

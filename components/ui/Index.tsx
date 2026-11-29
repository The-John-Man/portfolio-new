"use client";

import { useState, useEffect } from "react";

interface IndexProps {
  onProjectSelect: (projectId: string) => void;
}

const projects = [
  {
    id: "about",
    number: "01",
    title: "About",
    description: "Mechatronics Engineering student",
    path: null,
  },
  {
    id: "hanoi",
    number: "02",
    title: "Tower of Hanoi Gantry",
    description: "VEX IQ robot with four-bar lift mechanism",
    path: "/projects/hanoi",
  },
  {
    id: "arm",
    number: "03",
    title: "Wren 6-DOF Robot Arm",
    description: "Custom robotic arm with inverse kinematics",
    path: "/projects/wren",
  },
  {
    id: "argus",
    number: "04",
    title: "ARGUS Tracking Drone",
    description: "Autonomous target-tracking quadcopter",
    path: "/projects/argus",
  },
  {
    id: "contact",
    number: "05",
    title: "Get in Touch",
    description: "Connect with me",
    path: null,
  },
];

export default function Index({ onProjectSelect }: IndexProps) {
  const [mounted, setMounted] = useState(false);
  const [nameComplete, setNameComplete] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setNameComplete(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed left-0 top-0 h-screen w-full md:w-[420px] bg-paper/95 backdrop-blur-sm z-30 overflow-y-auto">
      <div className="p-8 space-y-8">
        <header className="space-y-2">
          <h1
            className={`text-3xl font-mono font-bold transition-opacity duration-500 ${
              mounted ? "opacity-100" : "opacity-0"
            }`}
          >
            John Manuel
            <span
              className={`inline-block w-0.5 h-8 bg-teal ml-1 ${
                nameComplete ? "animate-pulse" : ""
              }`}
            />
          </h1>
          <div className="text-sm text-foreground/60 space-y-1">
            <p>Mechatronics Engineering · University of Waterloo</p>
            <p>Seeking Summer 2027 internship</p>
          </div>
        </header>

        <nav className="space-y-1">
          {projects.map((project, index) => (
            <button
              key={project.id}
              onClick={() => onProjectSelect(project.id)}
              className="w-full text-left p-4 rounded-lg hover:bg-background/50 transition-all group"
              style={{
                animationDelay: `${index * 100}ms`,
                animation: mounted ? "fadeIn 0.5s ease-out forwards" : "none",
                opacity: mounted ? 1 : 0,
              }}
            >
              <div className="flex items-start gap-4">
                <span className="font-mono text-teal text-sm mt-1">
                  {project.number}
                </span>
                <div className="flex-1">
                  <h3 className="font-mono font-semibold group-hover:text-teal transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-foreground/60 mt-1">
                    {project.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </nav>

        <footer className="pt-8 border-t border-foreground/10 space-y-3">
          <div className="flex gap-4 text-sm">
            <a
              href="https://github.com/The-John-Man"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/60 hover:text-teal transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/johnmanuel123"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/60 hover:text-teal transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

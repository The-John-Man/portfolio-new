"use client";

import { useEffect } from "react";
import Link from "next/link";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string | null;
}

const projectData: Record<
  string,
  {
    title: string;
    description: string;
    specs: Array<{ label: string; value: string }>;
    details: string[];
    link?: string;
  }
> = {
  about: {
    title: "About John Manuel",
    description:
      "Mechatronics Engineering student at the University of Waterloo with a passion for robotics, autonomous systems, and mechanical design.",
    specs: [
      { label: "Education", value: "University of Waterloo" },
      { label: "Program", value: "Mechatronics Engineering" },
      { label: "Focus", value: "Robotics & Autonomous Systems" },
    ],
    details: [
      "10+ years experience building custom RC vehicles",
      "Proficient in SolidWorks, Arduino, Python, and motor control",
      "Member of Midnight Sun solar car design team",
      "Machine shop certified (band saw, mill, lathe, drill press)",
    ],
  },
  hanoi: {
    title: "Tower of Hanoi Gantry Robot",
    description:
      "Co-designed VEX IQ gantry robot that solves the Tower of Hanoi puzzle using a four-bar linkage lift and two-jaw gripper on a fixed-bridge gantry system.",
    specs: [
      { label: "Frame", value: "Fixed-bridge gantry" },
      { label: "Lift", value: "Four-bar linkage" },
      { label: "End Effector", value: "Two-jaw gripper" },
    ],
    details: [
      "Developed for MTE 100/121 at University of Waterloo",
      "Four-bar mechanism maintains gripper orientation during vertical travel",
      "Programmed optimal recursive solution (2ⁿ-1 moves)",
      "Demonstrates parallel-motion linkage and mechatronic integration",
    ],
    link: "/projects/hanoi",
  },
  arm: {
    title: "Wren 6-DOF Robot Arm",
    description:
      "Custom-built 6 degree-of-freedom robotic arm featuring precision servo actuation, parallel rack-and-pinion gripper, and camera integration.",
    specs: [
      { label: "Axes", value: "6 DOF (J1-J6)" },
      { label: "Actuation", value: "Servo motors" },
      { label: "Controller", value: "Waveshare driver board" },
    ],
    details: [
      "Joint configuration: J1 yaw, J2 shoulder, J3 elbow, J4 wrist, J5 roll, J6 grip",
      "Parallel rack-and-pinion gripper mechanism",
      "Integrated camera mount for vision applications",
      "ISO standard fasteners throughout",
    ],
    link: "/projects/wren",
  },
  argus: {
    title: "ARGUS Target-Tracking Drone",
    description:
      "Custom-built autonomous quadcopter featuring OAK-D Lite depth camera and Raspberry Pi 5 compute for real-time target detection and tracking.",
    specs: [
      { label: "Frame", value: "TBS Source One V5.1" },
      { label: "Motors", value: "4× Emax ECO II 2207 1900KV" },
      { label: "Compute", value: "Raspberry Pi 5 + OAK-D Lite" },
    ],
    details: [
      "927g ready-to-fly weight (some weights est.)",
      "OAK-D Lite stereo depth camera for 3D perception",
      "MicoAir743 V2 flight controller with ELRS receiver",
      "TF-Luna rangefinder for precision altitude hold",
      "~12 minute flight time at walking pace",
    ],
    link: "/projects/argus",
  },
  contact: {
    title: "Get in Touch",
    description: "Open to Summer 2027 internship opportunities (May-August).",
    specs: [
      { label: "GitHub", value: "The-John-Man" },
      { label: "LinkedIn", value: "johnmanuel123" },
      { label: "Availability", value: "Summer 2027" },
    ],
    details: [
      "Interested in mechatronics, robotics, and autonomous systems",
      "Experience with CAD, embedded systems, and motor control",
      "Open to co-op positions in automotive, aerospace, or robotics",
    ],
  },
};

export default function Drawer({ isOpen, onClose, projectId }: DrawerProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!projectId || !projectData[projectId]) {
    return null;
  }

  const project = projectData[projectId];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <div
        className={`fixed right-0 top-0 h-screen w-full md:w-[540px] bg-paper z-50 transform transition-transform duration-700 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } overflow-y-auto`}
      >
        <div className="p-8">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-background/50 hover:bg-background flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 4L16 16M16 4L4 16" />
            </svg>
          </button>

          <div className="mt-12 space-y-6">
            <div>
              <h2 className="text-2xl font-mono font-bold mb-2">
                {project.title}
              </h2>
              <p className="text-foreground/70">{project.description}</p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-mono text-teal uppercase tracking-wider">
                Specifications
              </h3>
              <div className="space-y-2">
                {project.specs.map((spec, index) => (
                  <div
                    key={index}
                    className="flex justify-between py-2 border-b border-foreground/10"
                  >
                    <span className="text-foreground/60 text-sm">
                      {spec.label}
                    </span>
                    <span className="text-sm font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-mono text-teal uppercase tracking-wider">
                Details
              </h3>
              <ul className="space-y-2">
                {project.details.map((detail, index) => (
                  <li key={index} className="text-sm text-foreground/70 pl-4">
                    <span className="text-purple mr-2">•</span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            {project.link && (
              <div className="pt-6">
                <Link
                  href={project.link}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-teal hover:bg-teal-dark transition-colors rounded-lg font-mono"
                  onClick={onClose}
                >
                  View Full Project →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

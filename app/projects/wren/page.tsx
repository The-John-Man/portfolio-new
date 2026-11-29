"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

const ArmScene = dynamic(() => import("@/components/scenes/ArmScene"), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-background" />,
});

export default function WrenPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="relative w-full h-[70vh] md:h-screen">
        <Suspense fallback={<div className="w-full h-full bg-background" />}>
          <div className="absolute inset-0">
            <ArmScene />
          </div>
        </Suspense>

        <Link
          href="/"
          className="absolute top-6 left-6 z-10 px-4 py-2 bg-paper/90 backdrop-blur-sm rounded-lg hover:bg-paper transition-colors font-mono text-sm"
        >
          ← Back
        </Link>
      </div>

      <div className="relative z-10 bg-paper">
        <div className="max-w-4xl mx-auto px-6 md:px-8 py-16 space-y-12">
          <header className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-mono font-bold">
              Wren 6-DOF Robot Arm
            </h1>
            <p className="text-xl text-foreground/70">
              Custom-built 6 degree-of-freedom robotic arm featuring precision servo actuation, parallel rack-and-pinion gripper, and camera integration.
            </p>
          </header>

          <div className="grid md:grid-cols-3 gap-6 py-8 border-y border-foreground/10">
            <div>
              <div className="text-sm text-teal font-mono mb-2">Axes</div>
              <div>6 DOF (J1-J6)</div>
            </div>
            <div>
              <div className="text-sm text-teal font-mono mb-2">Actuation</div>
              <div>Servo motors</div>
            </div>
            <div>
              <div className="text-sm text-teal font-mono mb-2">Controller</div>
              <div>Waveshare driver board</div>
            </div>
          </div>

          <section className="space-y-4">
            <h2 className="text-2xl font-mono font-semibold">Overview</h2>
            <p className="text-foreground/80 leading-relaxed">
              Wren is a custom 6-DOF robotic arm designed for precision manipulation tasks. The joint configuration includes J1 (yaw base), J2 (shoulder), J3 (elbow), J4 (wrist pitch), J5 (wrist roll), and J6 (gripper actuation), providing a full range of motion for pick-and-place operations.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-mono font-semibold">Joint Configuration</h2>
            <ul className="space-y-3 text-foreground/80">
              <li className="flex gap-3">
                <span className="text-purple mt-1">•</span>
                <span><strong>J1 (Yaw)</strong> — Base rotation, provides horizontal workspace coverage</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple mt-1">•</span>
                <span><strong>J2 (Shoulder)</strong> — Primary vertical reach joint</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple mt-1">•</span>
                <span><strong>J3 (Elbow)</strong> — Extends/retracts the forearm</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple mt-1">•</span>
                <span><strong>J4 (Wrist Pitch)</strong> — Orients the gripper angle</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple mt-1">•</span>
                <span><strong>J5 (Wrist Roll)</strong> — Rotates the end effector</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple mt-1">•</span>
                <span><strong>J6 (Gripper)</strong> — Parallel rack-and-pinion mechanism</span>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-mono font-semibold">Design Features</h2>
            <p className="text-foreground/80 leading-relaxed">
              The arm uses a <strong>parallel rack-and-pinion gripper</strong> mechanism for reliable, symmetric grasping. This design provides consistent grip force across the jaw travel range and allows for repeatable pick operations. The gripper housing is integrated with an <strong>ISO fastener</strong> mounting system throughout the assembly, enabling modular upgrades and repairs.
            </p>
            <p className="text-foreground/80 leading-relaxed">
              A <strong>camera mount</strong> is integrated near the end effector for vision-guided manipulation tasks. The Waveshare servo driver board provides multi-channel control with programmable position feedback, enabling coordinated motion across all six joints.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-mono font-semibold">Interactive Demo</h2>
            <p className="text-foreground/80 leading-relaxed">
              Move your cursor to see real-time <strong>inverse kinematics</strong> in action. The arm calculates joint angles to reach the target position while respecting workspace limits and joint constraints. This demonstrates the core challenge of robotic manipulation: converting desired end-effector poses into joint-space commands.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-mono font-semibold">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {["6-DOF kinematics", "Servo control", "Waveshare driver", "Rack-and-pinion", "ISO fasteners", "Camera integration"].map((tech) => (
                <span key={tech} className="px-3 py-1 bg-background rounded text-sm font-mono">
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <footer className="pt-8 border-t border-foreground/10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-teal hover:gap-3 transition-all"
            >
              <span>← Back to portfolio</span>
            </Link>
          </footer>
        </div>
      </div>
    </main>
  );
}

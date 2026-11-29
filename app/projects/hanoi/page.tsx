"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

const HanoiScene = dynamic(() => import("@/components/scenes/HanoiScene"), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-background" />,
});

export default function HanoiPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* 3D Scene */}
      <div className="relative w-full h-[70vh] md:h-screen">
        <Suspense fallback={<div className="w-full h-full bg-background" />}>
          <div className="absolute inset-0">
            <HanoiScene />
          </div>
        </Suspense>

        {/* Back button */}
        <Link
          href="/"
          className="absolute top-6 left-6 z-10 px-4 py-2 bg-paper/90 backdrop-blur-sm rounded-lg hover:bg-paper transition-colors font-mono text-sm"
        >
          ← Back
        </Link>
      </div>

      {/* Content */}
      <div className="relative z-10 bg-paper">
        <div className="max-w-4xl mx-auto px-6 md:px-8 py-16 space-y-12">
          <header className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-mono font-bold">
              Tower of Hanoi Gantry Robot
            </h1>
            <p className="text-xl text-foreground/70">
              A VEX IQ gantry robot that solves the Tower of Hanoi puzzle using a four-bar linkage lift and two-jaw gripper on a fixed-bridge gantry system.
            </p>
          </header>

          <div className="grid md:grid-cols-3 gap-6 py-8 border-y border-foreground/10">
            <div>
              <div className="text-sm text-teal font-mono mb-2">Frame</div>
              <div>Fixed-bridge gantry</div>
            </div>
            <div>
              <div className="text-sm text-teal font-mono mb-2">Lift Mechanism</div>
              <div>Four-bar linkage</div>
            </div>
            <div>
              <div className="text-sm text-teal font-mono mb-2">End Effector</div>
              <div>Two-jaw gripper</div>
            </div>
          </div>

          <section className="space-y-4">
            <h2 className="text-2xl font-mono font-semibold">Overview</h2>
            <p className="text-foreground/80 leading-relaxed">
              Co-designed for <strong>MTE 100 / MTE 121</strong> at the University of Waterloo (Stream 8, Group 28), this VEX IQ gantry robot demonstrates fundamental mechatronics principles through the classic Tower of Hanoi puzzle. The system features a fixed-bridge gantry with vertical supports, a traveling trolley, and a parallel four-bar linkage that maintains gripper orientation during vertical travel.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-mono font-semibold">Key Features</h2>
            <ul className="space-y-3 text-foreground/80">
              <li className="flex gap-3">
                <span className="text-purple mt-1">•</span>
                <span><strong>Four-bar mechanism</strong> keeps the gripper level throughout the lift cycle, demonstrating parallel-motion linkage design</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple mt-1">•</span>
                <span><strong>Two-jaw gripper</strong> with controlled opening/closing for reliable disc handling</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple mt-1">•</span>
                <span><strong>Programmed optimal solution</strong> using the recursive algorithm (2ⁿ-1 moves)</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple mt-1">•</span>
                <span><strong>VEX IQ platform</strong> showcasing motor control and sensor integration</span>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-mono font-semibold">Design Highlights</h2>
            <p className="text-foreground/80 leading-relaxed">
              The four-bar linkage is the mechanical heart of the system. By maintaining parallel upper and lower links, the gripper remains level regardless of lift height, ensuring discs are picked and placed cleanly. The fixed-bridge gantry provides a stable work envelope, with the trolley traveling along the horizontal beam to position the gripper over each of the three pegs.
            </p>
            <p className="text-foreground/80 leading-relaxed">
              The control system implements the classic recursive Hanoi algorithm, coordinating X-axis (trolley), Z-axis (lift), and gripper actuation to solve the puzzle efficiently. Each move is a choreographed sequence: travel to source peg, descend, grip, ascend, travel to destination, descend, release, ascend.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-mono font-semibold">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {["VEX IQ", "Four-bar linkage", "Gantry system", "Motor control", "MTE 100/121"].map((tech) => (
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

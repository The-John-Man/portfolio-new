"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

const ArgusScene = dynamic(() => import("@/components/scenes/ArgusScene"), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-background" />,
});

export default function ArgusPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="relative w-full h-[70vh] md:h-screen">
        <Suspense fallback={<div className="w-full h-full bg-background" />}>
          <div className="absolute inset-0">
            <ArgusScene />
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
              ARGUS Target-Tracking Drone
            </h1>
            <p className="text-xl text-foreground/70">
              Custom-built autonomous quadcopter featuring OAK-D Lite depth camera and Raspberry Pi 5 compute for real-time target detection and tracking.
            </p>
          </header>

          <div className="grid md:grid-cols-3 gap-6 py-8 border-y border-foreground/10">
            <div>
              <div className="text-sm text-teal font-mono mb-2">Frame</div>
              <div>TBS Source One V5.1</div>
            </div>
            <div>
              <div className="text-sm text-teal font-mono mb-2">Motors</div>
              <div>4× Emax ECO II 2207 1900KV</div>
            </div>
            <div>
              <div className="text-sm text-teal font-mono mb-2">Compute</div>
              <div>Raspberry Pi 5 + OAK-D Lite</div>
            </div>
          </div>

          <section className="space-y-4">
            <h2 className="text-2xl font-mono font-semibold">Overview</h2>
            <p className="text-foreground/80 leading-relaxed">
              ARGUS is a custom quadcopter built for autonomous target tracking. The build centers on a <strong>TBS Source One V5.1 frame</strong> (226mm wheelbase), combining robust carbon fiber construction with an integrated electronics stack optimized for onboard AI inference and depth perception.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-mono font-semibold">System Architecture</h2>
            <ul className="space-y-3 text-foreground/80">
              <li className="flex gap-3">
                <span className="text-purple mt-1">•</span>
                <span><strong>OAK-D Lite</strong> provides stereo depth (75mm baseline) and RGB vision for 3D perception</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple mt-1">•</span>
                <span><strong>Raspberry Pi 5 (8GB)</strong> runs target detection and tracking algorithms with low latency</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple mt-1">•</span>
                <span><strong>MicoAir743 V2 flight controller</strong> handles stabilization and motor control</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple mt-1">•</span>
                <span><strong>Skystars KO45 4-in-1 ESC</strong> drives the motors with smooth throttle response</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple mt-1">•</span>
                <span><strong>TF-Luna rangefinder</strong> provides precision altitude hold for stable tracking</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple mt-1">•</span>
                <span><strong>ELRS RP1 receiver</strong> for long-range, low-latency RC control</span>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-mono font-semibold">Flight Performance</h2>
            <p className="text-foreground/80 leading-relaxed">
              Ready-to-fly weight is <strong>927g</strong> (some weights estimated, as marked in the BOM). With a 4S 4500mAh battery, the drone achieves approximately <strong>12 minutes of flight time</strong> at walking pace, balancing endurance with the power demands of onboard compute and camera systems.
            </p>
            <p className="text-foreground/80 leading-relaxed">
              The <strong>Emax ECO II 2207 1900KV motors</strong> on 5-inch props provide ample thrust-to-weight for responsive tracking maneuvers while maintaining efficiency. The active-cooled Pi 5 ensures sustained inference performance even during extended flights.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-mono font-semibold">Design Considerations</h2>
            <p className="text-foreground/80 leading-relaxed">
              The build prioritizes <strong>weight distribution</strong> with the battery mounted below the center stack and the camera at the front for minimal pitch moment. The TBS Source One frame's modular design allows easy access to the electronics stack for tuning and upgrades.
            </p>
            <p className="text-foreground/80 leading-relaxed">
              At 927g, the drone requires <strong>registration and a Basic Operations certificate</strong> in Canada (over 250g limit). The design focuses on educational and research applications, demonstrating autonomous perception and tracking in a controlled environment.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-mono font-semibold">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {["OAK-D Lite", "Raspberry Pi 5", "TBS Source One", "ELRS", "MicoAir743", "Skystars ESC", "TF-Luna", "4S LiPo"].map((tech) => (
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

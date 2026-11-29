"use client";

import { useEffect, useRef } from "react";

interface IntroProps {
  onEnter: () => void;
}

export default function Intro({ onEnter }: IntroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const traces: Array<{
      x: number;
      y: number;
      targetX: number;
      targetY: number;
      progress: number;
      color: string;
    }> = [];

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const startDist = Math.min(canvas.width, canvas.height) * 0.6;
      traces.push({
        x: centerX + Math.cos(angle) * startDist,
        y: centerY + Math.sin(angle) * startDist,
        targetX: centerX,
        targetY: centerY,
        progress: 0,
        color: i % 2 === 0 ? "#14b8a6" : "#a855f7",
      });
    }

    let animationId: number;
    let startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const duration = 2000;

      ctx.fillStyle = "#0a0c10";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      traces.forEach((trace) => {
        trace.progress = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - trace.progress, 3);

        const currentX = trace.x + (trace.targetX - trace.x) * eased;
        const currentY = trace.y + (trace.targetY - trace.y) * eased;

        ctx.strokeStyle = trace.color;
        ctx.lineWidth = 2;
        ctx.shadowBlur = 10;
        ctx.shadowColor = trace.color;
        ctx.beginPath();
        ctx.moveTo(trace.x, trace.y);
        ctx.lineTo(currentX, currentY);
        ctx.stroke();

        ctx.fillStyle = trace.color;
        ctx.shadowBlur = 20;
        ctx.beginPath();
        ctx.arc(currentX, currentY, 4, 0, Math.PI * 2);
        ctx.fill();
      });

      if (elapsed < duration) {
        animationId = requestAnimationFrame(animate);
      }
    };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion) {
      animate();
    } else {
      ctx.fillStyle = "#0a0c10";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
        aria-hidden="true"
      />
      <div className="relative z-10 text-center space-y-6">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          <span className="text-teal">JOHN</span>{" "}
          <span className="text-purple">MANUEL</span>
        </h1>
        <p className="text-xl text-foreground/70">
          Mechatronics · Robots · Drones
        </p>
        <button
          onClick={onEnter}
          className="mt-8 px-8 py-3 bg-teal hover:bg-teal-dark transition-colors rounded-lg font-mono text-lg"
        >
          Enter
        </button>
      </div>
    </div>
  );
}

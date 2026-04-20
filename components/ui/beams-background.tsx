"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface BeamsBackgroundProps {
  className?: string;
}

export function BeamsBackground({ className }: BeamsBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", resize);
    resize();

    const beams = Array.from({ length: 6 }, (_, i) => ({
      x: (canvas.width / 6) * i + canvas.width / 12,
      angle: -Math.PI / 3 + (Math.random() * Math.PI) / 6,
      speed: 0.0003 + Math.random() * 0.0002,
      opacity: 0.04 + Math.random() * 0.04,
    }));

    const draw = () => {
      t += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      beams.forEach((beam) => {
        const grad = ctx.createLinearGradient(
          beam.x,
          canvas.height,
          beam.x + Math.cos(beam.angle + t * beam.speed) * canvas.height * 1.5,
          0
        );
        grad.addColorStop(0, `rgba(200,184,154,0)`);
        grad.addColorStop(0.4, `rgba(200,184,154,${beam.opacity})`);
        grad.addColorStop(1, `rgba(200,184,154,0)`);

        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={cn("absolute inset-0 w-full h-full pointer-events-none", className)}
    />
  );
}

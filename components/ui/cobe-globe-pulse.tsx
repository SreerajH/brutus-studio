"use client";

import { useEffect, useRef } from "react";
import createGlobe from "cobe";
import { cn } from "@/lib/utils";

interface MarkerLocation {
  id: string;
  location: [number, number];
  delay: number;
}

interface GlobePulseProps {
  markers?: MarkerLocation[];
  className?: string;
}

export function GlobePulse({ markers = [], className }: GlobePulseProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const globeRef = useRef<ReturnType<typeof createGlobe> | null>(null);
  const phiRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let width = 0;
    const onResize = () => {
      width = canvas.offsetWidth;
      if (globeRef.current) {
        // destroy and recreate on resize
      }
    };
    window.addEventListener("resize", onResize);
    onResize();

    globeRef.current = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.3,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.18, 0.18, 0.16],
      markerColor: [0.78, 0.72, 0.60],
      glowColor: [0.2, 0.2, 0.18],
      markers: markers.map((m) => ({
        location: m.location,
        size: 0.06,
      })),
      onRender(state) {
        state.phi = phiRef.current;
        phiRef.current += 0.003;
        state.width = width * 2;
        state.height = width * 2;
      },
    });

    return () => {
      window.removeEventListener("resize", onResize);
      globeRef.current?.destroy();
    };
  }, [markers]);

  return (
    <div className={cn("aspect-square w-full", className)}>
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ contain: "layout paint size" }}
      />
    </div>
  );
}

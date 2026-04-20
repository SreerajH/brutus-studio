"use client";

import * as ProgressPrimitive from "@radix-ui/react-progress";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface ProgressProps {
  value?: number;
  className?: string;
}

export function Progress({ value = 0, className }: ProgressProps) {
  const [animatedValue, setAnimatedValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const observed = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !observed.current) {
          observed.current = true;
          setTimeout(() => setAnimatedValue(value), 100);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref}>
      <ProgressPrimitive.Root
        className={cn(
          "relative h-[2px] w-full overflow-hidden bg-ash rounded-none",
          className
        )}
        value={animatedValue}
      >
        <ProgressPrimitive.Indicator
          className="h-full bg-sand transition-all duration-1000 ease-out"
          style={{ width: `${animatedValue}%` }}
        />
      </ProgressPrimitive.Root>
    </div>
  );
}

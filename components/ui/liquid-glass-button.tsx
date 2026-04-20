"use client";

import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

const liquidButtonVariants = cva(
  "relative inline-flex items-center justify-center overflow-hidden font-mono tracking-[0.12em] uppercase transition-all duration-500 cursor-pointer select-none",
  {
    variants: {
      variant: {
        default:
          "border border-paper/20 bg-paper/5 text-paper backdrop-blur-sm hover:bg-paper/10 hover:border-paper/40",
        sand:
          "border border-sand/30 bg-sand/10 text-sand backdrop-blur-sm hover:bg-sand/20 hover:border-sand/60",
        solid:
          "bg-paper text-void hover:bg-ivory",
      },
      size: {
        sm: "text-[10px] px-5 py-2.5",
        md: "text-[11px] px-7 py-3.5",
        lg: "text-[12px] px-10 py-4.5",
        xxl: "text-[13px] px-12 py-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

interface LiquidButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof liquidButtonVariants> {
  asChild?: boolean;
}

export const LiquidButton = forwardRef<HTMLButtonElement, LiquidButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    if (asChild) {
      return (
        <Slot
          ref={ref}
          className={cn(liquidButtonVariants({ variant, size }), className)}
          {...props}
        >
          {children}
        </Slot>
      );
    }

    return (
      <button
        ref={ref}
        className={cn(liquidButtonVariants({ variant, size }), className)}
        {...props}
      >
        <span className="absolute inset-0 -translate-x-full hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />
        {children}
      </button>
    );
  }
);

LiquidButton.displayName = "LiquidButton";

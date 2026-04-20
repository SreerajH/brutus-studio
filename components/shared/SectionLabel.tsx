import { cn } from "@/lib/utils";

interface SectionLabelProps {
  label: string;
  className?: string;
}

export default function SectionLabel({ label, className }: SectionLabelProps) {
  return (
    <span
      className={cn(
        "font-mono text-[11px] tracking-[0.2em] text-sand uppercase",
        className
      )}
    >
      {label}
    </span>
  );
}

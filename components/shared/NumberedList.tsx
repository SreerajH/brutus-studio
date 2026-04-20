import { cn } from "@/lib/utils";

interface NumberedItem {
  title: string;
  description: string;
}

interface NumberedListProps {
  items: NumberedItem[];
  className?: string;
}

export default function NumberedList({ items, className }: NumberedListProps) {
  return (
    <ol className={cn("flex flex-col gap-10", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-8 group">
          <span className="font-mono text-[11px] tracking-[0.12em] text-sand pt-1 shrink-0 w-6">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="font-display text-[22px] font-light text-paper">{item.title}</h3>
            <p className="font-display text-[17px] text-bone leading-relaxed">{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

import { Element } from "@/types/bazi";
import { cn } from "@/lib/utils/cn";

const ELEMENT_STYLES: Record<Element, string> = {
  Wood:  "bg-wood/20 text-wood border-wood/40",
  Fire:  "bg-fire/20 text-fire border-fire/40",
  Earth: "bg-earth/20 text-earth border-earth/40",
  Metal: "bg-metal/20 text-metal border-metal/40",
  Water: "bg-water/20 text-water border-water/40",
};

const ELEMENT_SYMBOLS: Record<Element, string> = {
  Wood: "木", Fire: "火", Earth: "土", Metal: "金", Water: "水",
};

interface ElementBadgeProps {
  element: Element;
  showSymbol?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ElementBadge({ element, showSymbol = true, size = "md", className }: ElementBadgeProps) {
  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-3 py-1",
    lg: "text-base px-4 py-1.5",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border font-medium",
        ELEMENT_STYLES[element],
        sizeClasses[size],
        className
      )}
    >
      {showSymbol && <span className="font-bold">{ELEMENT_SYMBOLS[element]}</span>}
      {element}
    </span>
  );
}

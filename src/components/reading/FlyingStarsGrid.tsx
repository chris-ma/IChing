"use client";

import { FlyingStarsReading } from "@/types/reading";
import { getStarNature } from "@/lib/astrology/flying-stars";

const CELL_LABELS = [
  { dir: "SE", label: "SE" },
  { dir: "S", label: "S" },
  { dir: "SW", label: "SW" },
  { dir: "E", label: "E" },
  { dir: "C", label: "C" },
  { dir: "W", label: "W" },
  { dir: "NE", label: "NE" },
  { dir: "N", label: "N" },
  { dir: "NW", label: "NW" },
];

// Map our string keys to display grid direction keys
const DIR_MAP: Record<string, string> = {
  SE: "Southeast", S: "South", SW: "Southwest",
  E: "East", C: "Center", W: "West",
  NE: "Northeast", N: "North", NW: "Northwest",
};

function StarCell({ direction, star, isCenter }: { direction: string; star: number; isCenter: boolean }) {
  const nature = getStarNature(star);
  const bgColor = nature === "auspicious"
    ? "bg-jade/10 border-jade/30"
    : nature === "inauspicious"
    ? "bg-cinnabar/10 border-cinnabar/30"
    : "bg-gold/5 border-gold/20";

  const starColor = nature === "auspicious" ? "text-jade" : nature === "inauspicious" ? "text-cinnabar" : "text-gold/60";

  return (
    <div className={`aspect-square rounded border ${bgColor} flex flex-col items-center justify-center p-1 ${isCenter ? "ring-1 ring-gold/40" : ""}`}>
      <span className="text-xs text-gold/40 font-sans">{direction}</span>
      <span className={`text-2xl font-bold ${starColor}`}>{star}</span>
      <span className="text-xs text-gold/30">{nature === "auspicious" ? "✦" : nature === "inauspicious" ? "⚠" : "○"}</span>
    </div>
  );
}

export function FlyingStarsGrid({ flyingStars }: { flyingStars: FlyingStarsReading }) {
  const { annualStarPositions, natalStar, annualStar, annualYear } = flyingStars;

  return (
    <div className="space-y-4">
      <div className="flex gap-4 flex-wrap text-sm text-gold/70">
        <span>Natal Star: <strong className="text-gold">#{natalStar}</strong></span>
        <span>Annual Star {annualYear}: <strong className="text-gold">#{annualStar}</strong></span>
      </div>

      <div className="grid grid-cols-3 gap-1.5 max-w-xs">
        {CELL_LABELS.map(({ dir, label }) => {
          const fullDir = DIR_MAP[dir];
          const star = annualStarPositions[fullDir] ?? 5;
          return (
            <StarCell
              key={dir}
              direction={label}
              star={star}
              isCenter={dir === "C"}
            />
          );
        })}
      </div>

      <div className="flex gap-4 text-xs text-gold/40">
        <span className="flex items-center gap-1"><span className="text-jade">✦</span> Auspicious</span>
        <span className="flex items-center gap-1"><span className="text-cinnabar">⚠</span> Inauspicious</span>
        <span className="flex items-center gap-1"><span>○</span> Neutral</span>
      </div>
    </div>
  );
}

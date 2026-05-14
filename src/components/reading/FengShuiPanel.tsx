"use client";

import { FengShuiReading } from "@/types/reading";
import { GoldDivider } from "@/components/ui/GoldDivider";
import fengShuiData from "@/data/feng-shui.json";
import { Element } from "@/types/bazi";

const DIRECTION_DEGREES: Record<string, number> = {
  North: 0, Northeast: 45, East: 90, Southeast: 135,
  South: 180, Southwest: 225, West: 270, Northwest: 315,
};

function CompassRose({ luckyDirs, avoidDirs }: { luckyDirs: string[]; avoidDirs: string[] }) {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const fullNames: Record<string, string> = {
    N: "North", NE: "Northeast", E: "East", SE: "Southeast",
    S: "South", SW: "Southwest", W: "West", NW: "Northwest",
  };

  return (
    <div className="relative w-40 h-40 mx-auto">
      <div className="absolute inset-0 rounded-full border border-gold/20 flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-gold/40" />
      </div>
      {dirs.map((dir, i) => {
        const angle = (i * 45 - 90) * (Math.PI / 180);
        const r = 52;
        const x = 80 + r * Math.cos(angle);
        const y = 80 + r * Math.sin(angle);
        const full = fullNames[dir];
        const isLucky = luckyDirs.includes(full);
        const isAvoid = avoidDirs.includes(full);

        return (
          <div
            key={dir}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: x, top: y }}
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border
                ${isLucky ? "bg-jade/20 border-jade text-jade" : isAvoid ? "bg-cinnabar/20 border-cinnabar text-cinnabar" : "bg-ink-100 border-gold/20 text-gold/40"}`}
            >
              {dir}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function FengShuiPanel({ fengShui, element }: { fengShui: FengShuiReading; element: Element }) {
  const colorData = fengShuiData.luckyColors[element];

  return (
    <div className="space-y-6">
      {/* Directions */}
      <div>
        <p className="text-xs uppercase tracking-widest text-gold/50 mb-3">Directional Compass</p>
        <CompassRose luckyDirs={fengShui.luckyDirections} avoidDirs={fengShui.avoidDirections} />
        <div className="mt-3 flex gap-4 text-xs text-gold/60 justify-center">
          <span><span className="text-jade">●</span> Favorable</span>
          <span><span className="text-cinnabar">●</span> Avoid</span>
        </div>
      </div>

      <GoldDivider />

      {/* Colors */}
      <div>
        <p className="text-xs uppercase tracking-widest text-gold/50 mb-3">Lucky Colors</p>
        <div className="flex gap-2 flex-wrap">
          {fengShui.luckyColors.map((colorName, i) => (
            <div key={colorName} className="flex items-center gap-2">
              <div
                className="w-5 h-5 rounded-full border border-gold/20 shrink-0"
                style={{ backgroundColor: colorData.primary[i % colorData.primary.length] }}
              />
              <span className="text-sm text-gold/70">{colorName}</span>
            </div>
          ))}
        </div>
      </div>

      <GoldDivider />

      {/* Lucky Items */}
      <div>
        <p className="text-xs uppercase tracking-widest text-gold/50 mb-3">Auspicious Objects</p>
        <ul className="space-y-1.5">
          {fengShui.luckyItems.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm text-gold/70">
              <span className="text-gold">⬦</span> {item}
            </li>
          ))}
        </ul>
      </div>

      <GoldDivider />

      {/* Compatible People */}
      <div>
        <p className="text-xs uppercase tracking-widest text-jade/70 mb-2">Beneficial Associations</p>
        <ul className="space-y-1">
          {fengShui.compatiblePeopleTypes.map((type) => (
            <li key={type} className="text-sm text-gold/70 flex items-center gap-2">
              <span className="text-jade">✓</span> {type}
            </li>
          ))}
        </ul>
        <p className="text-xs uppercase tracking-widest text-cinnabar/70 mt-4 mb-2">Challenging Dynamics</p>
        <ul className="space-y-1">
          {fengShui.avoidPeopleTypes.map((type) => (
            <li key={type} className="text-sm text-gold/70 flex items-center gap-2">
              <span className="text-cinnabar">✗</span> {type}
            </li>
          ))}
        </ul>
      </div>

      <GoldDivider />

      {/* Professions */}
      <div>
        <p className="text-xs uppercase tracking-widest text-gold/50 mb-2">Favorable Professions</p>
        <div className="flex flex-wrap gap-2">
          {fengShui.luckyProfessions.map((prof) => (
            <span key={prof} className="text-xs px-3 py-1 rounded-full border border-gold/20 text-gold/60">
              {prof}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

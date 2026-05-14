"use client";

import { BaZiReading, Pillar } from "@/types/bazi";
import { ElementBadge } from "@/components/ui/ElementBadge";
import { Element } from "@/types/bazi";

function PillarCard({ pillar }: { pillar: Pillar }) {
  return (
    <div className="flex flex-col items-center gap-2 flex-1 min-w-0">
      <span className="text-xs uppercase tracking-widest text-gold/50 font-sans">
        {pillar.label}
      </span>
      {/* Stem */}
      <div className="relative w-full aspect-square max-w-[80px] rounded-lg border border-gold/30 bg-ink-50 flex flex-col items-center justify-center gap-1 p-2">
        <span className="text-3xl font-bold text-gold leading-none">{pillar.stem.chinese}</span>
        <span className="text-xs text-gold/60">{pillar.stem.pinyin}</span>
        <div className="absolute -top-2 left-1/2 -translate-x-1/2">
          <ElementBadge element={pillar.stem.element as Element} showSymbol={false} size="sm" />
        </div>
      </div>
      {/* Branch */}
      <div className="relative w-full aspect-square max-w-[80px] rounded-lg border border-cinnabar/30 bg-ink-50 flex flex-col items-center justify-center gap-1 p-2">
        <span className="text-3xl font-bold text-cinnabar leading-none">{pillar.branch.chinese}</span>
        <span className="text-xs text-cinnabar/60">{pillar.branch.pinyin}</span>
        <span className="text-lg">{pillar.branch.zodiacEmoji}</span>
      </div>
      <span className="text-xs text-gold/40 text-center leading-tight">{pillar.branch.zodiac}</span>
    </div>
  );
}

export function BaZiPillars({ bazi }: { bazi: BaZiReading }) {
  return (
    <div className="space-y-4">
      <div className="text-center space-y-1">
        <p className="text-2xl text-gold font-bold tracking-wider">{bazi.chineseYearName}</p>
        <p className="text-sm text-gold/60">
          {bazi.zodiacEmoji} Year of the {bazi.zodiacAnimal} • Day Master:{" "}
          <span className="text-gold">{bazi.dayMaster.chinese} ({bazi.dayMaster.element})</span>
          {" "}— {bazi.dayMasterStrength}
        </p>
      </div>

      <div className="flex gap-2 sm:gap-4 justify-center">
        {bazi.pillars.map((pillar) => (
          <PillarCard key={pillar.label} pillar={pillar} />
        ))}
      </div>

      {/* Element balance bar */}
      <div className="space-y-2 pt-2">
        <p className="text-xs text-gold/50 uppercase tracking-widest text-center">Element Balance</p>
        <div className="flex rounded-full overflow-hidden h-3">
          {(Object.entries(bazi.elementBalance) as [Element, number][]).map(([el, pct]) => {
            const colors: Record<Element, string> = {
              Wood: "#4a7c59", Fire: "#c0392b", Earth: "#c8a951", Metal: "#aeb8c2", Water: "#2471a3",
            };
            return (
              <div
                key={el}
                title={`${el}: ${pct}%`}
                style={{ width: `${pct}%`, backgroundColor: colors[el] }}
              />
            );
          })}
        </div>
        <div className="flex justify-center gap-3 flex-wrap">
          {(Object.entries(bazi.elementBalance) as [Element, number][]).map(([el, pct]) => (
            <span key={el} className="text-xs text-gold/50">
              <ElementBadge element={el} showSymbol size="sm" /> {pct}%
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

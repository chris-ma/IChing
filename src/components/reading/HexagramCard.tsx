"use client";

import { HexagramReading } from "@/types/reading";

function HexagramLines({ lines }: { lines: number[] }) {
  return (
    <div className="flex flex-col-reverse gap-1.5 items-center">
      {lines.map((line, i) => (
        <div key={i} className="flex gap-1 items-center h-3">
          {line === 1 ? (
            // Yang line: solid
            <div className="w-16 h-2 bg-gold rounded-sm" />
          ) : (
            // Yin line: broken
            <>
              <div className="w-7 h-2 bg-cinnabar rounded-sm" />
              <div className="w-1.5 h-2" />
              <div className="w-7 h-2 bg-cinnabar rounded-sm" />
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export function HexagramCard({ hexagram }: { hexagram: HexagramReading }) {
  return (
    <div className="gold-border rounded-xl p-6 bg-ink-50 space-y-4">
      <div className="flex items-start gap-6">
        <HexagramLines lines={hexagram.lines} />

        <div className="flex-1 space-y-2">
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-bold text-gold">{hexagram.chinese}</span>
            <span className="text-xl text-gold/70">{hexagram.pinyin}</span>
            <span className="text-sm text-gold/40">#{hexagram.number}</span>
          </div>
          <p className="text-base text-gold/80 font-medium italic">{hexagram.english}</p>
          <div className="flex flex-wrap gap-1.5">
            {hexagram.keywords.map((kw) => (
              <span key={kw} className="text-xs px-2 py-0.5 rounded-full border border-gold/20 text-gold/50">
                {kw}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3 pt-2 border-t border-gold/10">
        <div>
          <p className="text-xs text-gold/40 uppercase tracking-wider mb-1">Judgment</p>
          <p className="text-sm text-gold/70 italic">"{hexagram.judgment}"</p>
        </div>
        <div>
          <p className="text-xs text-gold/40 uppercase tracking-wider mb-1">The Image</p>
          <p className="text-sm text-gold/70 italic">"{hexagram.image}"</p>
        </div>
        <div>
          <p className="text-xs text-gold/40 uppercase tracking-wider mb-1">Counsel</p>
          <p className="text-sm text-gold/90">{hexagram.advice}</p>
        </div>
      </div>
    </div>
  );
}

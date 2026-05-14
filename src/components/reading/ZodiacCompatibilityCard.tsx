"use client";

import { ZodiacCompatibility } from "@/types/reading";
import { getZodiacEmoji } from "@/lib/astrology/zodiac";

export function ZodiacCompatibilityCard({
  compatibility,
  zodiacAnimal,
}: {
  compatibility: ZodiacCompatibility;
  zodiacAnimal: string;
}) {
  return (
    <div className="space-y-4">
      <div className="text-center">
        <span className="text-4xl">{getZodiacEmoji(zodiacAnimal)}</span>
        <p className="text-gold/60 text-sm mt-1">Year of the {zodiacAnimal}</p>
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-jade/70 mb-3">Most Harmonious</p>
        <div className="space-y-2">
          {compatibility.bestMatches.map((match) => (
            <div key={match.zodiac} className="flex items-center gap-3 p-2 rounded-lg bg-jade/5 border border-jade/20">
              <span className="text-xl">{getZodiacEmoji(match.zodiac)}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gold font-medium">{match.zodiac}</p>
                <p className="text-xs text-gold/50 leading-tight">{match.note}</p>
              </div>
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className={i < Math.round(match.score / 2) ? "text-gold" : "text-gold/20"}>
                    ★
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-cinnabar/70 mb-3">Challenging Dynamics</p>
        <div className="space-y-2">
          {compatibility.worstMatches.map((match) => (
            <div key={match.zodiac} className="flex items-center gap-3 p-2 rounded-lg bg-cinnabar/5 border border-cinnabar/20">
              <span className="text-xl">{getZodiacEmoji(match.zodiac)}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gold font-medium">{match.zodiac}</p>
                <p className="text-xs text-gold/50 leading-tight">{match.note}</p>
              </div>
            </div>
          ))}
        </div>
        {compatibility.clashZodiac && (
          <p className="mt-2 text-xs text-cinnabar/60">
            Zodiac Clash: {getZodiacEmoji(compatibility.clashZodiac)} {compatibility.clashZodiac}
          </p>
        )}
      </div>
    </div>
  );
}

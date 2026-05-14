"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FullReading, AIReadings } from "@/types/reading";
import { BaZiPillars } from "@/components/reading/BaZiPillars";
import { HexagramCard } from "@/components/reading/HexagramCard";
import { FlyingStarsGrid } from "@/components/reading/FlyingStarsGrid";
import { FengShuiPanel } from "@/components/reading/FengShuiPanel";
import { MonthlyForecastMap } from "@/components/reading/MonthlyForecastMap";
import { AIReadingSection } from "@/components/reading/AIReadingSection";
import { ZodiacCompatibilityCard } from "@/components/reading/ZodiacCompatibilityCard";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { ElementBadge } from "@/components/ui/ElementBadge";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { useAuth } from "@/components/auth/AuthProvider";
import { Element } from "@/types/bazi";

type AIKey = keyof Omit<AIReadings, "monthlyForecasts" | "generatedAt">;
const AI_DOMAINS: AIKey[] = ["yearlyOutlook", "family", "love", "career", "money", "health"];

export default function ResultPage() {
  const router = useRouter();
  const { user, getIdToken } = useAuth();
  const [reading, setReading] = useState<FullReading | null>(null);
  const [aiReadings, setAiReadings] = useState<AIReadings | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [currentAiDomain, setCurrentAiDomain] = useState<AIKey | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [profileName, setProfileName] = useState("");
  const [showSaveModal, setShowSaveModal] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("currentReading");
    if (!stored) {
      router.push("/reading");
      return;
    }
    const r: FullReading = JSON.parse(stored);
    setReading(r);
    if (r.aiReadings) setAiReadings(r.aiReadings);
  }, [router]);

  const generateAI = async () => {
    if (!reading) return;
    setAiLoading(true);
    const newReadings: Partial<AIReadings> = {
      monthlyForecasts: reading.aiReadings?.monthlyForecasts ?? [],
    };

    for (const domain of AI_DOMAINS) {
      setCurrentAiDomain(domain);
      try {
        const res = await fetch("/api/ai-reading", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reading, domain }),
        });
        if (res.ok) {
          const data = await res.json();
          newReadings[domain] = data.text;
          setAiReadings((prev) => ({
            ...((prev ?? {}) as AIReadings),
            [domain]: data.text,
          }));
        }
      } catch {
        newReadings[domain] = "Reading unavailable — please try again.";
      }
    }

    setAiLoading(false);
    setCurrentAiDomain(null);
  };

  const handleSave = async () => {
    if (!user || !reading || !profileName.trim()) return;
    setSaving(true);
    try {
      const token = await getIdToken();
      const fullReading = { ...reading, aiReadings: aiReadings ?? reading.aiReadings };
      const res = await fetch("/api/save-profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ reading: fullReading, profileName: profileName.trim() }),
      });
      if (res.ok) {
        setSaveSuccess(true);
        setShowSaveModal(false);
      }
    } catch {
      // fail silently
    } finally {
      setSaving(false);
    }
  };

  if (!reading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const displayAiReadings = aiReadings ?? reading.aiReadings;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
      {/* Chart header */}
      <div className="text-center space-y-4 pt-4">
        <p className="text-gold/40 text-xs uppercase tracking-widest">Your Destiny Chart</p>
        <h1 className="text-4xl font-bold text-gold">
          {reading.chineseData.zodiacEmoji} {reading.chineseData.zodiacAnimal}
        </h1>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="text-gold/70">Born {reading.birthData.gregorianDate}</span>
          <span className="text-gold/30">·</span>
          <span className="text-gold/70">{reading.chineseData.chineseYearName} Year</span>
          <span className="text-gold/30">·</span>
          <ElementBadge element={reading.dominantElement as Element} />
          <span className="text-gold/30">·</span>
          <span className="text-gold/70">{reading.bazi.dayMasterStrength} Day Master</span>
        </div>
      </div>

      <GoldDivider label="四柱 Four Pillars of Destiny" />

      {/* BaZi Pillars */}
      <div className="gold-border rounded-2xl p-6 bg-ink-50">
        <BaZiPillars bazi={reading.bazi} />
      </div>

      {/* AI Readings */}
      <div>
        <GoldDivider label="智慧 Wisdom Readings" />
        {(!displayAiReadings?.yearlyOutlook) ? (
          <div className="text-center py-8 space-y-4">
            <p className="text-gold/60 text-sm">
              Generate your personalised AI readings for all life areas
            </p>
            <button
              onClick={generateAI}
              disabled={aiLoading}
              className="px-8 py-3 rounded-full bg-gold text-ink font-bold hover:bg-gold-light transition-colors disabled:opacity-50 shadow-lg shadow-gold/20"
            >
              {aiLoading ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin-slow">☯</span>
                  Consulting the oracle...
                </span>
              ) : (
                "✦ Generate My Readings"
              )}
            </button>
            <p className="text-gold/30 text-xs">This may take 1-2 minutes</p>
          </div>
        ) : (
          <AIReadingSection
            aiReadings={displayAiReadings}
            isLoading={aiLoading}
            loadingDomain={currentAiDomain}
          />
        )}
      </div>

      {/* Monthly Forecast */}
      <div>
        <GoldDivider label="月运 Monthly Forecast" />
        {displayAiReadings?.monthlyForecasts && (
          <MonthlyForecastMap forecasts={displayAiReadings.monthlyForecasts} />
        )}
      </div>

      {/* Three column: Hexagram, Feng Shui, Compatibility */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div>
          <GoldDivider label="卦 Natal Hexagram" />
          <HexagramCard hexagram={reading.hexagram} />
        </div>

        <div>
          <GoldDivider label="飞星 Flying Stars" />
          <div className="gold-border rounded-xl p-5 bg-ink-50">
            <FlyingStarsGrid flyingStars={reading.flyingStars} />
          </div>

          <div className="mt-4">
            <GoldDivider label="缘分 Zodiac Harmony" />
            <div className="gold-border rounded-xl p-5 bg-ink-50">
              <ZodiacCompatibilityCard
                compatibility={reading.compatibility}
                zodiacAnimal={reading.bazi.zodiacAnimal}
              />
            </div>
          </div>
        </div>

        <div>
          <GoldDivider label="风水 Feng Shui" />
          <div className="gold-border rounded-xl p-5 bg-ink-50">
            <FengShuiPanel
              fengShui={reading.fengShui}
              element={reading.dominantElement as Element}
            />
          </div>
        </div>
      </div>

      {/* Tao Wisdom */}
      <div>
        <GoldDivider label="道 Tao Te Ching" />
        <div className="gold-border rounded-xl p-6 bg-ink-50 text-center space-y-4">
          <p className="text-gold/40 text-xs">Chapter {reading.taoWisdom.chapter} · {reading.taoWisdom.theme}</p>
          <blockquote className="text-xl text-gold/90 font-medium leading-relaxed">
            {reading.taoWisdom.chinese}
          </blockquote>
          <p className="text-gold/60 italic text-sm max-w-lg mx-auto">
            "{reading.taoWisdom.translation}"
          </p>
          <p className="text-gold/50 text-sm max-w-lg mx-auto">
            {reading.taoWisdom.advice}
          </p>
        </div>
      </div>

      {/* Save / actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center py-8">
        {!saveSuccess ? (
          user ? (
            <button
              onClick={() => setShowSaveModal(true)}
              className="px-8 py-3 rounded-full border border-gold/40 text-gold hover:bg-gold/10 transition-colors"
            >
              ✦ Save This Reading
            </button>
          ) : (
            <a
              href="/login"
              className="px-8 py-3 rounded-full border border-gold/40 text-gold hover:bg-gold/10 transition-colors text-center"
            >
              Sign In to Save Your Reading
            </a>
          )
        ) : (
          <p className="text-jade text-center">✓ Reading saved to your dashboard</p>
        )}

        <button
          onClick={() => router.push("/reading")}
          className="px-8 py-3 rounded-full border border-gold/20 text-gold/50 hover:text-gold hover:border-gold/40 transition-colors"
        >
          ← New Reading
        </button>
      </div>

      {/* Save modal */}
      {showSaveModal && (
        <div className="fixed inset-0 bg-ink/90 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="gold-border rounded-2xl p-8 bg-ink-50 w-full max-w-sm space-y-5">
            <h3 className="text-xl font-bold text-gold text-center">Name This Reading</h3>
            <input
              type="text"
              placeholder="e.g. My 2025 Reading, Mum's Chart..."
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
              className="w-full bg-ink border border-gold/20 rounded-lg px-4 py-3 text-gold placeholder:text-gold/20 focus:outline-none focus:border-gold/60"
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowSaveModal(false)}
                className="flex-1 py-2 rounded-full border border-gold/20 text-gold/50 hover:text-gold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving || !profileName.trim()}
                className="flex-1 py-2 rounded-full bg-gold text-ink font-bold hover:bg-gold-light transition-colors disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

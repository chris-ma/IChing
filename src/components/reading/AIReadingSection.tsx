"use client";

import { useState } from "react";
import { AIReadings } from "@/types/reading";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { cn } from "@/lib/utils/cn";

type Domain = keyof Omit<AIReadings, "monthlyForecasts" | "generatedAt">;

const DOMAIN_CONFIG: Record<Domain, { label: string; icon: string; description: string }> = {
  yearlyOutlook: { label: "Year Outlook", icon: "☀", description: "Overall annual energy and themes" },
  family: { label: "Family", icon: "🏠", description: "Home, ancestry, and domestic harmony" },
  love: { label: "Love", icon: "♥", description: "Romance, relationships, and heart matters" },
  career: { label: "Career", icon: "⚡", description: "Vocation, purpose, and recognition" },
  money: { label: "Wealth", icon: "✦", description: "Financial flow and material abundance" },
  health: { label: "Health", icon: "☿", description: "Vitality, longevity, and healing" },
};

const DOMAINS: Domain[] = ["yearlyOutlook", "family", "love", "career", "money", "health"];

interface AIReadingSectionProps {
  aiReadings: AIReadings;
  isLoading?: boolean;
  loadingDomain?: Domain | null;
}

export function AIReadingSection({ aiReadings, isLoading, loadingDomain }: AIReadingSectionProps) {
  const [activeTab, setActiveTab] = useState<Domain>("yearlyOutlook");

  const config = DOMAIN_CONFIG[activeTab];
  const text = aiReadings[activeTab];
  const isActiveLoading = isLoading && loadingDomain === activeTab;

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {DOMAINS.map((domain) => {
          const dc = DOMAIN_CONFIG[domain];
          const hasContent = !!aiReadings[domain];
          const isActive = activeTab === domain;
          return (
            <button
              key={domain}
              onClick={() => setActiveTab(domain)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all border",
                isActive
                  ? "bg-gold/10 border-gold text-gold"
                  : "border-gold/20 text-gold/50 hover:border-gold/40 hover:text-gold/80"
              )}
            >
              <span>{dc.icon}</span>
              <span>{dc.label}</span>
              {hasContent && !isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-jade" />
              )}
            </button>
          );
        })}
      </div>

      {/* Content area */}
      <div className="gold-border rounded-xl p-6 bg-ink-50 min-h-48">
        <div className="space-y-1 mb-4">
          <p className="text-xs text-gold/40 uppercase tracking-widest">{config.description}</p>
          <h3 className="text-lg text-gold font-medium flex items-center gap-2">
            <span>{config.icon}</span> {config.label}
          </h3>
        </div>

        {isActiveLoading ? (
          <div className="flex flex-col items-center gap-3 py-8">
            <LoadingSpinner size="md" />
            <p className="text-gold/40 text-sm">Consulting the ancient wisdom...</p>
          </div>
        ) : text ? (
          <div className="prose prose-invert max-w-none">
            <p className="text-gold/80 leading-relaxed text-sm sm:text-base whitespace-pre-wrap">
              {text}
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 py-8 text-gold/30">
            <span className="text-4xl">☯</span>
            <p className="text-sm">Reading not yet generated</p>
          </div>
        )}
      </div>
    </div>
  );
}

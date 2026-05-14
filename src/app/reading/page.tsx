"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FullReading } from "@/types/reading";

const TIMEZONES = [
  { value: "Asia/Shanghai", label: "China (CST +8)" },
  { value: "Asia/Hong_Kong", label: "Hong Kong (HKT +8)" },
  { value: "Asia/Singapore", label: "Singapore (SGT +8)" },
  { value: "Asia/Taipei", label: "Taiwan (CST +8)" },
  { value: "America/New_York", label: "New York (EST/EDT)" },
  { value: "America/Los_Angeles", label: "Los Angeles (PST/PDT)" },
  { value: "America/Chicago", label: "Chicago (CST/CDT)" },
  { value: "America/Toronto", label: "Toronto (EST/EDT)" },
  { value: "America/Vancouver", label: "Vancouver (PST/PDT)" },
  { value: "Europe/London", label: "London (GMT/BST)" },
  { value: "Europe/Paris", label: "Paris (CET/CEST)" },
  { value: "Europe/Amsterdam", label: "Amsterdam (CET/CEST)" },
  { value: "Australia/Sydney", label: "Sydney (AEST/AEDT)" },
  { value: "Australia/Melbourne", label: "Melbourne (AEST/AEDT)" },
  { value: "Pacific/Auckland", label: "Auckland (NZST/NZDT)" },
  { value: "Asia/Tokyo", label: "Tokyo (JST +9)" },
  { value: "Asia/Seoul", label: "Seoul (KST +9)" },
  { value: "Asia/Kuala_Lumpur", label: "Kuala Lumpur (MYT +8)" },
  { value: "Asia/Jakarta", label: "Jakarta (WIB +7)" },
  { value: "Asia/Bangkok", label: "Bangkok (ICT +7)" },
  { value: "Asia/Kolkata", label: "India (IST +5:30)" },
  { value: "Africa/Johannesburg", label: "Johannesburg (SAST +2)" },
  { value: "America/Sao_Paulo", label: "São Paulo (BRT -3)" },
];

export default function ReadingPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    date: "",
    time: "12:00",
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Shanghai",
    city: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.date) {
      setError("Please enter your birth date.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/reading", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to compute reading");
      }

      const reading: FullReading = await res.json();

      // Store reading in sessionStorage for the result page
      sessionStorage.setItem("currentReading", JSON.stringify(reading));
      router.push("/reading/result");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="text-5xl animate-pulse-gold">☯</div>
          <h1 className="text-3xl font-bold text-gold">Your Birth Chart</h1>
          <p className="text-gold/60 text-sm leading-relaxed max-w-sm mx-auto">
            Enter your birth details to compute your BaZi chart and receive your personalised
            Chinese astrology reading.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="gold-border rounded-2xl p-6 bg-ink-50 space-y-5">
            {/* Date */}
            <div className="space-y-2">
              <label className="block text-xs uppercase tracking-widest text-gold/50">
                Birth Date *
              </label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                min="1900-01-01"
                max={new Date().toISOString().split("T")[0]}
                className="w-full bg-ink border border-gold/20 rounded-lg px-4 py-3 text-gold focus:outline-none focus:border-gold/60 transition-colors [color-scheme:dark]"
              />
            </div>

            {/* Time */}
            <div className="space-y-2">
              <label className="block text-xs uppercase tracking-widest text-gold/50">
                Birth Time{" "}
                <span className="text-gold/30 normal-case">(if unknown, use 12:00)</span>
              </label>
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full bg-ink border border-gold/20 rounded-lg px-4 py-3 text-gold focus:outline-none focus:border-gold/60 transition-colors [color-scheme:dark]"
              />
            </div>

            {/* Timezone */}
            <div className="space-y-2">
              <label className="block text-xs uppercase tracking-widest text-gold/50">
                Birth Location / Timezone
              </label>
              <select
                value={formData.timezone}
                onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                className="w-full bg-ink border border-gold/20 rounded-lg px-4 py-3 text-gold focus:outline-none focus:border-gold/60 transition-colors"
              >
                {TIMEZONES.map((tz) => (
                  <option key={tz.value} value={tz.value}>
                    {tz.label}
                  </option>
                ))}
              </select>
            </div>

            {/* City (optional) */}
            <div className="space-y-2">
              <label className="block text-xs uppercase tracking-widest text-gold/50">
                Birth City <span className="text-gold/30 normal-case">(optional)</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Hong Kong, London, Sydney..."
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full bg-ink border border-gold/20 rounded-lg px-4 py-3 text-gold placeholder:text-gold/20 focus:outline-none focus:border-gold/60 transition-colors"
              />
            </div>
          </div>

          {error && (
            <p className="text-cinnabar text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-full bg-gold text-ink font-bold text-lg hover:bg-gold-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-gold/20"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="animate-spin-slow text-xl">☯</span>
                Computing your destiny...
              </span>
            ) : (
              "Reveal My Destiny →"
            )}
          </button>
        </form>

        <p className="text-center text-gold/30 text-xs">
          Your birth details are used solely to compute your chart. We do not store this information without your consent.
        </p>
      </div>
    </div>
  );
}

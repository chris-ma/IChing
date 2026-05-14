"use client";

import { MonthlyForecast } from "@/types/reading";

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function MonthlyForecastMap({ forecasts }: { forecasts: MonthlyForecast[] }) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
      {forecasts.map((forecast) => (
        <div
          key={forecast.month}
          className="rounded-lg border border-gold/10 bg-ink-50 p-3 space-y-1.5 hover:border-gold/30 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gold">{MONTH_NAMES[forecast.month - 1]}</span>
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: forecast.color }}
              title={forecast.outlook}
            />
          </div>
          <p className="text-xs text-gold/40 leading-tight">{forecast.solarTerm}</p>
          <p className="text-xs text-gold/60 font-medium leading-tight">{forecast.theme}</p>
          <span
            className="text-xs px-1.5 py-0.5 rounded text-center block"
            style={{ backgroundColor: `${forecast.color}20`, color: forecast.color }}
          >
            {forecast.outlook}
          </span>
        </div>
      ))}
    </div>
  );
}

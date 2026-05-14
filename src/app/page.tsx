import Link from "next/link";

const FEATURES = [
  {
    icon: "八",
    title: "BaZi Four Pillars",
    desc: "Your birth date transforms into Four Pillars of Destiny — Year, Month, Day, Hour — revealing your elemental makeup and life path.",
  },
  {
    icon: "易",
    title: "I Ching Hexagram",
    desc: "Your natal hexagram from the 64-hexagram oracle provides profound symbolic counsel for your journey.",
  },
  {
    icon: "风",
    title: "Feng Shui Guidance",
    desc: "Lucky directions, auspicious colors, meaningful objects, and Flying Stars analysis tailored to your element.",
  },
  {
    icon: "道",
    title: "Tao Te Ching Wisdom",
    desc: "Ancient passages from Laozi's masterwork, selected specifically for your elemental nature and current year.",
  },
];

const LIFE_AREAS = [
  { icon: "🏠", label: "Family" },
  { icon: "♥", label: "Love" },
  { icon: "⚡", label: "Career" },
  { icon: "✦", label: "Wealth" },
  { icon: "☿", label: "Health" },
  { icon: "☀", label: "Year Outlook" },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-4 py-24 sm:py-36 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-gold/5 animate-spin-slow" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-gold/8 animate-spin-reverse" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-gold/10" />
        </div>

        <div className="relative z-10 space-y-8 max-w-3xl mx-auto animate-fade-in-up">
          {/* Yin-Yang */}
          <div className="text-8xl sm:text-9xl animate-spin-slow inline-block">☯</div>

          {/* Titles */}
          <div className="space-y-3">
            <p className="text-gold/50 text-sm tracking-[0.3em] uppercase font-sans">
              Ancient Wisdom · Modern Guidance
            </p>
            <h1 className="text-4xl sm:text-6xl font-bold text-gold leading-tight">
              易 Destiny Chart
            </h1>
            <p className="text-xl sm:text-2xl text-gold/70 font-light">
              Your complete Chinese Astrology Reading
            </p>
          </div>

          <p className="text-gold/60 text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
            Enter your birth details and receive a personalised reading based on
            BaZi (Four Pillars), I Ching, Tao Te Ching, and Feng Shui —
            covering all areas of your life for the year ahead.
          </p>

          {/* Life areas preview */}
          <div className="flex flex-wrap justify-center gap-3">
            {LIFE_AREAS.map((area) => (
              <span
                key={area.label}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gold/20 text-gold/60 text-sm"
              >
                <span>{area.icon}</span>
                {area.label}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/reading"
              className="px-8 py-3 rounded-full bg-gold text-ink font-bold text-lg hover:bg-gold-light transition-colors shadow-lg shadow-gold/20"
            >
              Reveal My Destiny
            </Link>
            <Link
              href="/login"
              className="px-8 py-3 rounded-full border border-gold/40 text-gold/70 text-lg hover:border-gold hover:text-gold transition-colors"
            >
              Save My Charts
            </Link>
          </div>
        </div>
      </section>

      {/* Decorative divider */}
      <div className="flex items-center justify-center gap-4 px-8">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/20" />
        <span className="text-gold/30 text-2xl">⬦</span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/20" />
      </div>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 space-y-2">
            <p className="text-gold/40 text-xs uppercase tracking-widest">What You Receive</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gold">Four Pillars of Ancient Wisdom</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="gold-border rounded-xl p-6 bg-ink-50 space-y-3 hover:border-gold/50 transition-colors"
              >
                <div className="text-4xl font-bold text-gold/40">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-gold">{feature.title}</h3>
                <p className="text-gold/60 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 border-t border-gold/10">
        <div className="max-w-3xl mx-auto text-center space-y-12">
          <div className="space-y-2">
            <p className="text-gold/40 text-xs uppercase tracking-widest">Simple Process</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gold">How It Works</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Enter Birth Details", desc: "Your date, time, and optional location in the Gregorian calendar." },
              { step: "02", title: "Chart is Computed", desc: "We calculate your BaZi pillars, Five Elements, Flying Stars, and natal hexagram." },
              { step: "03", title: "Receive Your Reading", desc: "AI-generated insights for family, love, career, money, health — and your year ahead." },
            ].map((item) => (
              <div key={item.step} className="space-y-3">
                <div className="text-3xl font-bold text-gold/20">{item.step}</div>
                <h3 className="font-semibold text-gold">{item.title}</h3>
                <p className="text-gold/50 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <Link
            href="/reading"
            className="inline-block px-10 py-4 rounded-full bg-gold text-ink font-bold text-xl hover:bg-gold-light transition-colors shadow-lg shadow-gold/20"
          >
            Begin Your Reading →
          </Link>
        </div>
      </section>
    </div>
  );
}

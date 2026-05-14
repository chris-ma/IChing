import { FullReading } from "@/types/reading";

type Domain = "family" | "love" | "career" | "money" | "health" | "yearlyOutlook";

const DOMAIN_FOCUS: Record<Domain, string> = {
  family: "family relationships, home life, ancestors, and domestic harmony",
  love: "romantic love, marriage prospects, attraction, and intimate relationships",
  career: "professional success, vocation, recognition, leadership, and life purpose",
  money: "wealth, financial flow, investment wisdom, and material abundance",
  health: "physical vitality, longevity, healing, and body-mind harmony",
  yearlyOutlook: "the overall energetic theme of this year, key opportunities, and primary cautions",
};

const MONTHLY_OUTLOOK_THEMES = [
  "Initiation and new seeds",
  "Patience and steady roots",
  "Flowering and expansion",
  "Purification and release",
  "Ripening and opportunity",
  "Peak energy and fame",
  "Harvest beginnings",
  "Refinement and precision",
  "Completion and gathering",
  "Retreat and reflection",
  "Wisdom and depth",
  "Rest and renewal",
];

export function buildReadingPrompt(reading: FullReading, domain: Domain): string {
  const { bazi, chineseData, hexagram, flyingStars, fengShui, compatibility } = reading;
  const { pillars, dayMaster, dayMasterStrength, elementBalance, dominantElement, lackingElement } = bazi;

  const balanceStr = Object.entries(elementBalance)
    .map(([el, pct]) => `${el} ${pct}%`)
    .join(", ");

  const pillarStr = pillars
    .map((p) => `${p.label}: ${p.stem.chinese}${p.branch.chinese} (${p.stem.element}/${p.branch.element})`)
    .join(" | ");

  const currentYear = new Date().getFullYear();
  const yearEnergy = `${chineseData.chineseYearName} — Year of the ${chineseData.zodiacAnimal}`;

  const compatZodiacs = compatibility.bestMatches.map((m) => m.zodiac).join(", ");
  const avoidZodiacs = compatibility.worstMatches.map((m) => m.zodiac).join(", ");

  const prompt = `[INST] You are a wise master of Chinese astrology, BaZi, I Ching, Tao Te Ching, and Feng Shui with deep insight and poetic eloquence. Generate a personal reading in English using rich, evocative language that blends ancient wisdom with practical guidance.

BIRTH CHART ANALYSIS:
• Four Pillars: ${pillarStr}
• Day Master: ${dayMaster.chinese} ${dayMaster.pinyin} (${dayMaster.element}, ${dayMaster.polarity}) — ${dayMasterStrength}
• Dominant Element: ${dominantElement} | Lacking Element: ${lackingElement}
• Element Balance: ${balanceStr}
• Zodiac Animal: ${chineseData.zodiacEmoji} ${chineseData.zodiacAnimal} (${chineseData.zodiacElement} element)
• Chinese Year: ${yearEnergy}
• Birth Hexagram #${hexagram.number}: ${hexagram.chinese} ${hexagram.english} — "${hexagram.keywords.join(", ")}"
• Flying Stars: Natal Star #${flyingStars.natalStar}, Annual Star #${flyingStars.annualStar} in center
• Lucky Directions: ${fengShui.luckyDirections.join(", ")}
• Harmonious Allies: ${compatZodiacs} | Challenging Dynamics: ${avoidZodiacs}
• Current Year (${currentYear}): ${yearEnergy}

FOCUS AREA: ${DOMAIN_FOCUS[domain]}

Write a 200-250 word reading for this specific area. Structure it as:
1. The core energetic theme for this person in this domain (2-3 sentences)
2. Specific influences from their BaZi and the current year's energy (2-3 sentences)
3. One concrete, actionable recommendation drawn from feng shui or element wisdom (1-2 sentences)
4. A closing line of Taoist wisdom or I Ching insight

Use vivid metaphors from nature, seasons, and the five elements. Be specific to their chart, not generic. End with warmth and encouragement.
[/INST]`;

  return prompt;
}

export function buildAllPrompts(reading: FullReading): Record<Domain, string> {
  const domains: Domain[] = ["yearlyOutlook", "family", "love", "career", "money", "health"];
  const prompts: Record<string, string> = {};
  for (const domain of domains) {
    prompts[domain] = buildReadingPrompt(reading, domain);
  }
  return prompts as Record<Domain, string>;
}

export function generateMonthlyForecasts(reading: FullReading) {
  const { bazi, flyingStars } = reading;
  const element = bazi.dayMaster.element;
  const strength = bazi.dayMasterStrength;

  // Determine monthly outlook based on element seasonal strength
  // Wood: strong in spring (months 2-4), Fire: summer (5-7), etc.
  const elementPeakMonths: Record<string, number[]> = {
    Wood: [2, 3, 4], Fire: [5, 6, 7], Earth: [3, 6, 9, 12],
    Metal: [8, 9, 10], Water: [11, 12, 1],
  };

  const peakMonths = elementPeakMonths[element] ?? [3, 6, 9, 12];

  const solarTerms = [
    "Minor Cold", "Major Cold", "Spring Begins", "Rain Water",
    "Awakening of Insects", "Spring Equinox", "Clear and Bright", "Grain Rain",
    "Summer Begins", "Grain Buds", "Grain in Ear", "Summer Solstice",
  ];

  const outlookLevels: Array<"Excellent" | "Good" | "Neutral" | "Caution" | "Challenging"> =
    ["Excellent", "Good", "Neutral", "Caution", "Challenging"];

  const outlookColors: Record<string, string> = {
    Excellent: "#D4AF37",
    Good: "#4a7c59",
    Neutral: "#aeb8c2",
    Caution: "#c8a951",
    Challenging: "#c0392b",
  };

  return Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    const isPeak = peakMonths.includes(month);
    const isAdjacentToPeak = peakMonths.some((m) => Math.abs(m - month) === 1);
    const annualStar = flyingStars.annualStar;
    const isFavorableStar = [1, 4, 6, 8, 9].includes(annualStar);

    let outlookIndex: number;
    if (isPeak && isFavorableStar) outlookIndex = 0;       // Excellent
    else if (isPeak || isFavorableStar) outlookIndex = 1;  // Good
    else if (isAdjacentToPeak) outlookIndex = 2;           // Neutral
    else if (strength === "Weak" && !isPeak) outlookIndex = 3; // Caution
    else outlookIndex = 2;                                  // Neutral

    const outlook = outlookLevels[outlookIndex];

    return {
      month,
      solarTerm: solarTerms[i],
      theme: MONTHLY_OUTLOOK_THEMES[i],
      outlook,
      color: outlookColors[outlook],
    };
  });
}

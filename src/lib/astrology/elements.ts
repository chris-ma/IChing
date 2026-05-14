import { Element, ElementBalance, Pillar, DayMasterStrength } from "@/types/bazi";

// Seasonal strength scores: element index [Wood, Fire, Earth, Metal, Water]
// Values: Prosperous=3, Flourishing=2, Retiring=1, Imprisoned=-1, Dead=-2
const SEASONAL_STRENGTH: Record<Element, number[]> = {
  //                   Wood  Fire  Earth  Metal  Water
  Wood:  /* Spring */  [  3,    2,    -1,   -2,     1],
  Fire:  /* Summer */  [  1,    3,     2,   -1,    -2],
  Earth: /* 4-season */[  -1,   1,    3,    2,    -1],
  Metal: /* Autumn */  [ -2,   -1,     1,    3,     2],
  Water: /* Winter */  [  2,   -2,    -1,    1,     3],
};

const ELEMENT_ORDER: Element[] = ["Wood", "Fire", "Earth", "Metal", "Water"];

function elementIndex(e: Element): number {
  return ELEMENT_ORDER.indexOf(e);
}

// Each stem/branch element adds a weight to the overall element balance
const STEM_WEIGHT = 1;
const BRANCH_WEIGHT = 1;
const HIDDEN_STEM_WEIGHT = 0.5;

export function computeElementBalance(
  pillars: [Pillar, Pillar, Pillar, Pillar],
  monthBranchElement: Element
): {
  balance: ElementBalance;
  dominant: Element;
  lacking: Element;
  strength: DayMasterStrength;
} {
  const raw: Record<Element, number> = {
    Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0,
  };

  for (const pillar of pillars) {
    raw[pillar.stem.element] += STEM_WEIGHT;
    raw[pillar.branch.element] += BRANCH_WEIGHT;
  }

  const total = Object.values(raw).reduce((a, b) => a + b, 0) || 1;
  const balance: ElementBalance = {
    Wood:  parseFloat(((raw.Wood / total) * 100).toFixed(1)),
    Fire:  parseFloat(((raw.Fire / total) * 100).toFixed(1)),
    Earth: parseFloat(((raw.Earth / total) * 100).toFixed(1)),
    Metal: parseFloat(((raw.Metal / total) * 100).toFixed(1)),
    Water: parseFloat(((raw.Water / total) * 100).toFixed(1)),
  };

  // Find dominant and lacking elements
  const entries = Object.entries(balance) as [Element, number][];
  entries.sort((a, b) => b[1] - a[1]);
  const dominant = entries[0][0];
  const lacking = entries[entries.length - 1][0];

  // Compute Day Master strength using seasonal scoring
  const dayMasterElement = pillars[2].stem.element;
  const seasonIdx = elementIndex(monthBranchElement);
  const seasonalScores = SEASONAL_STRENGTH[monthBranchElement] ?? [0, 0, 0, 0, 0];

  // Base score from season
  let score = seasonalScores[elementIndex(dayMasterElement)];

  // Add supporting stems/branches
  for (const pillar of pillars) {
    if (pillar.stem.element === dayMasterElement) score += 2;
    if (pillar.branch.element === dayMasterElement) score += 1;
    // Element that produces Day Master also adds partial support
    const producer = elementProduces(pillar.stem.element);
    if (producer === dayMasterElement) score += 1;
  }

  let strength: DayMasterStrength;
  if (score >= 10) strength = "Strong";
  else if (score <= 3) strength = "Weak";
  else strength = "Moderate";

  return { balance, dominant, lacking, strength };
}

// Element production cycle: Wood→Fire→Earth→Metal→Water→Wood
export function elementProduces(e: Element): Element {
  const cycle: Record<Element, Element> = {
    Wood: "Fire", Fire: "Earth", Earth: "Metal", Metal: "Water", Water: "Wood",
  };
  return cycle[e];
}

// Element that controls given element: Wood controls Earth, etc.
export function elementControls(e: Element): Element {
  const cycle: Record<Element, Element> = {
    Wood: "Earth", Earth: "Water", Water: "Fire", Fire: "Metal", Metal: "Wood",
  };
  return cycle[e];
}

export function getElementColor(element: Element): string {
  const colors: Record<Element, string> = {
    Wood: "#4a7c59",
    Fire: "#c0392b",
    Earth: "#c8a951",
    Metal: "#aeb8c2",
    Water: "#2471a3",
  };
  return colors[element];
}

export function getElementDescription(element: Element): string {
  const descriptions: Record<Element, string> = {
    Wood: "Growth, creativity, benevolence, and upward expansion",
    Fire: "Passion, transformation, warmth, and illumination",
    Earth: "Stability, nourishment, trustworthiness, and grounding",
    Metal: "Precision, righteousness, refinement, and clarity",
    Water: "Wisdom, adaptability, depth, and flowing intelligence",
  };
  return descriptions[element];
}

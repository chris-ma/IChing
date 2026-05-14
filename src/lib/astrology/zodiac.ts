import { ZodiacCompatibility } from "@/types/reading";
import compatibilityData from "@/data/zodiac-compatibility.json";
import branchesData from "@/data/earthly-branches.json";

type CompatibilityMap = Record<string, Record<string, { score: number; note: string }>>;

export function getZodiacCompatibility(zodiacAnimal: string): ZodiacCompatibility {
  const map = compatibilityData as CompatibilityMap;
  const animalData = map[zodiacAnimal];

  if (!animalData) {
    return { bestMatches: [], worstMatches: [], clashZodiac: "" };
  }

  const entries = Object.entries(animalData).map(([zodiac, data]) => ({
    zodiac,
    score: data.score,
    note: data.note,
  }));

  entries.sort((a, b) => b.score - a.score);

  const bestMatches = entries.slice(0, 3);
  const worstMatches = entries.slice(-2).reverse();

  // Find clash zodiac from branch data
  const branchData = branchesData.branches.find((b) => b.zodiac === zodiacAnimal);
  const clashZodiac = branchData?.clashZodiac ?? "";

  return { bestMatches, worstMatches, clashZodiac };
}

export function getZodiacEmoji(zodiacAnimal: string): string {
  const branch = branchesData.branches.find((b) => b.zodiac === zodiacAnimal);
  return branch?.zodiacEmoji ?? "⭕";
}

export function getAllZodiacs(): Array<{ zodiac: string; emoji: string; element: string }> {
  return branchesData.branches.map((b) => ({
    zodiac: b.zodiac,
    emoji: b.zodiacEmoji,
    element: b.element,
  }));
}

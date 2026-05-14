import { FlyingStarsReading, FengShuiReading } from "@/types/reading";
import { Element } from "@/types/bazi";
import flyingStarsData from "@/data/flying-stars.json";
import fengShuiData from "@/data/feng-shui.json";

// Lo Shu directions in order: NW, N, NE, W, C, E, SW, S, SE
const DIRECTIONS = ["Northwest", "North", "Northeast", "West", "Center", "East", "Southwest", "South", "Southeast"];
const INAUSPICIOUS_STARS = [2, 5]; // Black 2 and Yellow 5

// Annual star cycles downward from 9 starting 2024
function getAnnualStar(year: number): number {
  const offset = ((year - 2024) % 9 + 9) % 9;
  return ((9 - offset - 1 + 9) % 9) + 1;
}

// Monthly star: cycles based on the annual star at the center
function getMonthStar(annualStar: number, solarMonth: number): number {
  // Month stars cycle downward. Reference: if annual star is 9, Jan (month 1) starts at star 2
  const monthOffset = (solarMonth - 1) % 9;
  const base = ((annualStar + 2) % 9) || 9;
  return ((base - monthOffset - 1 + 9) % 9) + 1;
}

// Compute which star occupies each direction for a given year
function computeAnnualStarPositions(year: number): Record<string, number> {
  const centerStar = getAnnualStar(year);
  const positions: Record<string, number> = {};

  // Lo Shu base (for star 5 in center): NW=4, N=9, NE=2, W=3, C=5, E=7, SW=8, S=1, SE=6
  // Base positions for each star at center, we shift accordingly
  const loShuForCenterFive = [4, 9, 2, 3, 5, 7, 8, 1, 6];

  for (let i = 0; i < 9; i++) {
    const baseStar = loShuForCenterFive[i];
    const shiftedStar = ((baseStar - 5 + centerStar - 1 + 9) % 9) + 1;
    positions[DIRECTIONS[i]] = shiftedStar;
  }
  return positions;
}

// Natal star based on birth year stem index
function getNatalStar(yearStemIndex: number): number {
  // Map heavenly stem cycle (0-9) to natal star
  const stemToStar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 1];
  return stemToStar[yearStemIndex % 10];
}

export function computeFlyingStars(
  yearStemIndex: number,
  year: number,
  month: number
): FlyingStarsReading {
  const annualStar = getAnnualStar(year);
  const monthStar = getMonthStar(annualStar, month);
  const natalStar = getNatalStar(yearStemIndex);
  const annualStarPositions = computeAnnualStarPositions(year);

  return {
    natalStar,
    annualStar,
    monthStar,
    annualStarPositions,
    annualYear: year,
  };
}

export function getFengShuiRecommendations(
  dayMasterElement: Element,
  flyingStars: FlyingStarsReading
): FengShuiReading {
  const elementData = fengShuiData.elementDirections[dayMasterElement];
  const { annualStarPositions } = flyingStars;

  // Filter favorable directions: exclude those with inauspicious annual stars
  const luckyDirections = elementData.favorable.filter(
    (dir) => !INAUSPICIOUS_STARS.includes(annualStarPositions[dir] ?? 0)
  );

  // If all favorable directions are blocked, include them anyway with a note
  const finalLuckyDirections = luckyDirections.length > 0 ? luckyDirections : elementData.favorable;

  // Avoid directions: element's unfavorable + directions with 5 Yellow or 2 Black
  const avoidFromStars = DIRECTIONS.filter(
    (dir) => INAUSPICIOUS_STARS.includes(annualStarPositions[dir] ?? 0)
  );
  const avoidDirections = [
    ...new Set([...elementData.unfavorable, ...avoidFromStars]),
  ].slice(0, 4);

  const colorData = fengShuiData.luckyColors[dayMasterElement];
  const itemData = fengShuiData.luckyItems[dayMasterElement];
  const avoidItemData = fengShuiData.avoidItems[dayMasterElement];
  const professions = fengShuiData.luckyProfessions[dayMasterElement];
  const compatiblePeople = fengShuiData.compatiblePeople[dayMasterElement];
  const avoidPeople = fengShuiData.avoidPeople[dayMasterElement];

  return {
    luckyDirections: finalLuckyDirections,
    avoidDirections,
    luckyColors: colorData.names,
    luckyItems: itemData,
    avoidItems: avoidItemData,
    luckyProfessions: professions,
    compatiblePeopleTypes: compatiblePeople,
    avoidPeopleTypes: avoidPeople,
  };
}

export function getStarInfo(starNumber: number) {
  return flyingStarsData.stars.find((s) => s.number === starNumber);
}

export function getStarNature(starNumber: number): "auspicious" | "inauspicious" | "neutral" {
  if ([1, 4, 6, 8, 9].includes(starNumber)) return "auspicious";
  if ([2, 5].includes(starNumber)) return "inauspicious";
  return "neutral"; // 3, 7
}

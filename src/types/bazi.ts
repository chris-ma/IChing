export type Element = "Wood" | "Fire" | "Earth" | "Metal" | "Water";
export type Polarity = "Yang" | "Yin";
export type Direction =
  | "North" | "South" | "East" | "West"
  | "Northeast" | "Northwest" | "Southeast" | "Southwest"
  | "Center";

export type DayMasterStrength = "Strong" | "Moderate" | "Weak";

export interface HeavenlyStem {
  chinese: string;
  pinyin: string;
  element: Element;
  polarity: Polarity;
  index: number;
}

export interface EarthlyBranch {
  chinese: string;
  pinyin: string;
  zodiac: string;
  zodiacChinese: string;
  zodiacEmoji: string;
  element: Element;
  polarity: Polarity;
  index: number;
}

export interface Pillar {
  stem: HeavenlyStem;
  branch: EarthlyBranch;
  label: "Year" | "Month" | "Day" | "Hour";
}

export interface ElementBalance {
  Wood: number;
  Fire: number;
  Earth: number;
  Metal: number;
  Water: number;
}

export interface BaZiReading {
  pillars: [Pillar, Pillar, Pillar, Pillar]; // [Year, Month, Day, Hour]
  dayMaster: HeavenlyStem;
  dayMasterStrength: DayMasterStrength;
  elementBalance: ElementBalance;
  dominantElement: Element;
  lackingElement: Element;
  zodiacAnimal: string;
  zodiacEmoji: string;
  chineseYearName: string;
  lunarYear: number;
  lunarMonth: number;
  lunarDay: number;
}

export interface ChineseCalendarData {
  lunarYear: number;
  lunarMonth: number;
  lunarDay: number;
  chineseYearName: string;
  zodiacAnimal: string;
  zodiacEmoji: string;
  zodiacElement: Element;
}

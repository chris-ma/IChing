import { BaZiReading, ChineseCalendarData, Element } from "./bazi";

export interface BirthData {
  gregorianDate: string; // ISO "YYYY-MM-DD"
  time: string;          // "HH:MM"
  timezone: string;      // IANA timezone string
  city?: string;
}

export interface HexagramReading {
  number: number;
  chinese: string;
  pinyin: string;
  english: string;
  lines: number[];       // array of 6: 1=yang, 0=yin
  judgment: string;
  image: string;
  keywords: string[];
  advice: string;
  element: string;
}

export interface FlyingStarsReading {
  natalStar: number;
  annualStar: number;
  monthStar: number;
  annualStarPositions: Record<string, number>; // direction → star number
  annualYear: number;
}

export interface FengShuiReading {
  luckyDirections: string[];
  avoidDirections: string[];
  luckyColors: string[];
  luckyItems: string[];
  avoidItems: string[];
  luckyProfessions: string[];
  compatiblePeopleTypes: string[];
  avoidPeopleTypes: string[];
}

export interface ZodiacCompatibility {
  bestMatches: Array<{ zodiac: string; score: number; note: string }>;
  worstMatches: Array<{ zodiac: string; score: number; note: string }>;
  clashZodiac: string;
}

export interface TaoWisdom {
  chapter: number;
  chinese: string;
  translation: string;
  theme: string;
  advice: string;
}

export interface AIReadings {
  family: string;
  love: string;
  career: string;
  money: string;
  health: string;
  yearlyOutlook: string;
  monthlyForecasts: MonthlyForecast[];
  generatedAt?: string;
}

export interface MonthlyForecast {
  month: number;        // 1–12
  solarTerm: string;
  theme: string;
  outlook: "Excellent" | "Good" | "Neutral" | "Caution" | "Challenging";
  color: string;        // hex color for the outlook indicator
}

export interface FullReading {
  id?: string;
  profileName?: string;
  uid?: string;
  birthData: BirthData;
  chineseData: ChineseCalendarData;
  bazi: BaZiReading;
  hexagram: HexagramReading;
  flyingStars: FlyingStarsReading;
  fengShui: FengShuiReading;
  compatibility: ZodiacCompatibility;
  taoWisdom: TaoWisdom;
  dominantElement: Element;
  aiReadings?: AIReadings;
  createdAt?: string;
}

export interface SavedProfile {
  id: string;
  profileName: string;
  uid: string;
  gregorianDate: string;
  zodiacAnimal: string;
  zodiacEmoji: string;
  chineseYearName: string;
  dominantElement: Element;
  createdAt: string;
}

import { BaZiReading, ChineseCalendarData, ElementBalance, Element, HeavenlyStem, EarthlyBranch, Pillar } from "@/types/bazi";
import stemsData from "@/data/heavenly-stems.json";
import branchesData from "@/data/earthly-branches.json";
import { computeElementBalance } from "./elements";

interface SolarModule {
  fromYmdHms: (y: number, m: number, d: number, h: number, min: number, s: number) => {
    getLunar: () => {
      getEightChar: () => {
        getYearGan: () => string;
        getYearZhi: () => string;
        getMonthGan: () => string;
        getMonthZhi: () => string;
        getDayGan: () => string;
        getDayZhi: () => string;
        getTimeGan: () => string;
        getTimeZhi: () => string;
      };
      getYear: () => number;
      getMonth: () => number;
      getDay: () => number;
    };
  };
}

function getStemByChar(char: string): typeof stemsData.stems[0] | undefined {
  return stemsData.stems.find((s) => s.chinese === char);
}

function getBranchByChar(char: string): typeof branchesData.branches[0] | undefined {
  return branchesData.branches.find((b) => b.chinese === char);
}

function makeStem(char: string): HeavenlyStem {
  const raw = getStemByChar(char);
  if (!raw) throw new Error(`Unknown stem: ${char}`);
  return {
    chinese: raw.chinese,
    pinyin: raw.pinyin,
    element: raw.element as Element,
    polarity: raw.polarity as "Yang" | "Yin",
    index: raw.index,
  };
}

function makeBranch(char: string): EarthlyBranch {
  const raw = getBranchByChar(char);
  if (!raw) throw new Error(`Unknown branch: ${char}`);
  return {
    chinese: raw.chinese,
    pinyin: raw.pinyin,
    zodiac: raw.zodiac,
    zodiacChinese: raw.zodiacChinese,
    zodiacEmoji: raw.zodiacEmoji,
    element: raw.element as Element,
    polarity: raw.polarity as "Yang" | "Yin",
    index: raw.index,
  };
}

export function computeBaZi(
  date: string,
  time: string
): BaZiReading {
  const [y, m, d] = date.split("-").map(Number);
  const [h, min] = time.split(":").map(Number);

  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { Solar } = require("lunar-javascript") as { Solar: SolarModule };
  const solar = Solar.fromYmdHms(y, m, d, h, min, 0);
  const lunar = solar.getLunar();
  const ec = lunar.getEightChar();

  const yearStemChar = ec.getYearGan();
  const yearBranchChar = ec.getYearZhi();
  const monthStemChar = ec.getMonthGan();
  const monthBranchChar = ec.getMonthZhi();
  const dayStemChar = ec.getDayGan();
  const dayBranchChar = ec.getDayZhi();
  const hourStemChar = ec.getTimeGan();
  const hourBranchChar = ec.getTimeZhi();

  const yearPillar: Pillar = {
    stem: makeStem(yearStemChar),
    branch: makeBranch(yearBranchChar),
    label: "Year",
  };
  const monthPillar: Pillar = {
    stem: makeStem(monthStemChar),
    branch: makeBranch(monthBranchChar),
    label: "Month",
  };
  const dayPillar: Pillar = {
    stem: makeStem(dayStemChar),
    branch: makeBranch(dayBranchChar),
    label: "Day",
  };
  const hourPillar: Pillar = {
    stem: makeStem(hourStemChar),
    branch: makeBranch(hourBranchChar),
    label: "Hour",
  };

  const pillars: [Pillar, Pillar, Pillar, Pillar] = [
    yearPillar, monthPillar, dayPillar, hourPillar,
  ];

  const dayMaster = dayPillar.stem;
  const { balance, dominant, lacking, strength } = computeElementBalance(pillars, monthPillar.branch.element as Element);

  return {
    pillars,
    dayMaster,
    dayMasterStrength: strength,
    elementBalance: balance,
    dominantElement: dominant,
    lackingElement: lacking,
    zodiacAnimal: yearPillar.branch.zodiac,
    zodiacEmoji: yearPillar.branch.zodiacEmoji,
    chineseYearName: yearStemChar + yearBranchChar,
    lunarYear: lunar.getYear(),
    lunarMonth: lunar.getMonth(),
    lunarDay: lunar.getDay(),
  };
}

export function computeChineseCalendarData(bazi: BaZiReading): ChineseCalendarData {
  const yearBranch = bazi.pillars[0].branch;
  return {
    lunarYear: bazi.lunarYear,
    lunarMonth: bazi.lunarMonth,
    lunarDay: bazi.lunarDay,
    chineseYearName: bazi.chineseYearName,
    zodiacAnimal: bazi.zodiacAnimal,
    zodiacEmoji: bazi.zodiacEmoji,
    zodiacElement: yearBranch.element,
  };
}

import { NextRequest, NextResponse } from "next/server";
import { computeBaZi, computeChineseCalendarData } from "@/lib/astrology/bazi";
import { computeFlyingStars, getFengShuiRecommendations } from "@/lib/astrology/flying-stars";
import { deriveHexagram } from "@/lib/astrology/iching";
import { getZodiacCompatibility } from "@/lib/astrology/zodiac";
import { selectTaoWisdom } from "@/lib/astrology/tao-wisdom";
import { generateMonthlyForecasts } from "@/lib/ai/prompt-builder";
import { FullReading, BirthData } from "@/types/reading";
import { Element } from "@/types/bazi";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { date, time, timezone, city } = body as {
      date: string;
      time: string;
      timezone?: string;
      city?: string;
    };

    if (!date || !time) {
      return NextResponse.json({ error: "date and time are required" }, { status: 400 });
    }

    const tz = timezone ?? "Asia/Shanghai";
    const birthData: BirthData = { gregorianDate: date, time, timezone: tz, city };

    // Compute BaZi chart
    const bazi = computeBaZi(date, time);
    const chineseData = computeChineseCalendarData(bazi);

    // Current year for annual calculations
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1;

    // Flying stars
    const yearStemIndex = bazi.pillars[0].stem.index;
    const flyingStars = computeFlyingStars(yearStemIndex, currentYear, currentMonth);

    // Feng shui recommendations
    const dayMasterElement = bazi.dayMaster.element as Element;
    const fengShui = getFengShuiRecommendations(dayMasterElement, flyingStars);

    // I Ching hexagram
    const yearBranchElement = bazi.pillars[0].branch.element as Element;
    const hexagram = deriveHexagram(dayMasterElement, yearBranchElement);

    // Zodiac compatibility
    const compatibility = getZodiacCompatibility(bazi.zodiacAnimal);

    // Tao wisdom
    const taoWisdom = selectTaoWisdom(dayMasterElement, bazi.dayMasterStrength);

    // Monthly forecasts (deterministic, no AI needed)
    const monthlyForecasts = generateMonthlyForecasts({
      bazi, chineseData, hexagram, flyingStars, fengShui, compatibility,
      taoWisdom, birthData, dominantElement: bazi.dominantElement,
    } as FullReading);

    const reading: FullReading = {
      birthData,
      chineseData,
      bazi,
      hexagram,
      flyingStars,
      fengShui,
      compatibility,
      taoWisdom,
      dominantElement: dayMasterElement,
      aiReadings: {
        family: "",
        love: "",
        career: "",
        money: "",
        health: "",
        yearlyOutlook: "",
        monthlyForecasts,
      },
    };

    return NextResponse.json(reading);
  } catch (error) {
    console.error("Reading computation error:", error);
    return NextResponse.json(
      { error: "Failed to compute reading" },
      { status: 500 }
    );
  }
}

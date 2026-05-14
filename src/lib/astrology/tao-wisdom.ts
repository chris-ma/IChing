import { TaoWisdom } from "@/types/reading";
import { Element, DayMasterStrength } from "@/types/bazi";
import taoData from "@/data/tao-chapters.json";

type PassageKey = keyof typeof taoData.passages;

export function selectTaoWisdom(
  dayMasterElement: Element,
  strength: DayMasterStrength
): TaoWisdom {
  const passages = taoData.passages;

  // Try to find a strength-specific passage
  let key: PassageKey = dayMasterElement as PassageKey;

  if (strength === "Strong" && (`${dayMasterElement.toLowerCase()}_strong` as PassageKey) in passages) {
    // noop — use element key for now
  } else if (strength === "Weak" && (`${dayMasterElement.toLowerCase()}_weak` as PassageKey) in passages) {
    // noop
  }

  const passage = passages[key] ?? passages["Wood"];

  return {
    chapter: passage.chapter,
    chinese: passage.chinese,
    translation: passage.translation,
    theme: passage.theme,
    advice: passage.advice,
  };
}

export function selectYearlyTaoWisdom(isAuspiciousYear: boolean): TaoWisdom {
  const passages = taoData.passages;
  const key = isAuspiciousYear ? "yearly_auspicious" : "yearly_challenging";
  const passage = passages[key as PassageKey] ?? passages["Wood"];
  return {
    chapter: passage.chapter,
    chinese: passage.chinese,
    translation: passage.translation,
    theme: passage.theme,
    advice: passage.advice,
  };
}

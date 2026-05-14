import { Element } from "@/types/bazi";
import { HexagramReading } from "@/types/reading";
import hexagramsData from "@/data/hexagrams.json";

type Trigram = "Qian" | "Kun" | "Zhen" | "Xun" | "Kan" | "Li" | "Gen" | "Dui";

const ELEMENT_TO_TRIGRAM: Record<Element, Trigram> = {
  Wood: "Zhen",
  Fire: "Li",
  Earth: "Kun",
  Metal: "Qian",
  Water: "Kan",
};

// Secondary mapping for variety
const ELEMENT_TO_SECONDARY_TRIGRAM: Record<Element, Trigram> = {
  Wood: "Xun",
  Fire: "Li",
  Earth: "Gen",
  Metal: "Dui",
  Water: "Kan",
};

export function deriveHexagram(
  dayMasterElement: Element,
  yearBranchElement: Element,
  useSecondary = false
): HexagramReading {
  const lowerTrigram = useSecondary
    ? ELEMENT_TO_SECONDARY_TRIGRAM[dayMasterElement]
    : ELEMENT_TO_TRIGRAM[dayMasterElement];
  const upperTrigram = useSecondary
    ? ELEMENT_TO_SECONDARY_TRIGRAM[yearBranchElement]
    : ELEMENT_TO_TRIGRAM[yearBranchElement];

  const key = `${upperTrigram}_${lowerTrigram}`;
  const sequenceMap = hexagramsData.kingWenSequence as Record<string, number>;
  const hexNumber = sequenceMap[key] ?? 1;

  const hexData = hexagramsData.hexagrams.find((h) => h.number === hexNumber);
  if (!hexData) return getDefaultHexagram();

  return {
    number: hexData.number,
    chinese: hexData.chinese,
    pinyin: hexData.pinyin,
    english: hexData.english,
    lines: hexData.lines,
    judgment: hexData.judgment,
    image: hexData.image,
    keywords: hexData.keywords,
    advice: hexData.advice,
    element: hexData.element,
  };
}

function getDefaultHexagram(): HexagramReading {
  const h = hexagramsData.hexagrams[0];
  return {
    number: h.number, chinese: h.chinese, pinyin: h.pinyin,
    english: h.english, lines: h.lines, judgment: h.judgment,
    image: h.image, keywords: h.keywords, advice: h.advice, element: h.element,
  };
}

export function getHexagramByNumber(number: number): HexagramReading | null {
  const h = hexagramsData.hexagrams.find((h) => h.number === number);
  if (!h) return null;
  return {
    number: h.number, chinese: h.chinese, pinyin: h.pinyin,
    english: h.english, lines: h.lines, judgment: h.judgment,
    image: h.image, keywords: h.keywords, advice: h.advice, element: h.element,
  };
}

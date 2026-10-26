/**
 * Hijri Date Calculator
 * Algorithmic conversion from Gregorian to Hijri (fallback for offline)
 */
import { hijriMonthsBangla, hijriMonthsEnglish } from "@/src/data/holidays";
import { HijriDate } from "@/src/types/panjika";

/**
 * Convert Gregorian date to Hijri date using Kuwaiti algorithm
 * This is an approximation - actual Hijri dates depend on moon sighting
 */
export function gregorianToHijri(date: Date): HijriDate {
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();

  // Julian Day Number calculation
  let jd: number;
  if (month <= 2) {
    const adjustedYear = year - 1;
    const adjustedMonth = month + 12;
    jd =
      Math.floor(365.25 * (adjustedYear + 4716)) +
      Math.floor(30.6001 * (adjustedMonth + 1)) +
      day -
      1524.5;
  } else {
    jd =
      Math.floor(365.25 * (year + 4716)) +
      Math.floor(30.6001 * (month + 1)) +
      day -
      1524.5;
  }

  // Gregorian correction
  const b = 2 - Math.floor(year / 100) + Math.floor(year / 400);
  jd = jd + b;

  // Convert to Hijri
  const l = Math.floor(jd - 1948439.5) + 10632;
  const n = Math.floor((l - 1) / 10631);
  const lPrime = l - 10631 * n + 354;
  const j =
    Math.floor((10985 - lPrime) / 5316) * Math.floor((50 * lPrime) / 17719) +
    Math.floor(lPrime / 5670) * Math.floor((43 * lPrime) / 15238);
  const lDoublePrime =
    lPrime -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;

  const hijriMonth = Math.floor((24 * lDoublePrime) / 709);
  const hijriDay = lDoublePrime - Math.floor((709 * hijriMonth) / 24);
  const hijriYear = 30 * n + j - 30;

  return {
    day: hijriDay,
    month: hijriMonth,
    monthName: hijriMonthsEnglish[hijriMonth - 1] || "Unknown",
    monthNameBangla: hijriMonthsBangla[hijriMonth - 1] || "অজানা",
    year: hijriYear,
  };
}

/**
 * Simple moon phase calculation
 * Returns approximate moon phase based on lunar cycle
 */
export function getMoonPhase(date: Date): {
  phase: string;
  illumination: number;
  dayOfCycle: number;
} {
  // Known new moon reference: January 6, 2000
  const knownNewMoon = new Date(2000, 0, 6, 18, 14, 0);
  const lunarCycle = 29.53058867; // days

  const daysSinceNewMoon =
    (date.getTime() - knownNewMoon.getTime()) / (1000 * 60 * 60 * 24);
  const currentCycleDay =
    ((daysSinceNewMoon % lunarCycle) + lunarCycle) % lunarCycle;

  // Calculate illumination (rough approximation)
  const illumination = Math.round(
    50 * (1 - Math.cos((2 * Math.PI * currentCycleDay) / lunarCycle)),
  );

  // Determine phase
  let phase: string;
  if (currentCycleDay < 1.85) {
    phase = "new_moon";
  } else if (currentCycleDay < 7.38) {
    phase = "waxing_crescent";
  } else if (currentCycleDay < 9.23) {
    phase = "first_quarter";
  } else if (currentCycleDay < 14.77) {
    phase = "waxing_gibbous";
  } else if (currentCycleDay < 16.61) {
    phase = "full_moon";
  } else if (currentCycleDay < 22.15) {
    phase = "waning_gibbous";
  } else if (currentCycleDay < 24.0) {
    phase = "last_quarter";
  } else {
    phase = "waning_crescent";
  }

  return {
    phase,
    illumination,
    dayOfCycle: Math.floor(currentCycleDay),
  };
}

/**
 * Calculate Tithi (lunar day) from moon phase
 */
export function calculateTithi(date: Date): {
  tithiIndex: number;
  tithiName: string;
  paksha: "shukla" | "krishna"; // Bright or dark fortnight
} {
  const moonData = getMoonPhase(date);
  const dayOfCycle = moonData.dayOfCycle;

  // Each tithi is approximately 1 day (29.53 / 30 ≈ 0.98 days)
  // Shukla paksha: days 0-14 (new moon to full moon)
  // Krishna paksha: days 15-29 (full moon to new moon)

  const tithiNames = [
    "প্রতিপদ",
    "দ্বিতীয়া",
    "তৃতীয়া",
    "চতুর্থী",
    "পঞ্চমী",
    "ষষ্ঠী",
    "সপ্তমী",
    "অষ্টমী",
    "নবমী",
    "দশমী",
    "একাদশী",
    "দ্বাদশী",
    "ত্রয়োদশী",
    "চতুর্দশী",
    "পূর্ণিমা/অমাবস্যা",
  ];

  let tithiIndex: number;
  let paksha: "shukla" | "krishna";

  if (dayOfCycle < 14.77) {
    // Shukla paksha (bright half)
    paksha = "shukla";
    tithiIndex = Math.floor((dayOfCycle * 15) / 14.77);
    if (tithiIndex > 14) tithiIndex = 14;
  } else {
    // Krishna paksha (dark half)
    paksha = "krishna";
    const krishnaDays = dayOfCycle - 14.77;
    tithiIndex = Math.floor((krishnaDays * 15) / 14.77);
    if (tithiIndex > 14) tithiIndex = 14;
  }

  const prefix = paksha === "shukla" ? "শুক্লা" : "কৃষ্ণা";
  const baseName = tithiNames[tithiIndex];
  const tithiName =
    tithiIndex === 14
      ? paksha === "shukla"
        ? "পূর্ণিমা"
        : "অমাবস্যা"
      : `${prefix} ${baseName}`;

  return {
    tithiIndex,
    tithiName,
    paksha,
  };
}

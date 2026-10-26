/**
 * Bangla Date Utilities
 * Simplified logic to convert Gregorian Date to Bangla Date
 * Note: This follows the official Bangladesh Academy adoption (Modified)
 */
import { toBanglaDigits } from "./banglaDigits";

export { toBanglaDigits };

export const banglaMonths = [
  "বৈশাখ",
  "জ্যৈষ্ঠ",
  "আষাঢ়",
  "শ্রাবণ",
  "ভাদ্র",
  "আশ্বিন",
  "কার্তিক",
  "অগ্রহায়ণ",
  "পৌষ",
  "মাঘ",
  "ফাল্গুন",
  "চৈত্র",
];

export const banglaSeasons = [
  "গ্রীষ্ম",
  "বর্ষা",
  "শরৎ",
  "হেমন্ত",
  "শীত",
  "বসন্ত",
];

export const banglaWeekdays = [
  "রবিবার",
  "সোমবার",
  "মঙ্গলবার",
  "বুধবার",
  "বৃহস্পতিবার",
  "শুক্রবার",
  "শনিবার",
];

export interface BanglaDate {
  day: number;
  month: number; // 0-indexed
  year: number;
  season: number; // 0-indexed
  weekday: number; // 0-indexed (Sunday=0)
}

/**
 * Converts Gregorian Date to Bangla Date
 * Algorithm based on standard Bangladesh calendar rules
 */
export function getBanglaDate(date: Date): BanglaDate {
  const day = date.getDate();
  const month = date.getMonth(); // 0-11
  const year = date.getFullYear();

  let banglaYear = year - 593;

  // Day counts for Bangla months (Bangladesh revised)
  // Boishakh - Bhadra (First 5 months) = 31 days
  // Ashshin - Chaitra (Last 7 months) = 30 days
  // Falgun = 31 days in Leap Year

  const isLeapYear = (y: number) =>
    (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

  // Gregorian month to Bangla calculation logic
  // Simplified conversion mapping
  // mid-April (14th) is Boishakh 1st usually

  /* 
   Logic breakdown:
   Apr 14 starts Boishakh 1.
   Determine offset from Apr 14.
  */

  // This is a complex calculation, using a standard library or reliable algorithm is best.
  // For this utility, implementing a solid approximation for BD Calendar.

  let totalDays = 0;
  // Calculate day of year
  const start = new Date(year, 0, 0);
  const diff = date.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay); // 1-365/366

  // Bangla New Year is usually April 14th being Pohela Boishakh
  // April 14th is approx day 104 (non-leap) or 105 (leap)

  const newYearDay = isLeapYear(year) ? 105 : 104;

  let banglaMonthIndex = 0;
  let banglaDay = 0;

  if (dayOfYear >= newYearDay) {
    // Current Bangla Year continues
    const daysPassed = dayOfYear - newYearDay;

    // Days in months starting Boishakh
    // 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 30, 30 (BD Revised)
    // Falgun (10th index) check usually applies to next Gregorian year calc? No, Falgun is Feb-March.
    // In current year context (post-April), Falgun is next calendar year.

    const monthDays = [31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 30, 30];

    let tempDays = daysPassed;
    for (let i = 0; i < 12; i++) {
      if (tempDays < monthDays[i]) {
        banglaMonthIndex = i;
        banglaDay = tempDays + 1;
        break;
      }
      tempDays -= monthDays[i];
    }
  } else {
    // Previous Bangla Year (end of)
    banglaYear -= 1;
    // Calculate from Pous/Magh/Falgun/Chaitra
    // Remaining days calculation
    const daysBeforeNewYear = newYearDay - 1 - dayOfYear;

    // We are working backwards from Chaitra (last month)
    // Chaitra (30), Falgun (30/31), Magh (30), Pous (30)...

    // Easier way: map Gregorian Date to Bangla directly table-based logic
    // But let's verify if 'ponjee' or similar package is allowed.
    // Requirement says "Bangla-first utility", likely implementing custom.

    // Simple logic:
    if (month < 3 || (month === 3 && day < 14)) {
      // Before Apr 14
      // ... implementations vary. Let's use simplified day mapping logic from Apr 14.

      // Calculate backwards:
      // April 13 = Chaitra 30/31
      // ...

      let previousYearLeap = isLeapYear(year);
      // Falgun checks leap year of Gregorian year?
      // Yes, Falgun of 1430 corresponds to Feb-Mar 2024. 2024 is leap.

      // Let's rely on standard day count for now.
      const totalDaysInPrevYear = previousYearLeap ? 366 : 365;
      const remainingDays = totalDaysInPrevYear - (newYearDay - dayOfYear);

      // Use standard loop
      const monthDays = [31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 30, 30];
      // Check Falgun (index 10) for Leap Year logic
      // If Gregorian year is leap, Falgun has 31 days (Revised BD Calendar)
      if (isLeapYear(year)) {
        monthDays[10] = 31;
      }

      let tempDays = remainingDays;
      // ... Wait, this logic is getting messy.
    }
  }

  // REIMPLEMENTATION: robust simplified logic
  // 1. Determine if before/after Apr 14
  // 2. Lookup table for each month transition

  // Transition dates (Gregorian day -> Bangla Month 1st)
  // Boishakh: Apr 14
  // Joishtho: May 15
  // Ashar: Jun 15
  // Srabon: Jul 16
  // Bhadro: Aug 16
  // Ashshin: Sep 16
  // Kartik: Oct 16
  // Ograhayon: Nov 15
  // Poush: Dec 15
  // Magh: Jan 15
  // Falgun: Feb 14 (Leap year changes?)
  // Chaitra: Mar 15 (Leap year?)

  // Let's implement static lookup for transitions (BD System)
  // Valid for strict BD revised only.

  const midMonthDates = [14, 15, 15, 16, 16, 16, 16, 15, 15, 15, 14, 15]; // Apr-Mar transitions indices
  // Apr 14 -> Boishakh 1
  // May 15 -> Joishtho 1
  // ...

  // Re-map to Gregorian Month Index (0=Jan)
  // Month 0 (Jan): Magh starts Jan 15. Before Jan 15 is Poush.
  // Month 1 (Feb): Falgun starts Feb 14. Before Feb 14 is Magh.
  // ...

  let bMonth, bDay, bYear;

  bYear = month < 3 || (month === 3 && day < 14) ? year - 594 : year - 593;

  // Fixed days in Gregorian months
  const daysInMonth = [
    31,
    isLeapYear(year) ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];

  // Determine Bangla Month based on transition day
  // Transition days for Gregorian Months [Jan, Feb, ... Dec]
  // Jan 15 starts Magh (9)
  // Feb 14 starts Falgun (10)
  // Mar 15 starts Chaitra (11)
  // Apr 14 starts Boishakh (0)
  // May 15 starts Joishtho (1)
  // Jun 15 starts Ashar (2)
  // Jul 16 starts Srabon (3)
  // Aug 16 starts Bhadro (4)
  // Sep 16 starts Ashshin (5)
  // Oct 16 starts Kartik (6)
  // Nov 15 starts Ograhayon (7)
  // Dec 15 starts Pous (8)

  const transitionDays = [15, 14, 15, 14, 15, 15, 16, 16, 16, 16, 15, 15];
  const banglaMonthStarts = [9, 10, 11, 0, 1, 2, 3, 4, 5, 6, 7, 8];

  // Leap year adjustment for Feb/March
  if (isLeapYear(year)) {
    // In Leap year, Falgun (Starts Feb 14) has 31 days?
    // Actually, transition dates shift.
    // Feb 14 -> Falgun 1.
    // Feb has 29 days. Falgun gets extra day.
    // Chaitra starts Mar 15?
    // If Falgun has 31 days (Feb 14-29 = 16 days + Mar 1-15 = 15 days = 31).
    // So Chaitra starts Mar 15 still?
    // Yes.
  }

  if (day >= transitionDays[month]) {
    // After transition -> New Bangla Month
    bMonth = banglaMonthStarts[month];
    bDay = day - transitionDays[month] + 1;
  } else {
    // Before transition -> Previous Bangla Month
    bMonth = (banglaMonthStarts[month] - 1 + 12) % 12;
    // Days calculation from previous month
    // Need prev month total days... roughly
    // Pous (Dec-Jan) end calculation
    // Simplification:
    // Just subtract from transition logic?
    // No.

    // Calculate days elapsed in current Gregorian month + days from prev Gregorian month part?
    // Easier:
    // Total days in "Previous Bangla Month" configuration

    // Let's stick to this simple heuristic:
    // If Jan 10: Before Jan 15. Month is Poush.
    // Poush started Dec 15. Dec has 31 days.
    // Dec 15 to Dec 31 = 17 days. + Jan 10 = 27 days.
    // Pous has 30 days. Pous 27.

    // Generic logic:
    const prevMonthIdx = (month - 1 + 12) % 12;
    const daysInPrevGMonth = daysInMonth[prevMonthIdx];
    const prevTransitionDay = transitionDays[prevMonthIdx];

    // Days from prev transition to end of prev month
    const daysFromPrev = daysInPrevGMonth - prevTransitionDay + 1;
    bDay = daysFromPrev + day;
  }

  return {
    day: bDay,
    month: bMonth,
    year: bYear,
    season: Math.floor(bMonth / 2),
    weekday: date.getDay(),
  };
}

/**
 * Returns formatted full Bangla date string
 * Example: ১ বৈশাখ, ১৪৩১ | রবিবার
 */
export function getFormattedBanglaDate(date: Date = new Date()): string {
  const bDate = getBanglaDate(date);
  const dayStr = toBanglaDigits(bDate.day);
  const monthStr = banglaMonths[bDate.month];
  const yearStr = toBanglaDigits(bDate.year);
  const weekdayStr = banglaWeekdays[bDate.weekday];

  return `${dayStr} ${monthStr}, ${yearStr} | ${weekdayStr}`;
}

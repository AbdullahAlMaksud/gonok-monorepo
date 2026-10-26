/**
 * Date Calculation Utilities
 * Helper functions for date difference and add/subtract calculations
 */
import dayjs from "dayjs";
import { toBanglaDigits } from "./banglaDate";

export interface DateDifferenceResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  totalWeekDays: number; // weekdays excluding Sat-Sun
  formattedDuration: string;
}

export interface DateAddSubtractResult {
  resultDate: Date;
  formattedDate: string;
  dayName: string;
}

/**
 * Calculate the difference between two dates
 */
export function calculateDateDifference(
  startDate: Date,
  endDate: Date,
  includeEndDay: boolean = false,
): DateDifferenceResult {
  let start = dayjs(startDate);
  let end = dayjs(endDate);

  // Swap if start is after end
  if (start.isAfter(end)) {
    [start, end] = [end, start];
  }

  // Add one day if including end day
  if (includeEndDay) {
    end = end.add(1, "day");
  }

  // Calculate total days
  const totalDays = end.diff(start, "day");

  // Calculate years, months, days breakdown
  let years = end.diff(start, "year");
  let tempDate = start.add(years, "year");

  let months = end.diff(tempDate, "month");
  tempDate = tempDate.add(months, "month");

  let days = end.diff(tempDate, "day");

  // Calculate total weeks
  const totalWeeks = Math.floor(totalDays / 7);

  // Calculate weekdays (excluding Saturday and Sunday)
  let weekdays = 0;
  let current = start.clone();
  while (current.isBefore(end)) {
    const dayOfWeek = current.day();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      weekdays++;
    }
    current = current.add(1, "day");
  }

  // Format duration string
  let durationParts: string[] = [];
  if (years > 0) {
    durationParts.push(`${toBanglaDigits(years)} বছর`);
  }
  if (months > 0) {
    durationParts.push(`${toBanglaDigits(months)} মাস`);
  }
  if (days > 0) {
    durationParts.push(`${toBanglaDigits(days)} দিন`);
  }

  const formattedDuration =
    durationParts.length > 0 ? durationParts.join(" ") : "০ দিন";

  return {
    years,
    months,
    days,
    totalDays,
    totalWeeks,
    totalWeekDays: weekdays,
    formattedDuration,
  };
}

/**
 * Add or subtract time from a date
 */
export function addSubtractFromDate(
  baseDate: Date,
  years: number,
  months: number,
  days: number,
  isSubtract: boolean = false,
): DateAddSubtractResult {
  let result = dayjs(baseDate);

  if (isSubtract) {
    result = result
      .subtract(years, "year")
      .subtract(months, "month")
      .subtract(days, "day");
  } else {
    result = result.add(years, "year").add(months, "month").add(days, "day");
  }

  const resultDate = result.toDate();

  return {
    resultDate,
    formattedDate: formatDateBangla(resultDate),
    dayName: getBanglaDayName(resultDate),
  };
}

/**
 * Format date in Bangla locale
 */
export function formatDateBangla(date: Date): string {
  const day = date.getDate();
  const year = date.getFullYear();

  const banglaMonths = [
    "জানুয়ারি",
    "ফেব্রুয়ারি",
    "মার্চ",
    "এপ্রিল",
    "মে",
    "জুন",
    "জুলাই",
    "আগস্ট",
    "সেপ্টেম্বর",
    "অক্টোবর",
    "নভেম্বর",
    "ডিসেম্বর",
  ];

  const monthName = banglaMonths[date.getMonth()];

  return `${toBanglaDigits(day)} ${monthName}, ${toBanglaDigits(year)}`;
}

/**
 * Get Bangla day name
 */
export function getBanglaDayName(date: Date): string {
  const banglaDays = [
    "রবিবার",
    "সোমবার",
    "মঙ্গলবার",
    "বুধবার",
    "বৃহস্পতিবার",
    "শুক্রবার",
    "শনিবার",
  ];
  return banglaDays[date.getDay()];
}

/**
 * Format weeks with days remaining
 */
export function formatWeeksAndDays(totalDays: number): string {
  const weeks = Math.floor(totalDays / 7);
  const days = totalDays % 7;

  if (weeks === 0) {
    return `${toBanglaDigits(days)} দিন`;
  }

  if (days === 0) {
    return `${toBanglaDigits(weeks)} সপ্তাহ`;
  }

  return `${toBanglaDigits(weeks)} সপ্তাহ ${toBanglaDigits(days)} দিন`;
}

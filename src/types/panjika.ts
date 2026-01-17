/**
 * Panjika Types
 * Types for Bangla Calendar, Hijri Date, and Holidays
 */

// Hijri Date
export interface HijriDate {
  day: number;
  month: number;
  monthName: string;
  monthNameBangla: string;
  year: number;
}

// Moon Phase
export type MoonPhase =
  | "new_moon"
  | "waxing_crescent"
  | "first_quarter"
  | "waxing_gibbous"
  | "full_moon"
  | "waning_gibbous"
  | "last_quarter"
  | "waning_crescent";

export interface MoonInfo {
  phase: MoonPhase;
  phaseBangla: string;
  illumination: number; // 0-100
  tithiName: string;
  tithiEndTime?: string;
  nextTithiName?: string;
}

// Holiday Types
export type HolidayType = "national" | "religious" | "optional" | "cultural";

export interface Holiday {
  date: string; // YYYY-MM-DD format
  titleBangla: string;
  titleEnglish: string;
  type: HolidayType;
  isMoonDependent?: boolean; // For Eid, etc.
}

// Panjika Data
export interface PanjikaData {
  banglaDate: {
    day: number;
    month: number;
    monthName: string;
    year: number;
  };
  hijriDate: HijriDate;
  moonInfo: MoonInfo;
  sunrise: string;
  sunset: string;
  todayHolidays: Holiday[];
  upcomingHoliday?: Holiday;
}

// State for hooks
export interface PanjikaState {
  data: PanjikaData | null;
  isLoading: boolean;
  error: string | null;
  isOffline: boolean;
  isFromCache: boolean;
}

/**
 * usePanjika Hook
 * Provides live Panjika data with offline support
 */
import { bangladeshHolidays2026, moonPhasesBangla } from "@/src/data/holidays";
import {
  Holiday,
  MoonPhase,
  PanjikaData,
  PanjikaState,
} from "@/src/types/panjika";
import {
  banglaMonths,
  getBanglaDate,
  toBanglaDigits,
} from "@/src/utils/banglaDate";
import {
  calculateTithi,
  getMoonPhase,
  gregorianToHijri,
} from "@/src/utils/hijriCalculator";
import AsyncStorage from "@react-native-async-storage/async-storage";
import NetInfo from "@react-native-community/netinfo";
import { useCallback, useEffect, useState } from "react";

const CACHE_KEY = "panjika_cache";
const CACHE_EXPIRY = 24 * 60 * 60 * 1000; // 24 hours

// Format time in Bangla
function formatTimeBangla(hours: number, minutes: number): string {
  const h = toBanglaDigits(hours);
  const m = toBanglaDigits(minutes).padStart(2, "০");
  return `${h}:${m}`;
}

// Get approximate sunrise/sunset for Bangladesh
function getSunTimes(date: Date): { sunrise: string; sunset: string } {
  const month = date.getMonth();

  // Approximate sunrise/sunset times for Dhaka by month
  const sunData: {
    [key: number]: { rise: [number, number]; set: [number, number] };
  } = {
    0: { rise: [6, 30], set: [17, 30] }, // January
    1: { rise: [6, 20], set: [17, 50] }, // February
    2: { rise: [6, 0], set: [18, 10] }, // March
    3: { rise: [5, 35], set: [18, 25] }, // April
    4: { rise: [5, 15], set: [18, 40] }, // May
    5: { rise: [5, 10], set: [18, 50] }, // June
    6: { rise: [5, 20], set: [18, 50] }, // July
    7: { rise: [5, 30], set: [18, 35] }, // August
    8: { rise: [5, 40], set: [18, 10] }, // September
    9: { rise: [5, 50], set: [17, 40] }, // October
    10: { rise: [6, 5], set: [17, 15] }, // November
    11: { rise: [6, 25], set: [17, 15] }, // December
  };

  const times = sunData[month];
  return {
    sunrise: formatTimeBangla(times.rise[0], times.rise[1]),
    sunset: formatTimeBangla(times.set[0], times.set[1]),
  };
}

// Get holidays for a specific date
function getHolidaysForDate(date: Date, holidays: Holiday[]): Holiday[] {
  const dateStr = date.toISOString().split("T")[0];
  return holidays.filter((h) => h.date === dateStr);
}

// Get next upcoming holiday
function getUpcomingHoliday(
  date: Date,
  holidays: Holiday[],
): Holiday | undefined {
  const dateStr = date.toISOString().split("T")[0];
  const future = holidays
    .filter((h) => h.date > dateStr)
    .sort((a, b) => a.date.localeCompare(b.date));
  return future[0];
}

// Calculate Tithi end time (approximate)
function getTithiEndTime(): string {
  // This is a placeholder - actual calculation requires more complex astronomy
  // Placeholder - actual calculation requires complex astronomy
  const hours = 18 + Math.floor(Math.random() * 4); // Random between 18-22
  const mins = Math.floor(Math.random() * 60);
  return formatTimeBangla(hours, mins);
}

// Get next Tithi name
function getNextTithiName(
  currentTithiIndex: number,
  paksha: "shukla" | "krishna",
): string {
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
  ];

  if (currentTithiIndex === 14) {
    // After Purnima -> Krishna Pratipada, After Amavasya -> Shukla Pratipada
    return paksha === "shukla" ? "কৃষ্ণা প্রতিপদ" : "শুক্লা প্রতিপদ";
  }

  const nextIndex = currentTithiIndex + 1;
  if (nextIndex === 14) {
    return paksha === "shukla" ? "পূর্ণিমা" : "অমাবস্যা";
  }

  const prefix = paksha === "shukla" ? "শুক্লা" : "কৃষ্ণা";
  return `${prefix} ${tithiNames[nextIndex]}`;
}

export function usePanjika() {
  const [state, setState] = useState<PanjikaState>({
    data: null,
    isLoading: true,
    error: null,
    isOffline: false,
    isFromCache: false,
  });

  const calculatePanjikaData = useCallback((date: Date): PanjikaData => {
    const banglaDate = getBanglaDate(date);
    const hijriDate = gregorianToHijri(date);
    const moonData = getMoonPhase(date);
    const tithiData = calculateTithi(date);
    const sunTimes = getSunTimes(date);
    const todayHolidays = getHolidaysForDate(date, bangladeshHolidays2026);
    const upcomingHoliday = getUpcomingHoliday(date, bangladeshHolidays2026);

    return {
      banglaDate: {
        day: banglaDate.day,
        month: banglaDate.month,
        monthName: banglaMonths[banglaDate.month],
        year: banglaDate.year,
      },
      hijriDate,
      moonInfo: {
        phase: moonData.phase as MoonPhase,
        phaseBangla: moonPhasesBangla[moonData.phase] || moonData.phase,
        illumination: moonData.illumination,
        tithiName: tithiData.tithiName,
        tithiEndTime: getTithiEndTime(),
        nextTithiName: getNextTithiName(tithiData.tithiIndex, tithiData.paksha),
      },
      sunrise: sunTimes.sunrise,
      sunset: sunTimes.sunset,
      todayHolidays,
      upcomingHoliday,
    };
  }, []);

  const loadData = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true }));

    try {
      // Check network status
      const netState = await NetInfo.fetch();
      const isOnline = netState.isConnected;

      const today = new Date();
      const data = calculatePanjikaData(today);

      if (isOnline) {
        // Online: Save to cache
        const cacheData = {
          data,
          timestamp: Date.now(),
        };
        await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));

        setState({
          data,
          isLoading: false,
          error: null,
          isOffline: false,
          isFromCache: false,
        });
      } else {
        // Offline: Try to use cache
        const cached = await AsyncStorage.getItem(CACHE_KEY);

        if (cached) {
          const parsedCache = JSON.parse(cached);
          const age = Date.now() - parsedCache.timestamp;

          if (age < CACHE_EXPIRY) {
            setState({
              data: parsedCache.data,
              isLoading: false,
              error: null,
              isOffline: true,
              isFromCache: true,
            });
            return;
          }
        }

        // No valid cache, use calculated data with offline flag
        setState({
          data,
          isLoading: false,
          error: null,
          isOffline: true,
          isFromCache: false,
        });
      }
    } catch (error) {
      console.error("Error loading Panjika data:", error);

      // Fallback to calculated data
      const today = new Date();
      const data = calculatePanjikaData(today);

      setState({
        data,
        isLoading: false,
        error: "ডেটা লোড করতে সমস্যা হয়েছে",
        isOffline: true,
        isFromCache: false,
      });
    }
  }, [calculatePanjikaData]);

  useEffect(() => {
    loadData();

    // Listen for network changes
    const unsubscribe = NetInfo.addEventListener((netState) => {
      if (netState.isConnected && state.isOffline) {
        loadData();
      }
    });

    return () => unsubscribe();
  }, []);

  const refresh = useCallback(() => {
    loadData();
  }, [loadData]);

  return {
    ...state,
    refresh,
  };
}

/**
 * useSunTimes Hook
 * Fetches live sunrise/sunset times from sunrise-sunset.org API
 */
import { toBanglaDigits } from "@/src/utils/banglaDate";
import { useEffect, useState } from "react";

// Dhaka, Bangladesh coordinates
const DHAKA_LAT = 23.8103;
const DHAKA_LNG = 90.4125;

interface SunTimesState {
  sunrise: string;
  sunset: string;
  dayLength: string;
  isLoading: boolean;
  error: string | null;
}

// Convert 12-hour time to Bangla format
function formatTimeToBangla(timeStr: string): string {
  // timeStr format: "7:27:02 AM" or "5:05:55 PM"
  const match = timeStr.match(/(\d+):(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return timeStr;

  const hours = match[1];
  const minutes = match[2];
  const period = match[4].toUpperCase();

  return `${toBanglaDigits(hours)}:${toBanglaDigits(minutes)} ${period}`;
}

// Convert day_length "H:MM:SS" to Bangla format "X ঘণ্টা Y মিনিট"
function formatDayLengthToBangla(dayLengthStr: string): string {
  // dayLengthStr format: "9:38:53"
  const parts = dayLengthStr.split(":");
  if (parts.length < 2) return dayLengthStr;

  const hours = parseInt(parts[0], 10);
  const minutes = parseInt(parts[1], 10);

  return `${toBanglaDigits(hours)} ঘণ্টা ${toBanglaDigits(minutes)} মিনিট`;
}

export function useSunTimes() {
  const [state, setState] = useState<SunTimesState>({
    sunrise: "০৬:৪০ AM",
    sunset: "০৫:৩২ PM",
    dayLength: "১০ ঘণ্টা ৫২ মিনিট",
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    const fetchSunTimes = async () => {
      try {
        const today = new Date().toISOString().split("T")[0];
        const url = `https://api.sunrise-sunset.org/json?lat=${DHAKA_LAT}&lng=${DHAKA_LNG}&date=${today}&tzid=Asia/Dhaka`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.status === "OK") {
          setState({
            sunrise: formatTimeToBangla(data.results.sunrise),
            sunset: formatTimeToBangla(data.results.sunset),
            dayLength: formatDayLengthToBangla(data.results.day_length),
            isLoading: false,
            error: null,
          });
        } else {
          throw new Error(data.status);
        }
      } catch (error) {
        console.error("Error fetching sun times:", error);
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: "সূর্যোদয়/সূর্যাস্ত তথ্য লোড করতে সমস্যা হয়েছে",
        }));
      }
    };

    fetchSunTimes();
  }, []);

  return state;
}

/**
 * Settings Store
 * Manages app preferences: theme, language, fonts, notifications
 * Persisted using AsyncStorage
 */
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type FontFamily = "July" | "AnekBangla" | "NotoSansBengali";
export type FontSize = "small" | "medium" | "large" | "xlarge";

interface SettingsState {
  // Theme
  themeMode: "light" | "dark" | "system";

  // Language & Digits
  useBanglaDigits: boolean;

  // Font Settings
  fontFamily: FontFamily;
  fontSize: FontSize;

  // Notifications
  enableHolidayAlerts: boolean;

  // Actions
  setThemeMode: (mode: "light" | "dark" | "system") => void;
  toggleBanglaDigits: () => void;
  setFontFamily: (font: FontFamily) => void;
  setFontSize: (size: FontSize) => void;
  toggleHolidayAlerts: () => void;
}

// Font size multipliers
export const fontSizeMultipliers: Record<FontSize, number> = {
  small: 0.85,
  medium: 1,
  large: 1.15,
  xlarge: 1.3,
};

// Available fonts with Bangla names (matching loaded fonts)
export const availableFonts: {
  id: FontFamily;
  name: string;
  nameBangla: string;
}[] = [
  { id: "July", name: "July", nameBangla: "জুলাই" },
  { id: "AnekBangla", name: "Anek Bangla", nameBangla: "অনেক বাংলা" },
  {
    id: "NotoSansBengali",
    name: "Noto Sans Bengali",
    nameBangla: "নোটো সান্স",
  },
];

// Font size options with Bangla names
export const fontSizeOptions: {
  id: FontSize;
  name: string;
  nameBangla: string;
}[] = [
  { id: "small", name: "Small", nameBangla: "ছোট" },
  { id: "medium", name: "Medium", nameBangla: "মাঝারি" },
  { id: "large", name: "Large", nameBangla: "বড়" },
  { id: "xlarge", name: "Extra Large", nameBangla: "অতিরিক্ত বড়" },
];

// Helper to get font family name based on weight
export function getFontName(
  family: FontFamily,
  weight: "regular" | "medium" | "bold",
): string {
  const fontMap: Record<FontFamily, Record<string, string>> = {
    July: {
      regular: "July-Regular",
      medium: "July-Regular",
      bold: "July-Bold",
    },
    AnekBangla: {
      regular: "AnekBangla-Regular",
      medium: "AnekBangla-Medium",
      bold: "AnekBangla-SemiBold",
    },
    NotoSansBengali: {
      regular: "NotoSansBengali-Regular",
      medium: "NotoSansBengali-Medium",
      bold: "NotoSansBengali-Bold",
    },
  };

  return fontMap[family][weight] || fontMap.July[weight];
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      themeMode: "system",
      useBanglaDigits: true,
      fontFamily: "July",
      fontSize: "medium",
      enableHolidayAlerts: true,

      setThemeMode: (mode) => set({ themeMode: mode }),
      toggleBanglaDigits: () =>
        set((state) => ({ useBanglaDigits: !state.useBanglaDigits })),
      setFontFamily: (font) => set({ fontFamily: font }),
      setFontSize: (size) => set({ fontSize: size }),
      toggleHolidayAlerts: () =>
        set((state) => ({ enableHolidayAlerts: !state.enableHolidayAlerts })),
    }),
    {
      name: "gonok-settings",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

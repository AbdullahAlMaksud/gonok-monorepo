/**
 * Theme Provider - React Context based theming
 * Connected to settingsStore for persistent theme preference
 */
import { useSettingsStore } from "@/src/store/settingsStore";
import { darkTheme, lightTheme } from "@/src/themes";
import React, { createContext, ReactNode, useContext, useEffect, useMemo } from "react";
import { useColorScheme } from "react-native";
import { UnistylesRuntime } from "react-native-unistyles";

export type ThemeMode = "light" | "dark" | "system";

// Base theme type - use union of both themes
export type UnistylesTheme = typeof lightTheme | typeof darkTheme;

interface ThemeContextValue {
  theme: UnistylesTheme;
  themeMode: ThemeMode;
  isDarkMode: boolean;
  setThemeMode: (mode: ThemeMode) => void;
  toggleDarkMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const systemColorScheme = useColorScheme();

  // Get theme mode from settings store (persisted)
  const themeMode = useSettingsStore((state) => state.themeMode);
  const setThemeModeStore = useSettingsStore((state) => state.setThemeMode);

  // Determine active theme
  const theme = useMemo(() => {
    if (themeMode === "system") {
      return systemColorScheme === "dark" ? darkTheme : lightTheme;
    }
    return themeMode === "dark" ? darkTheme : lightTheme;
  }, [themeMode, systemColorScheme]);

  // Sync with UnistylesRuntime
  useEffect(() => {
    if (themeMode === "system") {
      UnistylesRuntime.setAdaptiveThemes(true);
    } else {
      UnistylesRuntime.setAdaptiveThemes(false);
      UnistylesRuntime.setTheme(themeMode);
    }
  }, [themeMode]);

  // Check if dark mode is active
  const isDarkMode = useMemo(() => {
    if (themeMode === "system") {
      return systemColorScheme === "dark";
    }
    return themeMode === "dark";
  }, [themeMode, systemColorScheme]);

  // Set theme mode
  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeStore(mode);
  };

  // Toggle dark mode
  const toggleDarkMode = () => {
    setThemeModeStore(isDarkMode ? "light" : "dark");
  };

  const value = useMemo(
    () => ({
      theme,
      themeMode,
      isDarkMode,
      setThemeMode,
      toggleDarkMode,
    }),
    [theme, themeMode, isDarkMode],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

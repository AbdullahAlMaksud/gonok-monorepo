import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";

import { breakpoints, darkTheme, lightTheme } from "@/src/themes";

const appThemes = {
  light: lightTheme,
  dark: darkTheme,
};

type AppBreakpoints = typeof breakpoints;
type AppThemes = typeof appThemes;

// Derive the theme type from lightTheme
export type UnistylesTheme = typeof lightTheme;

export type { UnistylesRuntime };

declare module "react-native-unistyles" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface UnistylesThemes extends AppThemes {}
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface UnistylesBreakpoints extends AppBreakpoints {}
}

StyleSheet.configure({
  settings: {
    initialTheme: "light",
  },
  breakpoints,
  themes: appThemes,
});

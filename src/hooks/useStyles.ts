import { useTheme } from "@/src/lib/ThemeProvider";

/**
 * Custom hook to resolve stylesheets with theme
 * Replaces useUnistyles-based implementation
 */
export function useStyles<T>(stylesheet?: (theme: any, rt?: any) => T) {
  const { theme } = useTheme();

  return {
    styles: stylesheet ? stylesheet(theme) : ({} as T),
    theme,
  };
}

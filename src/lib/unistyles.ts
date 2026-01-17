/**
 * Unistyles compatibility layer
 * This re-exports the theme type for backward compatibility
 */
import { lightTheme } from "@/src/themes";

export type UnistylesTheme = typeof lightTheme;

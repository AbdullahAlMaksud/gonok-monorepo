/**
 * Unistyles helper utilities for Unistyles 3.x
 * Note: Unistyles 3.x doesn't use hooks - it uses StyleSheet.create directly
 */
import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";

/**
 * Get current theme from Unistyles Runtime
 * This is NOT a hook - it reads the current theme synchronously
 */
export function getTheme() {
  return UnistylesRuntime.getTheme();
}

/**
 * Get current runtime info from Unistyles
 */
export function getRuntime() {
  return UnistylesRuntime;
}

/**
 * Create styles with theme support
 * Use this instead of the old useStyles hook
 *
 * @example
 * const stylesheet = StyleSheet.create((theme) => ({
 *   container: { backgroundColor: theme.colors.background }
 * }));
 *
 * // In component:
 * const theme = getTheme();
 * <View style={stylesheet.container} />
 */
export { StyleSheet };

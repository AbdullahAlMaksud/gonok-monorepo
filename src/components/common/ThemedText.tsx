/**
 * ThemedText Component
 * Theme-aware text with dynamic Bangla font support from settings
 */
import { useTheme } from "@/src/lib/ThemeProvider";
import {
  fontSizeMultipliers,
  getFontName,
  useSettingsStore,
} from "@/src/store/settingsStore";
import { Text, TextProps, TextStyle } from "react-native";

type FontWeight = "regular" | "medium" | "bold";
type TextSize =
  | "xs"
  | "sm"
  | "base"
  | "md"
  | "lg"
  | "xl"
  | "2xl"
  | "3xl"
  | "4xl"
  | "5xl";
type TextColor =
  | "primary"
  | "secondary"
  | "muted"
  | "success"
  | "danger"
  | "warning";

interface ThemedTextProps extends TextProps {
  /** Font weight - maps to font family */
  weight?: FontWeight;
  /** Text size - maps to theme font sizes */
  size?: TextSize;
  /** Text color variant */
  color?: TextColor;
  /** Center align text */
  center?: boolean;
  /** Custom style override */
  style?: TextStyle;
}

export function ThemedText({
  children,
  weight = "regular",
  size = "base",
  color = "primary",
  center = false,
  style,
  ...props
}: ThemedTextProps) {
  const { theme } = useTheme();
  const { fontFamily, fontSize: fontSizeSetting } = useSettingsStore();

  // Get dynamic font family from settings
  const dynamicFontFamily = getFontName(fontFamily, weight);

  // Apply font size multiplier from settings
  const baseFontSize = theme.fontSizes[size];
  const finalFontSize = baseFontSize * fontSizeMultipliers[fontSizeSetting];
  const lineHeight = finalFontSize * theme.lineHeights.normal;

  const colorMap = {
    primary: theme.colors.textPrimary,
    secondary: theme.colors.textSecondary,
    muted: theme.colors.textMuted,
    success: theme.colors.success,
    danger: theme.colors.danger,
    warning: theme.colors.warning,
  };

  const dynamicStyle: TextStyle = {
    fontFamily: dynamicFontFamily,
    fontSize: finalFontSize,
    lineHeight,
    color: colorMap[color],
    textAlign: center ? "center" : "left",
  };

  return (
    <Text style={[dynamicStyle, style]} {...props}>
      {children}
    </Text>
  );
}

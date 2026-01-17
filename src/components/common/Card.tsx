/**
 * Card Component
 * Elevated card with shadow and rounded corners
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { View, ViewStyle } from "react-native";

interface CardProps {
  children: React.ReactNode;
  variant?: "flat" | "elevated" | "outlined";
  padding?: "none" | "sm" | "md" | "lg";
  radius?: "none" | "sm" | "md" | "lg" | "xl";
  style?: ViewStyle;
}

export function Card({
  children,
  variant = "elevated",
  padding = "md",
  radius = "md",
  style,
}: CardProps) {
  const { styles } = useStyles(stylesheet);

  return (
    <View
      style={
        [
          styles.base,
          styles[`variant_${variant}`],
          styles[`padding_${padding}`],
          styles[`radius_${radius}`],
          style,
        ] as any
      }
    >
      {children}
    </View>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  base: {
    backgroundColor: theme.colors.card,
    overflow: "hidden",
  } as ViewStyle,
  // Variants
  variant_flat: {
    borderWidth: 0,
    backgroundColor: theme.colors.surface,
  } as ViewStyle,
  variant_elevated: {
    ...theme.shadows.sm,
    backgroundColor: theme.colors.card,
  } as ViewStyle,
  variant_outlined: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: "transparent",
  } as ViewStyle,
  // Padding
  padding_none: {
    padding: 0,
  } as ViewStyle,
  padding_sm: {
    padding: theme.spacing[2],
  } as ViewStyle,
  padding_md: {
    padding: theme.spacing[4],
  } as ViewStyle,
  padding_lg: {
    padding: theme.spacing[6],
  } as ViewStyle,
  // Radius
  radius_none: {
    borderRadius: 0,
  } as ViewStyle,
  radius_sm: {
    borderRadius: theme.radius.sm,
  } as ViewStyle,
  radius_md: {
    borderRadius: theme.radius.md,
  } as ViewStyle,
  radius_lg: {
    borderRadius: theme.radius.lg,
  } as ViewStyle,
  radius_xl: {
    borderRadius: theme.radius.xl,
  } as ViewStyle,
});

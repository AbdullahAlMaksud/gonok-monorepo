/**
 * Card Component
 * Elevated card with shadow and rounded corners
 */
import { View, ViewStyle } from "react-native";
import { StyleSheet } from "react-native-unistyles";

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

const styles = StyleSheet.create((theme) => ({
  base: {
    backgroundColor: theme.colors.card,
    overflow: "hidden",
  },
  // Variants
  variant_flat: {
    borderWidth: 0,
    backgroundColor: theme.colors.surface,
  },
  variant_elevated: {
    ...theme.shadows.sm,
    backgroundColor: theme.colors.card,
  },
  variant_outlined: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: "transparent",
  },
  // Padding
  padding_none: {
    padding: 0,
  },
  padding_sm: {
    padding: theme.spacing[2],
  },
  padding_md: {
    padding: theme.spacing[4],
  },
  padding_lg: {
    padding: theme.spacing[6],
  },
  // Radius
  radius_none: {
    borderRadius: 0,
  },
  radius_sm: {
    borderRadius: theme.radius.sm,
  },
  radius_md: {
    borderRadius: theme.radius.md,
  },
  radius_lg: {
    borderRadius: theme.radius.lg,
  },
  radius_xl: {
    borderRadius: theme.radius.xl,
  },
}));

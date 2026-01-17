/**
 * Button Component
 * Primary, secondary, and outline button variants
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  ViewStyle,
} from "react-native";

import { ThemedText } from "./ThemedText";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends Omit<PressableProps, "style"> {
  /** Button text */
  title: string;
  /** Button variant */
  variant?: ButtonVariant;
  /** Button size */
  size?: ButtonSize;
  /** Full width button */
  fullWidth?: boolean;
  /** Loading state */
  loading?: boolean;
  /** Custom style override */
  style?: ViewStyle;
}

export function Button({
  title,
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  disabled,
  style,
  ...props
}: ButtonProps) {
  const { styles } = useStyles(stylesheet);
  const isDisabled = disabled || loading;

  return (
    <Pressable
      style={({ pressed }) =>
        [
          styles.base,
          styles[`variant_${variant}`],
          // @ts-ignore
          styles[`size_${size}`],
          fullWidth && styles.fullWidth,
          pressed && styles.pressed,
          isDisabled && styles.disabled,
          style,
        ] as any
      }
      disabled={isDisabled}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === "primary" ? "#FFFFFF" : "#22C55E"}
        />
      ) : (
        <ThemedText
          weight="medium"
          size={size === "sm" ? "sm" : size === "lg" ? "lg" : "base"}
          style={
            [
              styles.text,
              variant === "primary" && styles.textPrimary,
              variant === "secondary" && styles.textSecondary,
              // @ts-ignore
              variant === "outline" && styles.textOutline,
              // @ts-ignore
              variant === "ghost" && styles.textGhost,
            ] as any
          }
        >
          {title}
        </ThemedText>
      )}
    </Pressable>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.radius.lg,
  } as ViewStyle,
  // Variants
  variant_primary: {
    backgroundColor: theme.colors.primary,
  } as ViewStyle,
  variant_secondary: {
    backgroundColor: theme.colors.primarySoft,
  } as ViewStyle,
  variant_outline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: theme.colors.primary,
  } as ViewStyle,
  variant_ghost: {
    backgroundColor: "transparent",
  } as ViewStyle,
  // Sizes
  size_sm: {
    paddingVertical: theme.spacing[2],
    paddingHorizontal: theme.spacing[3],
  } as ViewStyle,
  size_md: {
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
  } as ViewStyle,
  size_lg: {
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[6],
  } as ViewStyle,
  // States
  fullWidth: {
    width: "100%",
  } as ViewStyle,
  pressed: {
    opacity: 0.8,
  } as ViewStyle,
  disabled: {
    opacity: 0.5,
  } as ViewStyle,
  // Text styles
  text: {},
  textPrimary: {
    color: "#FFFFFF",
  },
  textSecondary: {
    color: theme.colors.primary,
  },
  textOutline: {
    color: theme.colors.primary,
  },
  textGhost: {
    color: theme.colors.primary,
  },
});

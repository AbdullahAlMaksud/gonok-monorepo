/**
 * IconButton Component
 * Icon-only button for actions
 */
import { Ionicons } from "@expo/vector-icons";
import { Pressable, PressableProps, ViewStyle } from "react-native";
import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";

type IconButtonVariant = "primary" | "secondary" | "outline" | "ghost";

interface IconButtonProps extends Omit<PressableProps, "style"> {
  name: keyof typeof Ionicons.glyphMap;
  variant?: IconButtonVariant;
  size?: number;
  color?: string;
  style?: ViewStyle;
}

export function IconButton({
  name,
  variant = "ghost",
  size = 24,
  color,
  style,
  ...props
}: IconButtonProps) {
  const theme = UnistylesRuntime.getTheme();

  const iconColor =
    color ||
    (variant === "primary"
      ? "#FFFFFF"
      : variant === "secondary"
        ? theme.colors.primary
        : theme.colors.textPrimary);

  return (
    <Pressable
      style={({ pressed }) =>
        [
          styles.base,
          styles[`variant_${variant}`],
          pressed && styles.pressed,
          style,
        ] as any
      }
      {...props}
    >
      <Ionicons name={name} size={size} color={iconColor} />
    </Pressable>
  );
}

const styles = StyleSheet.create((theme) => ({
  base: {
    padding: theme.spacing[2],
    borderRadius: theme.radius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  variant_primary: {
    backgroundColor: theme.colors.primary,
  },
  variant_secondary: {
    backgroundColor: theme.colors.primarySoft,
  },
  variant_outline: {
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  variant_ghost: {
    backgroundColor: "transparent",
  },
  pressed: {
    opacity: 0.7,
    backgroundColor: "rgba(0,0,0,0.1)",
  },
}));

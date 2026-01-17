/**
 * IconButton Component
 * Icon-only button for actions
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, PressableProps, ViewStyle } from "react-native";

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
  const { styles, theme } = useStyles(stylesheet);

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

const stylesheet = (theme: UnistylesTheme) => ({
  base: {
    padding: theme.spacing[2],
    borderRadius: theme.radius.full,
    alignItems: "center",
    justifyContent: "center",
  } as ViewStyle,
  variant_primary: {
    backgroundColor: theme.colors.primary,
  } as ViewStyle,
  variant_secondary: {
    backgroundColor: theme.colors.primarySoft,
  } as ViewStyle,
  variant_outline: {
    borderWidth: 1,
    borderColor: theme.colors.border,
  } as ViewStyle,
  variant_ghost: {
    backgroundColor: "transparent",
  } as ViewStyle,
  pressed: {
    opacity: 0.7,
    backgroundColor: theme.colors.black10 || "rgba(0,0,0,0.1)",
  } as ViewStyle,
});

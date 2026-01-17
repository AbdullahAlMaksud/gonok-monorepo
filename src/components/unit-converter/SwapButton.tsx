/**
 * Swap Button Component
 * Compact floating button to swap input/output units
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, ViewStyle } from "react-native";

interface SwapButtonProps {
  onPress: () => void;
}

export function SwapButton({ onPress }: SwapButtonProps) {
  const { styles, theme } = useStyles(stylesheet);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed] as any}
    >
      <Ionicons name="swap-vertical" size={20} color="#FFFFFF" />
    </Pressable>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  button: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginVertical: -theme.spacing[2],
    zIndex: 10,
    ...theme.shadows.md,
  } as ViewStyle,
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.95 }],
  } as ViewStyle,
});

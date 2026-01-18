/**
 * Swap Button Component
 * Compact floating button to swap input/output units
 */
import { Ionicons } from "@expo/vector-icons";
import { Pressable } from "react-native";
import { StyleSheet } from "react-native-unistyles";

interface SwapButtonProps {
  onPress: () => void;
}

export function SwapButton({ onPress }: SwapButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed] as any}
    >
      <Ionicons name="swap-vertical" size={20} color="#FFFFFF" />
    </Pressable>
  );
}

const styles = StyleSheet.create((theme) => ({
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
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.95 }],
  },
}));

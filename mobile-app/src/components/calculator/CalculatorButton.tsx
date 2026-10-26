/**
 * Calculator Button Component
 * Individual calculator button with different variants
 */
import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text } from "react-native";
import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";

type ButtonVariant = "number" | "operator" | "function" | "equals" | "action";

interface CalculatorButtonProps {
  label?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  variant?: ButtonVariant;
  onPress: () => void;
  wide?: boolean;
}

export function CalculatorButton({
  label,
  icon,
  variant = "number",
  onPress,
  wide = false,
}: CalculatorButtonProps) {
  const theme = UnistylesRuntime.getTheme();

  const getButtonStyle = () => {
    switch (variant) {
      case "operator":
        return styles.operatorButton;
      case "function":
        return styles.functionButton;
      case "equals":
        return styles.equalsButton;
      case "action":
        return styles.actionButton;
      default:
        return styles.numberButton;
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case "operator":
        return theme.colors.primary;
      case "function":
        return theme.colors.primary;
      case "equals":
        return "#FFFFFF";
      case "action":
        return theme.colors.danger;
      default:
        return theme.colors.textPrimary;
    }
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) =>
        [
          styles.button,
          getButtonStyle(),
          wide && styles.wideButton,
          pressed && styles.pressed,
        ] as any
      }
    >
      {icon ? (
        <Ionicons name={icon} size={20} color={getTextColor()} />
      ) : (
        <Text style={[styles.buttonText, { color: getTextColor() }] as any}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create((theme) => ({
  button: {
    flex: 1,
    margin: 4,
    borderRadius: theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
    // height: 52, // Removed to allow flex growth
  },
  numberButton: {
    backgroundColor: theme.colors.card,
    ...theme.shadows.xs,
  },
  operatorButton: {
    backgroundColor: "#E8F5E9",
  },
  functionButton: {
    backgroundColor: theme.colors.card,
    ...theme.shadows.xs,
  },
  equalsButton: {
    backgroundColor: theme.colors.primary,
    flex: 2,
  },
  actionButton: {
    backgroundColor: theme.colors.card,
    ...theme.shadows.xs,
  },
  wideButton: {
    flex: 2,
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.96 }],
  },
  buttonText: {
    fontFamily: "July-Bold",
    fontSize: 24,
  },
}));

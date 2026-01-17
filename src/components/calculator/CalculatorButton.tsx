/**
 * Calculator Button Component
 * Individual calculator button with different variants
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, TextStyle, ViewStyle } from "react-native";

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
  const { styles, theme } = useStyles(stylesheet);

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

const stylesheet = (theme: UnistylesTheme) => ({
  button: {
    flex: 1,
    margin: 4,
    borderRadius: theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
    height: 52,
  } as ViewStyle,
  numberButton: {
    backgroundColor: theme.colors.card,
    ...theme.shadows.xs,
  } as ViewStyle,
  operatorButton: {
    backgroundColor: "#E8F5E9",
  } as ViewStyle,
  functionButton: {
    backgroundColor: theme.colors.card,
    ...theme.shadows.xs,
  } as ViewStyle,
  equalsButton: {
    backgroundColor: theme.colors.primary,
    flex: 2,
  } as ViewStyle,
  actionButton: {
    backgroundColor: theme.colors.card,
    ...theme.shadows.xs,
  } as ViewStyle,
  wideButton: {
    flex: 2,
  } as ViewStyle,
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.96 }],
  } as ViewStyle,
  buttonText: {
    fontFamily: "July-Bold",
    fontSize: 24,
  } as TextStyle,
});

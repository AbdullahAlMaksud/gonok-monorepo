/**
 * Numeric Keypad Component
 * Compact keypad with Bangla digit support
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { toBanglaDigits } from "@/src/utils/banglaDate";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, TextStyle, View, ViewStyle } from "react-native";

interface NumericKeypadProps {
  onDigitPress: (digit: string) => void;
  onDecimalPress: () => void;
  onBackspacePress: () => void;
  useBangla?: boolean;
}

export function NumericKeypad({
  onDigitPress,
  onDecimalPress,
  onBackspacePress,
  useBangla = true,
}: NumericKeypadProps) {
  const { styles, theme } = useStyles(stylesheet);

  const getDigitLabel = (digit: string) => {
    return useBangla ? toBanglaDigits(parseInt(digit)) : digit;
  };

  const renderButton = (digit: string, onPress: () => void) => (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed] as any}
    >
      <Text style={styles.buttonText}>{getDigitLabel(digit)}</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {/* Row 1 */}
      <View style={styles.row}>
        {renderButton("1", () => onDigitPress("1"))}
        {renderButton("2", () => onDigitPress("2"))}
        {renderButton("3", () => onDigitPress("3"))}
      </View>

      {/* Row 2 */}
      <View style={styles.row}>
        {renderButton("4", () => onDigitPress("4"))}
        {renderButton("5", () => onDigitPress("5"))}
        {renderButton("6", () => onDigitPress("6"))}
      </View>

      {/* Row 3 */}
      <View style={styles.row}>
        {renderButton("7", () => onDigitPress("7"))}
        {renderButton("8", () => onDigitPress("8"))}
        {renderButton("9", () => onDigitPress("9"))}
      </View>

      {/* Row 4 */}
      <View style={styles.row}>
        <Pressable
          onPress={onDecimalPress}
          style={({ pressed }) =>
            [styles.button, pressed && styles.pressed] as any
          }
        >
          <Text style={styles.buttonText}>.</Text>
        </Pressable>
        {renderButton("0", () => onDigitPress("0"))}
        <Pressable
          onPress={onBackspacePress}
          style={({ pressed }) =>
            [
              styles.button,
              styles.backspaceButton,
              pressed && styles.pressed,
            ] as any
          }
        >
          <Ionicons
            name="backspace-outline"
            size={20}
            color={theme.colors.primary}
          />
        </Pressable>
      </View>
    </View>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    paddingHorizontal: theme.spacing[3],
    paddingVertical: theme.spacing[2],
    backgroundColor: theme.colors.background,
  } as ViewStyle,
  row: {
    flexDirection: "row",
    marginBottom: 4,
  } as ViewStyle,
  button: {
    flex: 1,
    marginHorizontal: 4,
    height: 44,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.card,
    alignItems: "center",
    justifyContent: "center",
    ...theme.shadows.xs,
  } as ViewStyle,
  backspaceButton: {
    backgroundColor: "#E8F5E9",
  } as ViewStyle,
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.96 }],
  } as ViewStyle,
  buttonText: {
    fontFamily: "July-Bold",
    fontSize: 20,
    color: theme.colors.textPrimary,
  } as TextStyle,
});

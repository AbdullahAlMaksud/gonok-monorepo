/**
 * Calculator Keypad Component
 * Full keypad layout - Bangla focused
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { toBanglaDigits } from "@/src/utils/banglaDate";
import { View, ViewStyle } from "react-native";
import { CalculatorButton } from "./CalculatorButton";

interface CalculatorKeypadProps {
  onNumberPress: (num: string) => void;
  onOperatorPress: (op: string) => void;
  onClear: () => void;
  onBackspace: () => void;
  onPercent: () => void;
  onEquals: () => void;
  onMenuPress?: () => void;
  useBangla?: boolean;
}

// Helper to get digit label
function getDigitLabel(digit: string, useBangla: boolean): string {
  if (useBangla && /^\d$/.test(digit)) {
    return toBanglaDigits(parseInt(digit));
  }
  return digit;
}

export function CalculatorKeypad({
  onNumberPress,
  onOperatorPress,
  onClear,
  onBackspace,
  onPercent,
  onEquals,
  onMenuPress,
  useBangla = false,
}: CalculatorKeypadProps) {
  const { styles } = useStyles(stylesheet);

  return (
    <View style={styles.container}>
      {/* Row 1: AC, Backspace, %, Menu */}
      <View style={styles.row}>
        <CalculatorButton label="AC" variant="action" onPress={onClear} />
        <CalculatorButton
          icon="backspace-outline"
          variant="function"
          onPress={onBackspace}
        />
        <CalculatorButton label="%" variant="function" onPress={onPercent} />
        <CalculatorButton
          icon="menu"
          variant="operator"
          onPress={onMenuPress || (() => {})}
        />
      </View>

      {/* Row 2: 7, 8, 9, × */}
      <View style={styles.row}>
        <CalculatorButton
          label={getDigitLabel("7", useBangla)}
          onPress={() => onNumberPress("7")}
        />
        <CalculatorButton
          label={getDigitLabel("8", useBangla)}
          onPress={() => onNumberPress("8")}
        />
        <CalculatorButton
          label={getDigitLabel("9", useBangla)}
          onPress={() => onNumberPress("9")}
        />
        <CalculatorButton
          label="×"
          variant="operator"
          onPress={() => onOperatorPress("*")}
        />
      </View>

      {/* Row 3: 4, 5, 6, - */}
      <View style={styles.row}>
        <CalculatorButton
          label={getDigitLabel("4", useBangla)}
          onPress={() => onNumberPress("4")}
        />
        <CalculatorButton
          label={getDigitLabel("5", useBangla)}
          onPress={() => onNumberPress("5")}
        />
        <CalculatorButton
          label={getDigitLabel("6", useBangla)}
          onPress={() => onNumberPress("6")}
        />
        <CalculatorButton
          label="−"
          variant="operator"
          onPress={() => onOperatorPress("-")}
        />
      </View>

      {/* Row 4: 1, 2, 3, + */}
      <View style={styles.row}>
        <CalculatorButton
          label={getDigitLabel("1", useBangla)}
          onPress={() => onNumberPress("1")}
        />
        <CalculatorButton
          label={getDigitLabel("2", useBangla)}
          onPress={() => onNumberPress("2")}
        />
        <CalculatorButton
          label={getDigitLabel("3", useBangla)}
          onPress={() => onNumberPress("3")}
        />
        <CalculatorButton
          label="+"
          variant="operator"
          onPress={() => onOperatorPress("+")}
        />
      </View>

      {/* Row 5: ., 0, = (wide) */}
      <View style={styles.row}>
        <CalculatorButton label="." onPress={() => onNumberPress(".")} />
        <CalculatorButton
          label={getDigitLabel("0", useBangla)}
          onPress={() => onNumberPress("0")}
        />
        <CalculatorButton
          icon="reorder-two"
          variant="equals"
          wide
          onPress={onEquals}
        />
      </View>
    </View>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: theme.radius.xl,
    borderTopRightRadius: theme.radius.xl,
    paddingHorizontal: theme.spacing[2],
    paddingTop: theme.spacing[2],
    paddingBottom: theme.spacing[2],
  } as ViewStyle,
  row: {
    flexDirection: "row",
  } as ViewStyle,
});

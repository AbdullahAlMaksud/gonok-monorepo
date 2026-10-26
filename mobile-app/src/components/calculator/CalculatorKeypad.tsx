/**
 * Calculator Keypad Component
 * Full keypad layout - Bangla focused
 */
import { toBanglaDigits } from "@/src/utils/banglaDate";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import { CalculatorButton } from "./CalculatorButton";

interface CalculatorKeypadProps {
  onNumberPress: (num: string) => void;
  onOperatorPress: (op: string) => void;
  onClear: () => void;
  onBackspace: () => void;
  onPercent: () => void;
  onEquals: () => void;
  onMenuPress?: () => void;
  onToggleLanguage?: () => void;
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
  onMenuPress, // Unused
  onToggleLanguage,
  useBangla = false,
}: CalculatorKeypadProps) {
  return (
    <View style={styles.container}>
      {/* Row 1: AC, (, ), Backspace */}
      <View style={styles.row}>
        <CalculatorButton label="AC" variant="action" onPress={onClear} />
        <CalculatorButton
          label="("
          variant="function"
          onPress={() => onOperatorPress("(")}
        />
        <CalculatorButton
          label=")"
          variant="function"
          onPress={() => onOperatorPress(")")}
        />
        <CalculatorButton
          icon="backspace-outline"
          variant="action"
          onPress={onBackspace}
        />
      </View>

      {/* Row 2: Lang (Wide), %, ÷ */}
      <View style={styles.row}>
        <CalculatorButton
          label={useBangla ? "EN" : "BN"}
          variant="function"
          onPress={() => onToggleLanguage && onToggleLanguage()}
          wide
        />
        <CalculatorButton label="%" variant="function" onPress={onPercent} />
        <CalculatorButton
          label="÷"
          variant="operator"
          onPress={() => onOperatorPress("/")}
        />
      </View>

      {/* Row 3: 7, 8, 9, × */}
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

      {/* Row 4: 4, 5, 6, - */}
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

      {/* Row 5: 1, 2, 3, + */}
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

      {/* Row 6: 0, ., = (Wide) */}
      <View style={styles.row}>
        <CalculatorButton
          label={getDigitLabel("0", useBangla)}
          onPress={() => onNumberPress("0")}
        />
        <CalculatorButton
          label="."
          onPress={() => onNumberPress(".")}
        />
        <CalculatorButton
          label="="
          variant="equals"
          onPress={onEquals}
          wide
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1, // Fill remaining space
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: theme.radius.xl,
    borderTopRightRadius: theme.radius.xl,
    paddingHorizontal: theme.spacing[2],
    paddingTop: theme.spacing[2],
    paddingBottom: theme.spacing[2],
  },
  row: {
    flex: 1, // Rows expand vertically
    flexDirection: "row",
  },
}));

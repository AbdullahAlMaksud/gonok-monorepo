/**
 * Calculator Display Component
 * Shows result only (no expression line)
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { toBanglaDigits } from "@/src/utils/banglaDate";
import { TextStyle, View, ViewStyle } from "react-native";
import { ThemedText } from "../common/ThemedText";

interface CalculatorDisplayProps {
  result: string;
  useBangla?: boolean;
}

// Format number with commas (e.g., 2500 -> 2,500)
function formatWithCommas(value: string): string {
  if (!value || value === "Error" || value === "Infinity") return value;

  // Handle negative numbers
  const isNegative = value.startsWith("-");
  const absValue = isNegative ? value.slice(1) : value;

  // Split by decimal
  const [integer, decimal] = absValue.split(".");

  // Add commas to integer part
  const formatted = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  // Combine back
  let result = decimal ? `${formatted}.${decimal}` : formatted;
  if (isNegative) result = `-${result}`;

  return result;
}

function formatResult(result: string, useBangla: boolean): string {
  if (!result || result === "Error" || result === "Infinity")
    return result || "0";

  const formatted = formatWithCommas(result);

  if (useBangla) {
    return formatted.replace(/\d/g, (d) => toBanglaDigits(parseInt(d)));
  }

  return formatted;
}

export function CalculatorDisplay({
  result,
  useBangla = false,
}: CalculatorDisplayProps) {
  const { styles } = useStyles(stylesheet);

  const displayResult = formatResult(result, useBangla) || "0";

  return (
    <View style={styles.container}>
      <ThemedText weight="bold" style={styles.result}>
        {displayResult}
      </ThemedText>
    </View>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    paddingHorizontal: theme.spacing[6],
    paddingVertical: theme.spacing[4],
    alignItems: "flex-end",
    justifyContent: "center",
  } as ViewStyle,
  result: {
    color: theme.colors.textPrimary,
    fontSize: 48,
    lineHeight: 56,
  } as TextStyle,
});

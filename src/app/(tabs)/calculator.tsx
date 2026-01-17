/**
 * Calculator Screen
 * Full calculator with Bangla digit support
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { useRouter } from "expo-router";
import { useState } from "react";
import { View, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  CalculatorDisplay,
  CalculatorHeader,
  CalculatorKeypad,
} from "@/src/components/calculator";
import { useCalculatorStore } from "@/src/store/calculatorStore";

export default function CalculatorScreen() {
  const { styles } = useStyles(stylesheet);
  const router = useRouter();
  const [useBangla, setUseBangla] = useState(false);

  const { display, append, clear, backspace, calculate } = useCalculatorStore();

  // Handle percent calculation
  const handlePercent = () => {
    if (display) {
      const value = parseFloat(display);
      if (!isNaN(value)) {
        clear();
        append((value / 100).toString());
      }
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Header */}
      <CalculatorHeader
        useBangla={useBangla}
        onToggleLanguage={setUseBangla}
        onCalendarPress={() => router.push("/")}
      />

      {/* Display Area - Fixed height, not flexible */}
      <View style={styles.displayArea}>
        <CalculatorDisplay result={display || "0"} useBangla={useBangla} />
      </View>

      {/* Keypad */}
      <CalculatorKeypad
        onNumberPress={append}
        onOperatorPress={append}
        onClear={clear}
        onBackspace={backspace}
        onPercent={handlePercent}
        onEquals={calculate}
        useBangla={useBangla}
      />
    </SafeAreaView>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  } as ViewStyle,
  displayArea: {
    height: 120,
    justifyContent: "center",
  } as ViewStyle,
});

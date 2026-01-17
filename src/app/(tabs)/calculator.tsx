/**
 * Calculator Screen
 * Full calculator with Bangla digit support
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { useState } from "react";
import { Pressable, View, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  CalculatorDisplay,
  CalculatorKeypad,
} from "@/src/components/calculator";
import { Header } from "@/src/components/common/Header";
import { ThemedText } from "@/src/components/common/ThemedText";
import { useCalculatorStore } from "@/src/store/calculatorStore";

export default function CalculatorScreen() {
  const { styles, theme } = useStyles(stylesheet);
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
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={["left", "right", "bottom"]}
    >
      {/* Header */}
      <Header
        title="ক্যালকুলেটর"
        leftIcon={
          <Pressable
            onPress={() => setUseBangla(!useBangla)}
            style={{ padding: 8 }}
          >
            <ThemedText weight="bold" style={{ color: "#FFFFFF" }}>
              {useBangla ? "EN" : "BN"}
            </ThemedText>
          </Pressable>
        }
      />

      {/* Content */}
      <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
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
      </View>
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

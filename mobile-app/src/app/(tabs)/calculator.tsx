/**
 * Calculator Screen
 * Full calculator with Bangla digit support
 */
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  CalculatorDisplay,
  CalculatorKeypad,
} from "@/src/components/calculator";
import { Header } from "@/src/components/common/Header";
import { useCalculatorStore } from "@/src/store/calculatorStore";
import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";

export default function CalculatorScreen() {
  const theme = UnistylesRuntime.getTheme();
  const [useBangla, setUseBangla] = useState(true);

  const { display, lastExpression, append, clear, backspace, calculate } = useCalculatorStore();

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
      edges={["left", "right"]}
    >
      {/* Header */}
      <Header
        title="ক্যালকুলেটর"
        leftIcon={
          <Pressable
            onPress={clear}
            style={{ padding: 8 }}
          >
            <Ionicons name="calculator-outline" size={24} color="#FFFFFF" />
          </Pressable>
        }
      />

      {/* Content */}
      <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
        {/* Display Area - Fixed height, not flexible */}
        <View style={styles.displayArea}>
          <CalculatorDisplay
            result={display || "0"}
            lastExpression={lastExpression}
            useBangla={useBangla}
          />
        </View>

        {/* Keypad */}
        <CalculatorKeypad
          onNumberPress={append}
          onOperatorPress={append}
          onClear={clear}
          onBackspace={backspace}
          onPercent={handlePercent}
          onEquals={calculate}
          onToggleLanguage={() => setUseBangla((p) => !p)}
          useBangla={useBangla}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  displayArea: {
    height: 120,
    justifyContent: "center",
  },
}));

/**
 * Unit Converter Screen
 * Complete unit conversion - Bangla focused
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as React from "react";
import { Pressable, TextStyle, View, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/src/components/common/ThemedText";
import {
  NumericKeypad,
  SwapButton,
  UnitInputCard,
  UnitResultCard,
  UnitTabBar,
} from "@/src/components/unit-converter";
import {
  convertTemperature,
  convertUnit,
  temperatureCategory,
  TemperatureUnitConfig,
  unitCategories,
} from "@/src/config/units";

// All categories with Bangla names
const allCategories = [
  ...unitCategories.map((c) => ({
    id: c.id,
    name: c.name,
    nameBangla: c.nameBangla,
    icon: c.icon,
  })),
  {
    id: temperatureCategory.id,
    name: temperatureCategory.name,
    nameBangla: temperatureCategory.nameBangla,
    icon: temperatureCategory.icon,
  },
];

export default function UnitConverterScreen() {
  const { styles, theme } = useStyles(stylesheet);
  const router = useRouter();

  // State
  const [selectedCategory, setSelectedCategory] = React.useState("length");
  const [inputValue, setInputValue] = React.useState("0");
  const [fromUnitId, setFromUnitId] = React.useState("meter");
  const [toUnitId, setToUnitId] = React.useState("feet");

  // Get current category config
  const currentCategory = React.useMemo(() => {
    if (selectedCategory === "temperature") {
      return temperatureCategory;
    }
    return (
      unitCategories.find((c) => c.id === selectedCategory) || unitCategories[0]
    );
  }, [selectedCategory]);

  // Get units for current category
  const units = React.useMemo(() => {
    return currentCategory.units.map((u) => ({
      id: u.id,
      name: u.nameBangla,
      symbol: u.symbol,
    }));
  }, [currentCategory]);

  // Calculate result
  const result = React.useMemo(() => {
    const value = parseFloat(inputValue) || 0;

    if (selectedCategory === "temperature") {
      const fromUnit = temperatureCategory.units.find(
        (u) => u.id === fromUnitId,
      ) as TemperatureUnitConfig;
      const toUnit = temperatureCategory.units.find(
        (u) => u.id === toUnitId,
      ) as TemperatureUnitConfig;
      if (fromUnit && toUnit) {
        return convertTemperature(value, fromUnit, toUnit).toString();
      }
      return "0";
    }

    const category = unitCategories.find((c) => c.id === selectedCategory);
    if (!category) return "0";

    const fromUnit = category.units.find((u) => u.id === fromUnitId);
    const toUnit = category.units.find((u) => u.id === toUnitId);

    if (fromUnit && toUnit) {
      return convertUnit(value, fromUnit.toBase, toUnit.toBase).toString();
    }
    return "0";
  }, [inputValue, selectedCategory, fromUnitId, toUnitId]);

  // Conversion hint
  const conversionHint = React.useMemo(() => {
    const fromUnit = units.find((u) => u.id === fromUnitId);
    const toUnit = units.find((u) => u.id === toUnitId);

    if (!fromUnit || !toUnit) return "";

    let oneUnitResult = "1";
    if (selectedCategory === "temperature") {
      const from = temperatureCategory.units.find(
        (u) => u.id === fromUnitId,
      ) as TemperatureUnitConfig;
      const to = temperatureCategory.units.find(
        (u) => u.id === toUnitId,
      ) as TemperatureUnitConfig;
      if (from && to) {
        oneUnitResult = convertTemperature(1, from, to).toFixed(5);
      }
    } else {
      const category = unitCategories.find((c) => c.id === selectedCategory);
      if (category) {
        const from = category.units.find((u) => u.id === fromUnitId);
        const to = category.units.find((u) => u.id === toUnitId);
        if (from && to) {
          oneUnitResult = convertUnit(1, from.toBase, to.toBase).toFixed(5);
        }
      }
    }

    return `1 ${fromUnit.symbol} = ${oneUnitResult} ${toUnit.symbol}`;
  }, [selectedCategory, fromUnitId, toUnitId, units]);

  // Handle category change
  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setInputValue("0");

    if (categoryId === "temperature") {
      setFromUnitId("celsius");
      setToUnitId("fahrenheit");
    } else {
      const category = unitCategories.find((c) => c.id === categoryId);
      if (category && category.units.length >= 2) {
        setFromUnitId(category.units[0].id);
        setToUnitId(category.units[1].id);
      }
    }
  };

  // Handle swap
  const handleSwap = () => {
    const temp = fromUnitId;
    setFromUnitId(toUnitId);
    setToUnitId(temp);
  };

  // Keypad handlers
  const handleDigitPress = (digit: string) => {
    setInputValue((prev) => {
      if (prev === "0" && digit !== ".") return digit;
      if (prev.length >= 15) return prev;
      return prev + digit;
    });
  };

  const handleDecimalPress = () => {
    setInputValue((prev) => {
      if (prev.includes(".")) return prev;
      return prev + ".";
    });
  };

  const handleBackspacePress = () => {
    setInputValue((prev) => {
      if (prev.length <= 1) return "0";
      return prev.slice(0, -1);
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.push("/")} style={styles.headerButton}>
          <Ionicons
            name="chevron-back"
            size={24}
            color={theme.colors.textPrimary}
          />
        </Pressable>

        <ThemedText weight="bold" size="lg" style={styles.headerTitle}>
          ইউনিট রূপান্তরকারী
        </ThemedText>

        <Pressable style={styles.headerButton}>
          <Ionicons
            name="time-outline"
            size={24}
            color={theme.colors.textSecondary}
          />
        </Pressable>
      </View>

      {/* Category Tabs */}
      <UnitTabBar
        categories={allCategories}
        selectedId={selectedCategory}
        onSelect={handleCategoryChange}
      />

      {/* Converter Body */}
      <View style={styles.body}>
        {/* Input Card */}
        <UnitInputCard
          label="ইনপুট মান"
          value={inputValue}
          units={units}
          selectedUnitId={fromUnitId}
          onUnitChange={setFromUnitId}
        />

        {/* Swap Button */}
        <SwapButton onPress={handleSwap} />

        {/* Result Card */}
        <UnitResultCard
          value={result}
          units={units}
          selectedUnitId={toUnitId}
          onUnitChange={setToUnitId}
          conversionHint={conversionHint}
        />
      </View>

      {/* Numeric Keypad */}
      <NumericKeypad
        onDigitPress={handleDigitPress}
        onDecimalPress={handleDecimalPress}
        onBackspacePress={handleBackspacePress}
        useBangla={true}
      />
    </SafeAreaView>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  } as ViewStyle,
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing[2],
    paddingVertical: theme.spacing[2],
  } as ViewStyle,
  headerButton: {
    padding: theme.spacing[2],
  } as ViewStyle,
  headerTitle: {
    color: theme.colors.textPrimary,
  } as TextStyle,
  body: {
    flex: 1,
    paddingHorizontal: theme.spacing[4],
    justifyContent: "center",
    gap: theme.spacing[2],
  } as ViewStyle,
});

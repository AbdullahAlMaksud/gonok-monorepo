/**
 * Date Tool Screen
 * তারিখের ব্যবধান - Date Difference & Add/Subtract Calculator
 */
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Switch, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Header } from "@/src/components/common/Header";
import { ThemedText } from "@/src/components/common/ThemedText";
import {
  AddSubtractResultCard,
  DateInput,
  DurationInput,
  ResultCard,
  SegmentControl,
} from "@/src/components/date-tool";
import {
  addSubtractFromDate,
  calculateDateDifference,
  DateAddSubtractResult,
  DateDifferenceResult,
} from "@/src/utils/dateCalculations";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";

export default function DateToolScreen() {
  const theme = UnistylesRuntime.getTheme();
  const router = useRouter();

  // Tab state
  const [selectedTab, setSelectedTab] = useState(0);

  // ===== Difference Calculator State =====
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(() => {
    const date = new Date();
    date.setMonth(date.getMonth() + 2);
    date.setDate(date.getDate() + 16);
    return date;
  });
  const [includeEndDay, setIncludeEndDay] = useState(true);
  const [showDiffResult, setShowDiffResult] = useState(false);
  const [diffResult, setDiffResult] = useState<DateDifferenceResult | null>(
    null,
  );

  // ===== Add/Subtract Calculator State =====
  const [baseDate, setBaseDate] = useState(new Date());
  const [durationYears, setDurationYears] = useState("");
  const [durationMonths, setDurationMonths] = useState("");
  const [durationDays, setDurationDays] = useState("");
  const [isSubtract, setIsSubtract] = useState(false);
  const [showAddSubResult, setShowAddSubResult] = useState(false);
  const [addSubResult, setAddSubResult] =
    useState<DateAddSubtractResult | null>(null);

  // Animation State
  const translationX = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translationX.value }],
    };
  });

  const handleShake = () => {
    translationX.value = withSequence(
      withTiming(-10, { duration: 50 }),
      withRepeat(withTiming(10, { duration: 100 }), 3, true),
      withTiming(0, { duration: 50 }),
    );
  };

  // Date picker state
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [activeDateField, setActiveDateField] = useState<
    "start" | "end" | "base"
  >("start");

  // Calculate difference
  const handleCalculateDifference = () => {
    const result = calculateDateDifference(startDate, endDate, includeEndDay);
    setDiffResult(result);
    setShowDiffResult(true);
  };

  // Calculate add/subtract
  const handleCalculateAddSubtract = () => {
    const years = parseInt(durationYears) || 0;
    const months = parseInt(durationMonths) || 0;
    const days = parseInt(durationDays) || 0;

    const result = addSubtractFromDate(
      baseDate,
      years,
      months,
      days,
      isSubtract,
    );
    setAddSubResult(result);
    setShowAddSubResult(true);
  };

  // Handle date picker
  const openDatePicker = (field: "start" | "end" | "base") => {
    setActiveDateField(field);
    setShowDatePicker(true);
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      if (activeDateField === "start") {
        setStartDate(selectedDate);
        setShowDiffResult(false);
      } else if (activeDateField === "end") {
        setEndDate(selectedDate);
        setShowDiffResult(false);
      } else {
        setBaseDate(selectedDate);
        setShowAddSubResult(false);
      }
    }
  };

  const getActiveDateValue = () => {
    switch (activeDateField) {
      case "start":
        return startDate;
      case "end":
        return endDate;
      case "base":
        return baseDate;
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={["left", "right"]}
    >
      {/* Header */}
      <Header
        title="তারিখের ব্যবধান"
        leftIcon={
          <Pressable style={styles.headerButton}>
            <Ionicons name="calendar" size={24} color="#FFFFFF" />
          </Pressable>
        }
      />

      <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Segment Control */}
          <SegmentControl
            options={["ব্যবধান বের করুন", "যোগ/বিয়োগ করুন"]}
            selectedIndex={selectedTab}
            onSelect={(index) => {
              setSelectedTab(index);
              setShowDiffResult(false);
              setShowAddSubResult(false);
            }}
          />

          {/* Tab 0: Difference Calculator */}
          {selectedTab === 0 && (
            <>
              <DateInput
                label="শুরু করার তারিখ"
                value={startDate}
                onPress={() => openDatePicker("start")}
                icon="calendar-outline"
              />

              <DateInput
                label="শেষ করার তারিখ"
                value={endDate}
                onPress={() => openDatePicker("end")}
                icon="checkbox-outline"
              />

              <View style={styles.toggleRow}>
                <ThemedText size="md" style={styles.toggleLabel}>
                  শেষ দিন অন্তর্ভুক্ত করুন
                </ThemedText>
                <Switch
                  value={includeEndDay}
                  onValueChange={setIncludeEndDay}
                  trackColor={{
                    false: theme.colors.border,
                    true: theme.colors.primary,
                  }}
                  thumbColor="#FFFFFF"
                />
              </View>

              <Animated.View style={animatedStyle}>
                <Pressable
                  onPress={() => {
                    handleShake();
                    handleCalculateDifference();
                  }}
                  style={({ pressed }) =>
                    [
                      styles.calculateButton,
                      pressed && styles.buttonPressed,
                    ] as any
                  }
                >
                  <ThemedText
                    weight="bold"
                    size="md"
                    style={styles.calculateButtonText}
                  >
                    ব্যবধান হিসাব করুন
                  </ThemedText>
                </Pressable>
              </Animated.View>

              {showDiffResult && diffResult && (
                <ResultCard result={diffResult} />
              )}
            </>
          )}

          {/* Tab 1: Add/Subtract Calculator */}
          {selectedTab === 1 && (
            <>
              <DateInput
                label="তারিখ নির্বাচন করুন"
                value={baseDate}
                onPress={() => openDatePicker("base")}
                icon="calendar-outline"
              />

              <DurationInput
                years={durationYears}
                months={durationMonths}
                days={durationDays}
                onYearsChange={setDurationYears}
                onMonthsChange={setDurationMonths}
                onDaysChange={setDurationDays}
              />

              <View style={styles.toggleRow}>
                <ThemedText size="md" style={styles.toggleLabel}>
                  বিয়োগ করুন
                </ThemedText>
                <Switch
                  value={isSubtract}
                  onValueChange={setIsSubtract}
                  trackColor={{
                    false: theme.colors.border,
                    true: theme.colors.primary,
                  }}
                  thumbColor="#FFFFFF"
                />
              </View>

              <Animated.View style={animatedStyle}>
                <Pressable
                  onPress={() => {
                    handleShake();
                    handleCalculateAddSubtract();
                  }}
                  style={({ pressed }) =>
                    [
                      styles.calculateButton,
                      pressed && styles.buttonPressed,
                    ] as any
                  }
                >
                  <ThemedText
                    weight="bold"
                    size="md"
                    style={styles.calculateButtonText}
                  >
                    {isSubtract ? "বিয়োগ করুন" : "যোগ করুন"}
                  </ThemedText>
                </Pressable>
              </Animated.View>

              {showAddSubResult && addSubResult && (
                <AddSubtractResultCard
                  result={addSubResult}
                  operation={isSubtract ? "subtract" : "add"}
                />
              )}
            </>
          )}
        </ScrollView>
      </View>

      {/* Date Picker Modal */}
      {showDatePicker && (
        <DateTimePicker
          value={getActiveDateValue()}
          mode="date"
          display="default"
          onChange={handleDateChange}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing[2],
    paddingVertical: theme.spacing[3],
  },
  headerButton: {
    padding: theme.spacing[2],
  },
  headerTitle: {
    color: theme.colors.textPrimary,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing[4],
    paddingBottom: theme.spacing[20],
  },
  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: theme.spacing[5],
  },
  toggleLabel: {
    color: theme.colors.textPrimary,
  },
  calculateButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.lg,
    paddingVertical: theme.spacing[4],
    alignItems: "center",
  },
  buttonPressed: {
    opacity: 0.8,
  },
  calculateButtonText: {
    color: "#FFFFFF",
  },
}));

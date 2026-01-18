/**
 * Calendar Header
 * Shows selected day + month + year with navigation arrows, and English date below
 */
import { toBanglaDigits } from "@/src/utils/banglaDate";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, View } from "react-native";
import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";
import { ThemedText } from "../common/ThemedText";

interface CalendarHeaderProps {
  banglaMonth: string;
  banglaYear: number;
  banglaDay?: number;
  englishDate?: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onMonthYearPress?: () => void;
}

export function CalendarHeader({
  banglaMonth,
  banglaYear,
  banglaDay,
  englishDate,
  onPrevMonth,
  onNextMonth,
  onMonthYearPress,
}: CalendarHeaderProps) {
  const theme = UnistylesRuntime.getTheme();

  // Format English date
  const englishDateStr = englishDate
    ? englishDate.toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <View style={styles.container}>
      <Pressable onPress={onPrevMonth} style={styles.navButton}>
        <Ionicons
          name="chevron-back"
          size={20}
          color={theme.colors.textSecondary}
        />
      </Pressable>

      <Pressable onPress={onMonthYearPress} style={styles.centerContent}>
        <ThemedText weight="medium" size="lg" style={styles.monthText}>
          {banglaDay ? `${toBanglaDigits(banglaDay)} ` : ""}
          {banglaMonth} {toBanglaDigits(banglaYear)}
        </ThemedText>
        {englishDateStr && (
          <ThemedText size="xs" style={styles.englishDate}>
            {englishDateStr}
          </ThemedText>
        )}
      </Pressable>

      <Pressable onPress={onNextMonth} style={styles.navButton}>
        <Ionicons
          name="chevron-forward"
          size={20}
          color={theme.colors.textSecondary}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: theme.spacing[2],
    paddingHorizontal: theme.spacing[2],
  },
  navButton: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.radius.full,
  },
  centerContent: {
    flex: 1,
    alignItems: "center",
  },
  monthText: {
    color: theme.colors.textPrimary,
  },
  englishDate: {
    color: theme.colors.textMuted,
    marginTop: 2,
  },
}));

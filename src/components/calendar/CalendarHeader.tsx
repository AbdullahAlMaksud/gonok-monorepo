/**
 * Calendar Header
 * Shows selected day + month + year with navigation arrows, and English date below
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { toBanglaDigits } from "@/src/utils/banglaDate";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, TextStyle, View, ViewStyle } from "react-native";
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
  const { styles, theme } = useStyles(stylesheet);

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

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: theme.spacing[2],
    paddingHorizontal: theme.spacing[2],
  } as ViewStyle,
  navButton: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.radius.full,
  } as ViewStyle,
  centerContent: {
    flex: 1,
    alignItems: "center",
  } as ViewStyle,
  monthText: {
    color: theme.colors.textPrimary,
  } as TextStyle,
  englishDate: {
    color: theme.colors.textMuted,
    marginTop: 2,
  } as TextStyle,
});

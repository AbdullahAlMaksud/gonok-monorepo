/**
 * Day Cell Component
 * Individual calendar day with Bangla number on top, English below
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { toBanglaDigits } from "@/src/utils/banglaDate";
import { Pressable, TextStyle, View, ViewStyle } from "react-native";
import { ThemedText } from "../common/ThemedText";

interface DayCellProps {
  day: number;
  englishDay: number;
  isToday?: boolean;
  isSelected?: boolean;
  isWeekend?: boolean;
  isHoliday?: boolean;
  onPress: () => void;
}

export function DayCell({
  day,
  englishDay,
  isToday,
  isSelected,
  isWeekend,
  isHoliday,
  onPress,
}: DayCellProps) {
  const { styles, theme } = useStyles(stylesheet);

  const isHighlighted = isToday || isSelected;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) =>
        [styles.container, pressed && styles.pressed] as any
      }
    >
      {/* Bangla Day - with circular background if today/selected */}
      <View
        style={
          [
            styles.banglaContainer,
            isHighlighted && styles.highlightedCircle,
          ] as any
        }
      >
        <ThemedText
          weight={isHighlighted ? "bold" : "medium"}
          size="lg"
          style={
            [
              styles.banglaText,
              isWeekend && !isHighlighted && styles.weekendText,
              isHighlighted && styles.highlightedText,
            ] as any
          }
        >
          {toBanglaDigits(day)}
        </ThemedText>
      </View>

      {/* English Day - below */}
      <ThemedText
        size="xs"
        style={
          [
            styles.englishText,
            isHighlighted && styles.highlightedSubText,
          ] as any
        }
      >
        {englishDay}
      </ThemedText>

      {/* Holiday indicator */}
      {isHoliday && !isHighlighted && <View style={styles.holidayDot as any} />}
    </Pressable>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: theme.spacing[2],
    minHeight: 56,
  } as ViewStyle,
  pressed: {
    opacity: 0.7,
  } as ViewStyle,
  banglaContainer: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 18,
  } as ViewStyle,
  highlightedCircle: {
    backgroundColor: theme.colors.primary,
  } as ViewStyle,
  banglaText: {
    color: theme.colors.textPrimary,
  } as TextStyle,
  weekendText: {
    color: theme.colors.weekendText,
  } as TextStyle,
  highlightedText: {
    color: "#FFFFFF",
  } as TextStyle,
  englishText: {
    color: theme.colors.textMuted,
    marginTop: 2,
    fontSize: 11,
  } as TextStyle,
  highlightedSubText: {
    color: theme.colors.primary,
  } as TextStyle,
  holidayDot: {
    position: "absolute",
    top: 4,
    right: 4,
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: theme.colors.holiday,
  } as ViewStyle,
});

/**
 * Day Cell Component
 * Individual calendar day with Bangla number on top, English below
 */
import { toBanglaDigits } from "@/src/utils/banglaDate";
import { Pressable, View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import { ThemedText } from "../common/ThemedText";

interface DayCellProps {
  day: number;
  englishDay: number;
  hijriDay?: string; // New prop
  isToday?: boolean;
  isSelected?: boolean;
  isWeekend?: boolean;
  isHoliday?: boolean;
  onPress: () => void;
}

export function DayCell({
  day,
  englishDay,
  hijriDay,
  isToday,
  isSelected,
  isWeekend,
  isHoliday,
  onPress,
}: DayCellProps) {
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

      {/* English & Hijri Row */}
      <View style={styles.bottomRow}>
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
        {hijriDay && (
          <ThemedText
            size="xs"
            style={
              [
                styles.hijriText,
                isHighlighted && styles.highlightedSubText,
              ] as any
            }
          >
            {hijriDay}
          </ThemedText>
        )}
      </View>

      {/* Holiday indicator */}
      {isHoliday && !isHighlighted && <View style={styles.holidayDot as any} />}
    </Pressable>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: theme.spacing[1],
    minHeight: 44,
  },
  pressed: {
    opacity: 0.7,
  },
  banglaContainer: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
  },
  highlightedCircle: {
    backgroundColor: theme.colors.primary,
  },
  banglaText: {
    color: theme.colors.textPrimary,
  },
  weekendText: {
    color: theme.colors.weekendText,
  },
  highlightedText: {
    color: "#FFFFFF",
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  englishText: {
    color: theme.colors.textMuted,
    fontSize: 11,
  },
  hijriText: {
    color: theme.colors.primary,
    fontSize: 10, // Slightly smaller
  },
  highlightedSubText: {
    color: theme.colors.primary,
  },
  holidayDot: {
    position: "absolute",
    top: 4,
    right: 4,
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: theme.colors.holiday,
  },
}));

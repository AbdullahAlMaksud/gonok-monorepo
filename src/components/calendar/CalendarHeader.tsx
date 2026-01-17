/**
 * Calendar Header (Simplified)
 * Just shows month name with navigation arrows inside card
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, TextStyle, View, ViewStyle } from "react-native";
import { ThemedText } from "../common/ThemedText";

interface CalendarHeaderProps {
  banglaMonth: string;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

export function CalendarHeader({
  banglaMonth,
  onPrevMonth,
  onNextMonth,
}: CalendarHeaderProps) {
  const { styles, theme } = useStyles(stylesheet);

  return (
    <View style={styles.container}>
      <Pressable onPress={onPrevMonth} style={styles.navButton}>
        <Ionicons
          name="chevron-back"
          size={20}
          color={theme.colors.textSecondary}
        />
      </Pressable>

      <ThemedText weight="medium" size="lg" style={styles.monthText}>
        {banglaMonth}
      </ThemedText>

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
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[2],
  } as ViewStyle,
  navButton: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.radius.full,
  } as ViewStyle,
  monthText: {
    color: theme.colors.textPrimary,
  } as TextStyle,
});

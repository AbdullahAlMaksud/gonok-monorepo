/**
 * Top Header Component
 * Shows calendar icon, Bangla month/year, English date, search and Today button
 */
import { toBanglaDigits } from "@/src/utils/banglaDate";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, View } from "react-native";
import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";
import { ThemedText } from "../common/ThemedText";

interface TopHeaderProps {
  banglaMonth: string;
  banglaYear: number;
  englishMonth: string;
  englishYear: number;
  onTodayPress: () => void;
  onSearchPress?: () => void;
}

export function TopHeader({
  banglaMonth,
  banglaYear,
  englishMonth,
  englishYear,
  onTodayPress,
  onSearchPress,
}: TopHeaderProps) {
  const theme = UnistylesRuntime.getTheme();

  return (
    <View style={styles.container}>
      {/* Left: Calendar Icon + Date Info */}
      <View style={styles.leftSection}>
        <View style={styles.iconContainer}>
          <Ionicons name="calendar" size={24} color="#FFFFFF" />
        </View>
        <View style={styles.dateInfo}>
          <ThemedText weight="bold" size="xl" style={styles.banglaDate}>
            {banglaMonth} {toBanglaDigits(banglaYear)}
          </ThemedText>
          <ThemedText size="sm" style={styles.englishDate}>
            {englishMonth.toUpperCase()} {englishYear}
          </ThemedText>
        </View>
      </View>

      {/* Right: Search + Today Button */}
      <View style={styles.rightSection}>
        {onSearchPress && (
          <Pressable onPress={onSearchPress} style={styles.searchButton}>
            <Ionicons
              name="search"
              size={22}
              color={theme.colors.textSecondary}
            />
          </Pressable>
        )}
        <Pressable onPress={onTodayPress} style={styles.todayButton}>
          <ThemedText weight="bold" size="sm" style={styles.todayText}>
            Today
          </ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    backgroundColor: theme.colors.background,
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing[3],
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  dateInfo: {
    gap: 2,
  },
  banglaDate: {
    color: theme.colors.textPrimary,
  },
  englishDate: {
    color: theme.colors.textSecondary,
  },
  rightSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing[3],
  },
  searchButton: {
    padding: theme.spacing[2],
  },
  todayButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[2],
    borderRadius: theme.radius.full,
  },
  todayText: {
    color: "#FFFFFF",
  },
}));

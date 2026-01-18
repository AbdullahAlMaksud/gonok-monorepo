/**
 * Calculator Header Component
 * Shows calendar icon, title, language toggle, and settings
 */
import { Ionicons } from "@expo/vector-icons";
import { Pressable, View } from "react-native";
import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";
import { ThemedText } from "../common/ThemedText";

interface CalculatorHeaderProps {
  useBangla: boolean;
  onToggleLanguage: (useBangla: boolean) => void;
  onSettingsPress?: () => void;
  onCalendarPress?: () => void;
}

export function CalculatorHeader({
  useBangla,
  onToggleLanguage,
  onSettingsPress,
  onCalendarPress,
}: CalculatorHeaderProps) {
  const theme = UnistylesRuntime.getTheme();

  return (
    <View style={styles.container}>
      {/* Top Row */}
      <View style={styles.topRow}>
        <Pressable onPress={onCalendarPress} style={styles.iconButton}>
          <View style={styles.calendarIcon}>
            <Ionicons
              name="calendar-outline"
              size={20}
              color={theme.colors.primary}
            />
          </View>
        </Pressable>

        <ThemedText weight="bold" size="md" style={styles.title}>
          CALCULATOR
        </ThemedText>

        <Pressable onPress={onSettingsPress} style={styles.iconButton}>
          <Ionicons
            name="settings-outline"
            size={22}
            color={theme.colors.textMuted}
          />
        </Pressable>
      </View>

      {/* Language Toggle */}
      <View style={styles.toggleContainer}>
        <Pressable
          onPress={() => onToggleLanguage(false)}
          style={
            [styles.toggleButton, !useBangla && styles.toggleActive] as any
          }
        >
          <ThemedText
            weight="medium"
            size="sm"
            style={
              !useBangla ? styles.toggleTextActive : styles.toggleTextInactive
            }
          >
            ENGLISH
          </ThemedText>
        </Pressable>

        <Pressable
          onPress={() => onToggleLanguage(true)}
          style={[styles.toggleButton, useBangla && styles.toggleActive] as any}
        >
          <ThemedText
            weight="medium"
            size="sm"
            style={
              useBangla ? styles.toggleTextActive : styles.toggleTextInactive
            }
          >
            BANGLA
          </ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    paddingHorizontal: theme.spacing[4],
    paddingTop: theme.spacing[2],
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: theme.spacing[3],
  },
  iconButton: {
    padding: theme.spacing[2],
  },
  calendarIcon: {
    width: 40,
    height: 40,
    borderRadius: theme.radius.md,
    backgroundColor: "#E8F5E9",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    color: theme.colors.textPrimary,
    letterSpacing: 1,
  },
  toggleContainer: {
    flexDirection: "row",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.full,
    padding: 4,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: theme.spacing[2],
    alignItems: "center",
    borderRadius: theme.radius.full,
  },
  toggleActive: {
    backgroundColor: theme.colors.card,
    ...theme.shadows.xs,
  },
  toggleTextActive: {
    color: theme.colors.primary,
  },
  toggleTextInactive: {
    color: theme.colors.textMuted,
  },
}));

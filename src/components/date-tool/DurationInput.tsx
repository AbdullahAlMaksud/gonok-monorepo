/**
 * Duration Input Component
 * Input fields for years, months, days
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { TextInput, TextStyle, View, ViewStyle } from "react-native";
import { ThemedText } from "../common/ThemedText";

interface DurationInputProps {
  years: string;
  months: string;
  days: string;
  onYearsChange: (value: string) => void;
  onMonthsChange: (value: string) => void;
  onDaysChange: (value: string) => void;
}

export function DurationInput({
  years,
  months,
  days,
  onYearsChange,
  onMonthsChange,
  onDaysChange,
}: DurationInputProps) {
  const { styles, theme } = useStyles(stylesheet);

  return (
    <View style={styles.container}>
      <ThemedText size="sm" style={styles.label}>
        সময়কাল
      </ThemedText>

      <View style={styles.inputRow}>
        {/* Years */}
        <View style={styles.inputGroup}>
          <TextInput
            style={styles.input}
            value={years}
            onChangeText={onYearsChange}
            keyboardType="number-pad"
            placeholder="০"
            placeholderTextColor={theme.colors.textMuted}
          />
          <ThemedText size="sm" style={styles.inputLabel}>
            বছর
          </ThemedText>
        </View>

        {/* Months */}
        <View style={styles.inputGroup}>
          <TextInput
            style={styles.input}
            value={months}
            onChangeText={onMonthsChange}
            keyboardType="number-pad"
            placeholder="০"
            placeholderTextColor={theme.colors.textMuted}
          />
          <ThemedText size="sm" style={styles.inputLabel}>
            মাস
          </ThemedText>
        </View>

        {/* Days */}
        <View style={styles.inputGroup}>
          <TextInput
            style={styles.input}
            value={days}
            onChangeText={onDaysChange}
            keyboardType="number-pad"
            placeholder="০"
            placeholderTextColor={theme.colors.textMuted}
          />
          <ThemedText size="sm" style={styles.inputLabel}>
            দিন
          </ThemedText>
        </View>
      </View>
    </View>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    marginBottom: theme.spacing[4],
  } as ViewStyle,
  label: {
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing[2],
  } as TextStyle,
  inputRow: {
    flexDirection: "row",
    gap: theme.spacing[3],
  } as ViewStyle,
  inputGroup: {
    flex: 1,
    alignItems: "center",
  } as ViewStyle,
  input: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
    textAlign: "center",
    fontSize: 20,
    fontFamily: "July-Bold",
    color: theme.colors.textPrimary,
    width: "100%",
    ...theme.shadows.xs,
  } as TextStyle,
  inputLabel: {
    color: theme.colors.textSecondary,
    marginTop: theme.spacing[2],
  } as TextStyle,
});

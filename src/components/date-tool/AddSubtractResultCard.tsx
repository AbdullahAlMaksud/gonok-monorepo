/**
 * Add/Subtract Result Card Component
 * Shows result of date add/subtract calculation
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { DateAddSubtractResult } from "@/src/utils/dateCalculations";
import { TextStyle, View, ViewStyle } from "react-native";
import { ThemedText } from "../common/ThemedText";

interface AddSubtractResultCardProps {
  result: DateAddSubtractResult;
  operation: "add" | "subtract";
}

export function AddSubtractResultCard({
  result,
  operation,
}: AddSubtractResultCardProps) {
  const { styles } = useStyles(stylesheet);

  return (
    <View style={styles.container}>
      {/* Section Title */}
      <ThemedText weight="bold" size="lg" style={styles.sectionTitle}>
        ফলাফল
      </ThemedText>

      {/* Main Result Card */}
      <View style={styles.mainCard}>
        <ThemedText size="md" style={styles.operationLabel}>
          {operation === "add" ? "যোগ করার পর তারিখ" : "বিয়োগ করার পর তারিখ"}
        </ThemedText>

        <ThemedText weight="bold" style={styles.resultDate}>
          {result.formattedDate}
        </ThemedText>

        <ThemedText size="md" style={styles.dayName}>
          {result.dayName}
        </ThemedText>
      </View>
    </View>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    marginTop: theme.spacing[4],
  } as ViewStyle,
  sectionTitle: {
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing[3],
  } as TextStyle,
  mainCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.xl,
    padding: theme.spacing[5],
    alignItems: "center",
    ...theme.shadows.sm,
  } as ViewStyle,
  operationLabel: {
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing[2],
  } as TextStyle,
  resultDate: {
    fontSize: 28,
    color: theme.colors.primary,
    marginBottom: theme.spacing[2],
  } as TextStyle,
  dayName: {
    color: theme.colors.textSecondary,
  } as TextStyle,
});

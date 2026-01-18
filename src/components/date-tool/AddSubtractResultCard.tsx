/**
 * Add/Subtract Result Card Component
 * Shows result of date add/subtract calculation
 */
import { DateAddSubtractResult } from "@/src/utils/dateCalculations";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import { ThemedText } from "../common/ThemedText";

interface AddSubtractResultCardProps {
  result: DateAddSubtractResult;
  operation: "add" | "subtract";
}

export function AddSubtractResultCard({
  result,
  operation,
}: AddSubtractResultCardProps) {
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

const styles = StyleSheet.create((theme) => ({
  container: {
    marginTop: theme.spacing[4],
  },
  sectionTitle: {
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing[3],
  },
  mainCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.xl,
    padding: theme.spacing[5],
    alignItems: "center",
    ...theme.shadows.sm,
  },
  operationLabel: {
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing[2],
  },
  resultDate: {
    fontSize: 28,
    color: theme.colors.primary,
    marginBottom: theme.spacing[2],
  },
  dayName: {
    color: theme.colors.textSecondary,
  },
}));

/**
 * Result Card Component
 * Shows date difference calculation results
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { toBanglaDigits } from "@/src/utils/banglaDate";
import {
  DateDifferenceResult,
  formatWeeksAndDays,
} from "@/src/utils/dateCalculations";
import { TextStyle, View, ViewStyle } from "react-native";
import { ThemedText } from "../common/ThemedText";

interface ResultCardProps {
  result: DateDifferenceResult;
}

export function ResultCard({ result }: ResultCardProps) {
  const { styles } = useStyles(stylesheet);

  return (
    <View style={styles.container}>
      {/* Section Title */}
      <ThemedText weight="bold" size="lg" style={styles.sectionTitle}>
        ফলাফল
      </ThemedText>

      {/* Main Result Card */}
      <View style={styles.mainCard}>
        {/* Years, Months, Days */}
        <View style={styles.primaryRow}>
          <View style={styles.valueBox}>
            <ThemedText weight="bold" style={styles.bigNumber}>
              {toBanglaDigits(result.years)}
            </ThemedText>
            <ThemedText size="sm" style={styles.valueLabel}>
              বছর
            </ThemedText>
          </View>

          <View style={styles.valueBox}>
            <ThemedText weight="bold" style={styles.bigNumber}>
              {toBanglaDigits(result.months)}
            </ThemedText>
            <ThemedText size="sm" style={styles.valueLabel}>
              মাস
            </ThemedText>
          </View>

          <View style={styles.valueBox}>
            <ThemedText weight="bold" style={styles.bigNumber}>
              {toBanglaDigits(result.days)}
            </ThemedText>
            <ThemedText size="sm" style={styles.valueLabel}>
              দিন
            </ThemedText>
          </View>
        </View>

        {/* Total Duration */}
        <View style={styles.durationRow}>
          <ThemedText size="md" style={styles.durationText}>
            মোট সময়কাল:{" "}
            <ThemedText weight="bold">{result.formattedDuration}</ThemedText>
          </ThemedText>
        </View>
      </View>

      {/* Details Card */}
      <View style={styles.detailsCard}>
        <View style={styles.detailRow}>
          <ThemedText size="md" style={styles.detailLabel}>
            মোট সপ্তাহ
          </ThemedText>
          <ThemedText weight="bold" size="md" style={styles.detailValue}>
            {formatWeeksAndDays(result.totalDays)}
          </ThemedText>
        </View>

        <View style={styles.detailRow}>
          <ThemedText size="md" style={styles.detailLabel}>
            মোট দিন সংখ্যা
          </ThemedText>
          <ThemedText weight="bold" size="md" style={styles.detailValue}>
            {toBanglaDigits(result.totalDays)} দিন
          </ThemedText>
        </View>

        <View style={[styles.detailRow, styles.lastRow] as any}>
          <ThemedText size="md" style={styles.detailLabel}>
            মোট কর্মদিবস
          </ThemedText>
          <ThemedText weight="bold" size="md" style={styles.detailValue}>
            {toBanglaDigits(result.totalWeekDays)} দিন
          </ThemedText>
        </View>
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
    marginBottom: theme.spacing[3],
    ...theme.shadows.sm,
  } as ViewStyle,
  primaryRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: theme.spacing[4],
  } as ViewStyle,
  valueBox: {
    alignItems: "center",
    flex: 1,
  } as ViewStyle,
  bigNumber: {
    fontSize: 36,
    color: theme.colors.primary,
    lineHeight: 44,
  } as TextStyle,
  valueLabel: {
    color: theme.colors.textSecondary,
    marginTop: theme.spacing[1],
  } as TextStyle,
  durationRow: {
    alignItems: "center",
    paddingTop: theme.spacing[3],
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  } as ViewStyle,
  durationText: {
    color: theme.colors.textPrimary,
  } as TextStyle,
  detailsCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.xl,
    padding: theme.spacing[4],
    ...theme.shadows.sm,
  } as ViewStyle,
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: theme.spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  } as ViewStyle,
  lastRow: {
    borderBottomWidth: 0,
  } as ViewStyle,
  detailLabel: {
    color: theme.colors.textSecondary,
  } as TextStyle,
  detailValue: {
    color: theme.colors.primary,
  } as TextStyle,
});

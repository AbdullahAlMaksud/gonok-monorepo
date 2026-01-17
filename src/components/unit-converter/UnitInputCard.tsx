/**
 * Unit Input Card Component
 * Compact input card with unit selector
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { toBanglaDigits } from "@/src/utils/banglaDate";
import { Ionicons } from "@expo/vector-icons";
import { TextStyle, View, ViewStyle } from "react-native";
import { ThemedText } from "../common/ThemedText";
import { UnitSelector } from "./UnitSelector";

interface UnitOption {
  id: string;
  name: string;
  nameBangla?: string;
  symbol: string;
}

interface UnitInputCardProps {
  label: string;
  value: string;
  units: UnitOption[];
  selectedUnitId: string;
  onUnitChange: (id: string) => void;
}

// Format number with thousand separators and Bangla digits
function formatNumber(value: string): string {
  if (!value || value === "0") return "০";

  const [integer, decimal] = value.split(".");
  const formatted = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const result = decimal !== undefined ? `${formatted}.${decimal}` : formatted;

  return result.replace(/\d/g, (d) => toBanglaDigits(parseInt(d)));
}

export function UnitInputCard({
  label,
  value,
  units,
  selectedUnitId,
  onUnitChange,
}: UnitInputCardProps) {
  const { styles, theme } = useStyles(stylesheet);

  const selectedUnit = units.find((u) => u.id === selectedUnitId);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ThemedText size="xs" style={styles.label}>
          {label}
        </ThemedText>
        <UnitSelector
          units={units}
          selectedId={selectedUnitId}
          onSelect={onUnitChange}
        />
      </View>

      <View style={styles.valueRow}>
        <ThemedText weight="bold" style={styles.value}>
          {formatNumber(value)}
        </ThemedText>
        <View style={styles.symbolContainer}>
          <Ionicons
            name="trending-up-outline"
            size={14}
            color={theme.colors.primary}
          />
          <ThemedText size="xs" weight="medium" style={styles.symbol}>
            {selectedUnit?.symbol}
          </ThemedText>
        </View>
      </View>
    </View>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    padding: theme.spacing[3],
    ...theme.shadows.sm,
  } as ViewStyle,
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing[1],
  } as ViewStyle,
  label: {
    color: theme.colors.textMuted,
    textTransform: "uppercase",
    letterSpacing: 1,
  } as TextStyle,
  valueRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  } as ViewStyle,
  value: {
    fontSize: 28,
    color: theme.colors.textPrimary,
    lineHeight: 34,
  } as TextStyle,
  symbolContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing[1],
  } as ViewStyle,
  symbol: {
    color: theme.colors.primary,
  } as TextStyle,
});

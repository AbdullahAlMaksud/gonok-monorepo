/**
 * Unit Result Card Component
 * Compact result card with copy button
 */
import { toBanglaDigits } from "@/src/utils/banglaDate";
import { Ionicons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import { Alert, Pressable, View } from "react-native";
import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";
import { ThemedText } from "../common/ThemedText";
import { UnitSelector } from "./UnitSelector";

interface UnitOption {
  id: string;
  name: string;
  symbol: string;
}

interface UnitResultCardProps {
  value: string;
  units: UnitOption[];
  selectedUnitId: string;
  onUnitChange: (id: string) => void;
  conversionHint: string;
}

// Format number with Bangla digits
function formatNumber(value: string): string {
  if (!value || value === "0" || value === "NaN") return "০";

  const num = parseFloat(value);
  if (isNaN(num)) return "০";

  const formatted = num.toLocaleString("en-US", {
    maximumFractionDigits: 5,
  });

  return formatted.replace(/\d/g, (d) => toBanglaDigits(parseInt(d)));
}

// Format hint with Bangla digits
function formatHint(hint: string): string {
  return hint.replace(/\d/g, (d) => toBanglaDigits(parseInt(d)));
}

export function UnitResultCard({
  value,
  units,
  selectedUnitId,
  onUnitChange,
  conversionHint,
}: UnitResultCardProps) {
  const theme = UnistylesRuntime.getTheme();

  const selectedUnit = units.find((u) => u.id === selectedUnitId);

  const handleCopy = async () => {
    await Clipboard.setStringAsync(value);
    Alert.alert("কপি হয়েছে", "ফলাফল কপি করা হয়েছে");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ThemedText size="xs" style={styles.label}>
          ফলাফল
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
            name="arrow-up-outline"
            size={14}
            color={theme.colors.primary}
          />
          <ThemedText size="xs" weight="medium" style={styles.symbol}>
            {selectedUnit?.symbol}
          </ThemedText>
        </View>
      </View>

      {/* Actions Row */}
      <View style={styles.actionsRow}>
        <Pressable onPress={handleCopy} style={styles.actionButton}>
          <Ionicons
            name="copy-outline"
            size={14}
            color={theme.colors.textSecondary}
          />
          <ThemedText size="xs" style={styles.actionText}>
            কপি
          </ThemedText>
        </Pressable>

        <ThemedText size="xs" style={styles.hint}>
          {formatHint(conversionHint)}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    padding: theme.spacing[3],
    ...theme.shadows.sm,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing[1],
  },
  label: {
    color: theme.colors.textMuted,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  valueRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: theme.spacing[2],
  },
  value: {
    fontSize: 26,
    color: theme.colors.primary,
    lineHeight: 32,
  },
  symbolContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing[1],
  },
  symbol: {
    color: theme.colors.primary,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: theme.spacing[2],
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing[1],
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing[2],
    paddingVertical: theme.spacing[1],
    borderRadius: theme.radius.full,
  },
  actionText: {
    color: theme.colors.textSecondary,
  },
  hint: {
    color: theme.colors.textMuted,
  },
}));

/**
 * Date Input Component
 * Tappable date field with icon
 */
import { formatDateBangla } from "@/src/utils/dateCalculations";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, View } from "react-native";
import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";
import { ThemedText } from "../common/ThemedText";

interface DateInputProps {
  label: string;
  value: Date;
  onPress: () => void;
  icon?: "calendar-outline" | "checkbox-outline";
}

export function DateInput({
  label,
  value,
  onPress,
  icon = "calendar-outline",
}: DateInputProps) {
  const theme = UnistylesRuntime.getTheme();

  return (
    <View style={styles.container}>
      <ThemedText size="sm" style={styles.label}>
        {label}
      </ThemedText>
      <Pressable
        onPress={onPress}
        style={({ pressed }) =>
          [styles.inputContainer, pressed && styles.pressed] as any
        }
      >
        <View style={styles.iconContainer}>
          <Ionicons name={icon} size={20} color={theme.colors.primary} />
        </View>
        <ThemedText weight="medium" size="md" style={styles.dateText}>
          {formatDateBangla(value)}
        </ThemedText>
        <Ionicons
          name="chevron-down"
          size={20}
          color={theme.colors.textMuted}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    marginBottom: theme.spacing[4],
  },
  label: {
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing[2],
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[4],
    ...theme.shadows.xs,
  },
  pressed: {
    opacity: 0.8,
  },
  iconContainer: {
    marginRight: theme.spacing[3],
  },
  dateText: {
    flex: 1,
    color: theme.colors.textPrimary,
  },
}));

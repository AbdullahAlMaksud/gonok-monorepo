/**
 * Date Input Component
 * Tappable date field with icon
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { formatDateBangla } from "@/src/utils/dateCalculations";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, TextStyle, View, ViewStyle } from "react-native";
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
  const { styles, theme } = useStyles(stylesheet);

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

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    marginBottom: theme.spacing[4],
  } as ViewStyle,
  label: {
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing[2],
  } as TextStyle,
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[4],
    ...theme.shadows.xs,
  } as ViewStyle,
  pressed: {
    opacity: 0.8,
  } as ViewStyle,
  iconContainer: {
    marginRight: theme.spacing[3],
  } as ViewStyle,
  dateText: {
    flex: 1,
    color: theme.colors.textPrimary,
  } as TextStyle,
});

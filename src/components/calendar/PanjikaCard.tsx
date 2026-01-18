/**
 * Panjika Card Component
 * Individual info card for tithi, sunrise, holidays etc.
 */
import { Ionicons } from "@expo/vector-icons";
import { Pressable, View } from "react-native";
import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";
import { ThemedText } from "../common/ThemedText";

interface PanjikaCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  iconBgColor?: string;
  title: string;
  subtitle: string;
  onPress?: () => void;
}

export function PanjikaCard({
  icon,
  iconBgColor = "#FFF3E0",
  title,
  subtitle,
  onPress,
}: PanjikaCardProps) {
  const theme = UnistylesRuntime.getTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) =>
        [styles.container, pressed && styles.pressed] as any
      }
    >
      <View
        style={[styles.iconContainer, { backgroundColor: iconBgColor }] as any}
      >
        <Ionicons name={icon} size={24} color="#FF9800" />
      </View>

      <View style={styles.content}>
        <ThemedText weight="bold" size="md" style={styles.title}>
          {title}
        </ThemedText>
        <ThemedText size="sm" style={styles.subtitle}>
          {subtitle}
        </ThemedText>
      </View>

      <Ionicons
        name="chevron-forward"
        size={20}
        color={theme.colors.textMuted}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    padding: theme.spacing[4],
    marginBottom: theme.spacing[3],
    ...theme.shadows.sm,
  },
  pressed: {
    opacity: 0.8,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
    marginRight: theme.spacing[3],
  },
  content: {
    flex: 1,
    gap: 2,
  },
  title: {
    color: theme.colors.textPrimary,
  },
  subtitle: {
    color: theme.colors.textSecondary,
  },
}));

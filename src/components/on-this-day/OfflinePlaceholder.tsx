/**
 * Offline Placeholder Component
 * Shows when internet is not available
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, TextStyle, View, ViewStyle } from "react-native";
import { ThemedText } from "../common/ThemedText";

interface OfflinePlaceholderProps {
  onRetry?: () => void;
}

export function OfflinePlaceholder({ onRetry }: OfflinePlaceholderProps) {
  const { styles, theme } = useStyles(stylesheet);

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons
          name="cloud-offline-outline"
          size={64}
          color={theme.colors.textMuted}
        />
      </View>

      <ThemedText weight="bold" size="lg" style={styles.title}>
        ইন্টারনেট সংযোগ নেই
      </ThemedText>

      <ThemedText size="sm" style={styles.description}>
        ইন্টারনেট অন করলে আজকের দিনের আরও স্মরণীয় ঘটনা দেখতে পারবেন
      </ThemedText>

      {onRetry && (
        <Pressable onPress={onRetry} style={styles.retryButton}>
          <Ionicons name="refresh-outline" size={18} color="#FFFFFF" />
          <ThemedText weight="medium" size="sm" style={styles.retryText}>
            আবার চেষ্টা করুন
          </ThemedText>
        </Pressable>
      )}
    </View>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: theme.spacing[6],
    paddingVertical: theme.spacing[8],
  } as ViewStyle,
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: theme.spacing[4],
  } as ViewStyle,
  title: {
    color: theme.colors.textPrimary,
    textAlign: "center",
    marginBottom: theme.spacing[2],
  } as TextStyle,
  description: {
    color: theme.colors.textSecondary,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: theme.spacing[4],
  } as TextStyle,
  retryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing[2],
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    borderRadius: theme.radius.full,
    ...theme.shadows.sm,
  } as ViewStyle,
  retryText: {
    color: "#FFFFFF",
  } as TextStyle,
});

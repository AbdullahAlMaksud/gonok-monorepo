/**
 * On This Day Section Component
 * Displays historical events section on home screen
 */
import { useOnThisDayEvents } from "@/src/hooks/useOnThisDayEvents";
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { toBanglaDigits } from "@/src/utils/banglaDate";
import { Ionicons } from "@expo/vector-icons";
import {
  ActivityIndicator,
  Pressable,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import { ThemedText } from "../common/ThemedText";
import { EventCard } from "./EventCard";
import { OfflinePlaceholder } from "./OfflinePlaceholder";

export function OnThisDaySection() {
  const { styles, theme } = useStyles(stylesheet);
  const { events, isLoading, error, isOffline, retry } = useOnThisDayEvents();

  // Format today's date in Bangla
  const today = new Date();
  const dayName = today.toLocaleDateString("bn-BD", { weekday: "long" });
  const dateStr = `${toBanglaDigits(today.getDate())} ${today.toLocaleDateString("bn-BD", { month: "long" })}`;

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons
            name="time-outline"
            size={20}
            color={theme.colors.primary}
          />
          <ThemedText weight="bold" size="md" style={styles.title}>
            এই দিনে ইতিহাস
          </ThemedText>
        </View>
        <Pressable style={styles.infoButton}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color={theme.colors.textMuted}
          />
        </Pressable>
      </View>

      {/* Date Display */}
      <View style={styles.dateContainer}>
        <ThemedText size="sm" style={styles.dateText}>
          {dayName}, {dateStr}
        </ThemedText>
      </View>

      {/* Content */}
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <ThemedText size="sm" style={styles.loadingText}>
            লোড হচ্ছে...
          </ThemedText>
        </View>
      ) : isOffline ? (
        <OfflinePlaceholder onRetry={retry} />
      ) : error ? (
        <View style={styles.errorContainer}>
          <Ionicons
            name="alert-circle-outline"
            size={40}
            color={theme.colors.danger}
          />
          <ThemedText size="sm" style={styles.errorText}>
            {error}
          </ThemedText>
          <Pressable onPress={retry} style={styles.retrySmall}>
            <ThemedText size="xs" style={styles.retrySmallText}>
              আবার চেষ্টা করুন
            </ThemedText>
          </Pressable>
        </View>
      ) : events.length > 0 ? (
        <View style={styles.eventsList}>
          {events.slice(0, 5).map((event, index) => (
            <EventCard
              key={`${event.year}-${index}`}
              event={event}
              index={index}
            />
          ))}
          {events.length > 5 && (
            <Pressable style={styles.showMoreButton}>
              <ThemedText size="sm" style={styles.showMoreText}>
                আরও দেখুন ({toBanglaDigits(events.length - 5)}+)
              </ThemedText>
            </Pressable>
          )}
        </View>
      ) : (
        <View style={styles.emptyContainer}>
          <ThemedText size="sm" style={styles.emptyText}>
            আজকের জন্য কোন ঘটনা পাওয়া যায়নি
          </ThemedText>
        </View>
      )}
    </View>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    marginHorizontal: theme.spacing[4],
    marginTop: theme.spacing[4],
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.xl,
    padding: theme.spacing[4],
    ...theme.shadows.md,
  } as ViewStyle,
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: theme.spacing[2],
  } as ViewStyle,
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing[2],
  } as ViewStyle,
  title: {
    color: theme.colors.textPrimary,
  } as TextStyle,
  infoButton: {
    padding: theme.spacing[1],
  } as ViewStyle,
  dateContainer: {
    marginBottom: theme.spacing[3],
  } as ViewStyle,
  dateText: {
    color: theme.colors.textSecondary,
  } as TextStyle,
  loadingContainer: {
    alignItems: "center",
    paddingVertical: theme.spacing[6],
  } as ViewStyle,
  loadingText: {
    color: theme.colors.textMuted,
    marginTop: theme.spacing[2],
  } as TextStyle,
  errorContainer: {
    alignItems: "center",
    paddingVertical: theme.spacing[4],
  } as ViewStyle,
  errorText: {
    color: theme.colors.textSecondary,
    textAlign: "center",
    marginTop: theme.spacing[2],
  } as TextStyle,
  retrySmall: {
    marginTop: theme.spacing[2],
    paddingHorizontal: theme.spacing[3],
    paddingVertical: theme.spacing[1],
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.full,
  } as ViewStyle,
  retrySmallText: {
    color: theme.colors.primary,
  } as TextStyle,
  eventsList: {
    gap: theme.spacing[1],
  } as ViewStyle,
  showMoreButton: {
    alignItems: "center",
    paddingVertical: theme.spacing[2],
    marginTop: theme.spacing[1],
  } as ViewStyle,
  showMoreText: {
    color: theme.colors.primary,
  } as TextStyle,
  emptyContainer: {
    alignItems: "center",
    paddingVertical: theme.spacing[4],
  } as ViewStyle,
  emptyText: {
    color: theme.colors.textMuted,
  } as TextStyle,
});

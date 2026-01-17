/**
 * Event Card Component
 * Displays a single On This Day event
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { OnThisDayEvent } from "@/src/types/onThisDay";
import { toBanglaDigits } from "@/src/utils/banglaDate";
import { TextStyle, View, ViewStyle } from "react-native";
import { ThemedText } from "../common/ThemedText";

interface EventCardProps {
  event: OnThisDayEvent;
  index: number;
}

export function EventCard({ event, index }: EventCardProps) {
  const { styles, theme } = useStyles(stylesheet);

  // Alternate background colors for visual variety
  const isAlternate = index % 2 === 1;

  return (
    <View
      style={
        [styles.container, isAlternate && styles.alternateContainer] as any
      }
    >
      <View style={styles.yearBadge}>
        <ThemedText weight="bold" size="sm" style={styles.yearText}>
          {toBanglaDigits(event.year)}
        </ThemedText>
      </View>

      <View style={styles.content}>
        <ThemedText size="sm" style={styles.description}>
          {event.text}
        </ThemedText>
      </View>
    </View>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    flexDirection: "row",
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    padding: theme.spacing[3],
    marginBottom: theme.spacing[2],
    ...theme.shadows.xs,
  } as ViewStyle,
  alternateContainer: {
    backgroundColor: theme.colors.surface,
  } as ViewStyle,
  yearBadge: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing[2],
    paddingVertical: theme.spacing[1],
    borderRadius: theme.radius.md,
    marginRight: theme.spacing[3],
    height: 28,
    justifyContent: "center",
  } as ViewStyle,
  yearText: {
    color: "#FFFFFF",
  } as TextStyle,
  content: {
    flex: 1,
  } as ViewStyle,
  description: {
    color: theme.colors.textPrimary,
    lineHeight: 20,
  } as TextStyle,
});

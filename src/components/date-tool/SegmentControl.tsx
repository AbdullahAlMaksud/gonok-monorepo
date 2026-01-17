/**
 * Segment Control Component
 * Tab-like toggle for switching between modes
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { Pressable, TextStyle, View, ViewStyle } from "react-native";
import { ThemedText } from "../common/ThemedText";

interface SegmentControlProps {
  options: string[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export function SegmentControl({
  options,
  selectedIndex,
  onSelect,
}: SegmentControlProps) {
  const { styles, theme } = useStyles(stylesheet);

  return (
    <View style={styles.container}>
      {options.map((option, index) => {
        const isSelected = index === selectedIndex;
        return (
          <Pressable
            key={option}
            onPress={() => onSelect(index)}
            style={
              [styles.segment, isSelected && styles.selectedSegment] as any
            }
          >
            <ThemedText
              weight={isSelected ? "bold" : "medium"}
              size="sm"
              style={isSelected ? styles.selectedText : styles.unselectedText}
            >
              {option}
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    flexDirection: "row",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.full,
    padding: 4,
    marginBottom: theme.spacing[5],
  } as ViewStyle,
  segment: {
    flex: 1,
    paddingVertical: theme.spacing[3],
    alignItems: "center",
    borderRadius: theme.radius.full,
  } as ViewStyle,
  selectedSegment: {
    backgroundColor: theme.colors.card,
    ...theme.shadows.xs,
  } as ViewStyle,
  selectedText: {
    color: theme.colors.primary,
  } as TextStyle,
  unselectedText: {
    color: theme.colors.textMuted,
  } as TextStyle,
});

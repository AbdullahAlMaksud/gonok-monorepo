/**
 * Segment Control Component
 * Tab-like toggle for switching between modes
 */
import { Pressable, View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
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

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: "row",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.full,
    padding: 4,
    marginBottom: theme.spacing[5],
  },
  segment: {
    flex: 1,
    paddingVertical: theme.spacing[3],
    alignItems: "center",
    borderRadius: theme.radius.full,
  },
  selectedSegment: {
    backgroundColor: theme.colors.card,
    ...theme.shadows.xs,
  },
  selectedText: {
    color: theme.colors.primary,
  },
  unselectedText: {
    color: theme.colors.textMuted,
  },
}));

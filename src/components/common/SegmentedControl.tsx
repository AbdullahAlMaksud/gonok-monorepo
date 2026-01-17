/**
 * SegmentedControl Component
 * Tab-like segmented control for mode switching
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { Pressable, View, ViewStyle } from "react-native";

import { ThemedText } from "./ThemedText";

interface SegmentOption {
  label: string;
  value: string;
}

interface SegmentedControlProps {
  /** Options to display */
  options: SegmentOption[];
  /** Currently selected value */
  selectedValue: string;
  /** Callback when value changes */
  onValueChange: (value: string) => void;
  /** Custom style override */
  style?: ViewStyle;
}

export function SegmentedControl({
  options,
  selectedValue,
  onValueChange,
  style,
}: SegmentedControlProps) {
  const { styles } = useStyles(stylesheet);

  return (
    <View style={[styles.container, style]}>
      {options.map((option) => {
        const isSelected = option.value === selectedValue;
        return (
          <Pressable
            key={option.value}
            style={
              [styles.segment, isSelected && styles.segmentSelected] as any
            }
            onPress={() => onValueChange(option.value)}
          >
            <ThemedText
              weight={isSelected ? "medium" : "regular"}
              size="sm"
              style={[styles.label, isSelected && styles.labelSelected] as any}
            >
              {option.label}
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
    borderRadius: theme.radius.lg,
    padding: theme.spacing[1],
  } as ViewStyle,
  segment: {
    flex: 1,
    paddingVertical: theme.spacing[2],
    paddingHorizontal: theme.spacing[3],
    borderRadius: theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
  } as ViewStyle,
  segmentSelected: {
    backgroundColor: theme.colors.card,
    ...theme.shadows.xs,
  } as ViewStyle,
  label: {
    color: theme.colors.textSecondary,
  },
  labelSelected: {
    color: theme.colors.primary,
  },
});

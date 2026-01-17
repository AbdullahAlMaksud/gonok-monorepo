/**
 * Unit Tab Bar Component
 * Horizontal scrollable category tabs - Bangla focused
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { Ionicons } from "@expo/vector-icons";
import {
  Pressable,
  ScrollView,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import { ThemedText } from "../common/ThemedText";

interface CategoryTab {
  id: string;
  name: string;
  nameBangla: string;
  icon: string;
}

interface UnitTabBarProps {
  categories: CategoryTab[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function UnitTabBar({
  categories,
  selectedId,
  onSelect,
}: UnitTabBarProps) {
  const { styles, theme } = useStyles(stylesheet);

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {categories.map((category) => {
          const isSelected = category.id === selectedId;
          return (
            <Pressable
              key={category.id}
              onPress={() => onSelect(category.id)}
              style={[styles.tab, isSelected && styles.selectedTab] as any}
            >
              <Ionicons
                name={category.icon as any}
                size={20}
                color={
                  isSelected ? theme.colors.primary : theme.colors.textMuted
                }
              />
              <ThemedText
                weight={isSelected ? "bold" : "medium"}
                size="xs"
                style={isSelected ? styles.selectedText : styles.tabText}
              >
                {category.nameBangla}
              </ThemedText>
              {isSelected && <View style={styles.indicator} />}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    marginBottom: theme.spacing[4],
  } as ViewStyle,
  scrollContent: {
    paddingHorizontal: theme.spacing[2],
    gap: theme.spacing[1],
  } as ViewStyle,
  tab: {
    alignItems: "center",
    paddingVertical: theme.spacing[2],
    paddingHorizontal: theme.spacing[3],
    minWidth: 60,
  } as ViewStyle,
  selectedTab: {} as ViewStyle,
  tabText: {
    color: theme.colors.textMuted,
    marginTop: theme.spacing[1],
  } as TextStyle,
  selectedText: {
    color: theme.colors.primary,
    marginTop: theme.spacing[1],
  } as TextStyle,
  indicator: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: theme.colors.primary,
    borderRadius: 1,
  } as ViewStyle,
});

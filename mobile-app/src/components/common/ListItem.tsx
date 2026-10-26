/**
 * ListItem Component
 * Settings list item with icon, title, and optional accessory
 */
import { Ionicons } from "@expo/vector-icons";
import { Pressable, PressableProps, View, ViewStyle } from "react-native";
import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";

import { Switch } from "./Switch";
import { ThemedText } from "./ThemedText";

interface ListItemProps extends PressableProps {
  /** Icon name (left) */
  icon?: keyof typeof Ionicons.glyphMap;
  /** Primary text */
  title: string;
  /** Secondary text */
  subtitle?: string;
  /** Right side accessory: "chevron", "switch", or custom component */
  accessory?: "chevron" | "switch" | React.ReactNode;
  /** Value for switch accessory */
  switchValue?: boolean;
  /** Callback for switch toggle */
  onSwitchChange?: (value: boolean) => void;
  /** Destructive action style */
  destructive?: boolean;
  /** Custom style override */
  style?: ViewStyle;
}

export function ListItem({
  icon,
  title,
  subtitle,
  accessory = "chevron",
  switchValue,
  onSwitchChange,
  destructive,
  style,
  disabled,
  ...props
}: ListItemProps) {
  const theme = UnistylesRuntime.getTheme();

  return (
    <Pressable
      style={({ pressed }) =>
        [
          styles.container,
          pressed && !disabled && styles.pressed,
          disabled && styles.disabled,
          style,
        ] as any
      }
      disabled={disabled || accessory === "switch"}
      {...props}
    >
      <View style={styles.leftContent as any}>
        {icon && (
          <View style={styles.iconContainer as any}>
            <Ionicons
              name={icon}
              size={22}
              color={destructive ? theme.colors.danger : theme.colors.primary}
            />
          </View>
        )}
        <View style={styles.textContainer as any}>
          <ThemedText
            weight="medium"
            style={destructive ? { color: theme.colors.danger } : undefined}
          >
            {title}
          </ThemedText>
          {subtitle && (
            <ThemedText size="sm" style={{ color: theme.colors.textSecondary }}>
              {subtitle}
            </ThemedText>
          )}
        </View>
      </View>

      <View style={styles.rightContent as any}>
        {accessory === "switch" && (
          <Switch
            value={switchValue || false}
            onValueChange={onSwitchChange || (() => {})}
          />
        )}
        {accessory === "chevron" && (
          <Ionicons
            name="chevron-forward"
            size={20}
            color={theme.colors.textMuted || "#9CA3AF"}
          />
        )}
        {typeof accessory !== "string" && accessory}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
    backgroundColor: theme.colors.card,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  pressed: {
    backgroundColor: theme.colors.surface,
  },
  disabled: {
    opacity: 0.5,
  },
  leftContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
    marginRight: theme.spacing[3],
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
  },
  rightContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: theme.spacing[2],
  },
}));

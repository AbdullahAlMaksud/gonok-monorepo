/**
 * ThemedView Component
 * Theme-aware container view
 */
import { View, ViewProps } from "react-native";
import { StyleSheet } from "react-native-unistyles";

interface ThemedViewProps extends ViewProps {
  variant?: "background" | "surface" | "card";
  /** Fill available space */
  flex?: boolean;
  /** Center content */
  center?: boolean;
}

export function ThemedView({
  children,
  variant = "background",
  flex,
  center,
  style,
  ...props
}: ThemedViewProps) {
  return (
    <View
      style={
        [
          styles.base,
          styles[`variant_${variant}`],
          flex && styles.flex,
          center && styles.center,
          style,
        ] as any
      }
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  base: {},
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  flex: {
    flex: 1,
  },
  // Variants
  variant_background: {
    backgroundColor: theme.colors.background,
  },
  variant_surface: {
    backgroundColor: theme.colors.surface,
  },
  variant_card: {
    backgroundColor: theme.colors.card,
    flex: 1,
  },
  centered: {
    alignItems: "center",
    justifyContent: "center",
  },
}));

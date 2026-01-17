/**
 * ThemedView Component
 * Theme-aware container view
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { View, ViewProps, ViewStyle } from "react-native";

type BackgroundVariant = "background" | "surface" | "card" | "transparent";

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
  const { styles } = useStyles(stylesheet);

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

const stylesheet = (theme: UnistylesTheme) => ({
  base: {} as ViewStyle,
  center: {
    alignItems: "center",
    justifyContent: "center",
  } as ViewStyle,
  flex: {
    flex: 1,
  } as ViewStyle,
  // Variants
  variant_background: {
    backgroundColor: theme.colors.background,
  } as ViewStyle,
  variant_surface: {
    backgroundColor: theme.colors.surface,
  } as ViewStyle,
  variant_card: {
    backgroundColor: theme.colors.card,
    flex: 1,
  } as ViewStyle,
  centered: {
    alignItems: "center",
    justifyContent: "center",
  } as ViewStyle,
});

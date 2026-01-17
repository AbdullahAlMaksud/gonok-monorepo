/**
 * Switch Component
 * Toggle switch for settings
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { useEffect, useRef } from "react";
import { Animated, Pressable, ViewStyle } from "react-native";

interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  style?: ViewStyle;
}

export function Switch({ value, onValueChange, style }: SwitchProps) {
  const { styles, theme } = useStyles(stylesheet);
  const translateX = useRef(new Animated.Value(value ? 20 : 2)).current;

  useEffect(() => {
    Animated.timing(translateX, {
      toValue: value ? 20 : 2,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [value, translateX]);

  return (
    <Pressable
      onPress={() => onValueChange(!value)}
      style={
        [
          styles.track,
          value ? styles.trackActive : styles.trackInactive,
          style,
        ] as any
      }
    >
      <Animated.View
        style={[styles.thumb, { transform: [{ translateX }] }] as any}
      />
    </Pressable>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  track: {
    width: 44,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
  } as ViewStyle,
  trackActive: {
    backgroundColor: theme.colors.primary,
  } as ViewStyle,
  trackInactive: {
    backgroundColor: theme.colors.border,
  } as ViewStyle,
  thumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  } as ViewStyle,
});

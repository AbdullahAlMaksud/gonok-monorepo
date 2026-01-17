/**
 * Header Component
 * Reusable header with customized left icon, centered title, and fixed settings button
 */
import { useTheme } from "@/src/lib/ThemeProvider";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { ReactNode } from "react";
import { Pressable, StatusBar, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ThemedText } from "./ThemedText";

interface HeaderProps {
  /** Title text to display in the center */
  title: string;
  /** Custom icon element to display on the left */
  leftIcon: ReactNode;
  /** Optional custom action for the settings button */
  onSettingsPress?: () => void;
}

export function Header({ title, leftIcon, onSettingsPress }: HeaderProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  const handleSettingsPress = () => {
    if (onSettingsPress) {
      onSettingsPress();
    } else {
      router.push("/main/settings");
    }
  };

  return (
    <>
      <StatusBar
        barStyle="light-content"
        backgroundColor={theme.colors.primary}
      />
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.colors.primary,
            paddingTop: insets.top + 12,
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
          },
        ]}
      >
        <View style={styles.leftContainer}>{leftIcon}</View>

        <View style={styles.centerContainer}>
          <ThemedText
            weight="bold"
            size="lg"
            style={{ ...styles.title, color: "#FFFFFF" }}
          >
            {title}
          </ThemedText>
        </View>

        <View style={styles.rightContainer}>
          <Pressable
            onPress={handleSettingsPress}
            style={({ pressed }) => [
              styles.settingsButton,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Ionicons name="settings-outline" size={24} color="#FFFFFF" />
          </Pressable>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  leftContainer: {
    flex: 1,
    alignItems: "flex-start",
  },
  centerContainer: {
    flex: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  rightContainer: {
    flex: 1,
    alignItems: "flex-end",
  },
  title: {
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  settingsButton: {
    padding: 4,
  },
});

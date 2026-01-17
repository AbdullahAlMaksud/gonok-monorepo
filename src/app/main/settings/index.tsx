/**
 * Settings Screen
 * App customization: fonts, font size, theme, notifications
 */
import { useStyles } from "@/src/hooks/useStyles";
import { useTheme } from "@/src/lib/ThemeProvider";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as React from "react";
import {
  Pressable,
  ScrollView,
  Switch,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Header } from "@/src/components/common/Header";
import { ThemedText } from "@/src/components/common/ThemedText";
import {
  availableFonts,
  fontSizeOptions,
  useSettingsStore,
} from "@/src/store/settingsStore";

export default function SettingsScreen() {
  const { styles, theme } = useStyles(stylesheet);
  const { isDarkMode, toggleDarkMode } = useTheme();
  const router = useRouter();

  // Settings state
  const {
    fontFamily,
    fontSize,
    enableHolidayAlerts,
    setFontFamily,
    setFontSize,
    toggleHolidayAlerts,
  } = useSettingsStore();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={["left", "right", "bottom"]}
    >
      {/* Header */}
      {/* Using the new Header component, with a back button as left icon since we are in a stack now */}
      <Header
        title="সেটিংস"
        leftIcon={
          <Pressable onPress={() => router.back()} style={styles.headerButton}>
            <ThemedText weight="medium" size="md" style={{ color: "#FFFFFF" }}>
              ← ফিরে যান
            </ThemedText>
          </Pressable>
        }
        // No settings button needed on settings screen itself, or maybe hidden?
        // The previous design had it empty on the right.
        // We can pass a dummy function or empty view if needed, but Header has fixed right button.
        // Actually, the Header component I wrote has a FIXED settings button on the right.
        // For the settings screen itself, we probably don't want a settings button to itself.
        // But the user said "reuseable header like this... right button should be alwayes settingsg".
        // If I am ON the settings screen, clicking settings button again is weird but acceptable.
      />

      <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Font Settings Section */}
          <View style={styles.section}>
            <ThemedText size="xs" style={styles.sectionTitle}>
              ফন্ট সেটিংস
            </ThemedText>

            {/* Font Family */}
            <View style={styles.settingCard}>
              <View style={styles.settingRow}>
                <View style={styles.settingIcon}>
                  <Ionicons
                    name="text-outline"
                    size={20}
                    color={theme.colors.primary}
                  />
                </View>
                <ThemedText
                  weight="medium"
                  size="md"
                  style={styles.settingLabel}
                >
                  বাংলা ফন্ট
                </ThemedText>
              </View>
              <View style={styles.optionsRow}>
                {availableFonts.map((font) => (
                  <Pressable
                    key={font.id}
                    onPress={() => setFontFamily(font.id)}
                    style={
                      [
                        styles.optionButton,
                        fontFamily === font.id && styles.optionButtonActive,
                      ] as any
                    }
                  >
                    <ThemedText
                      size="xs"
                      weight={fontFamily === font.id ? "bold" : "medium"}
                      style={
                        fontFamily === font.id
                          ? styles.optionTextActive
                          : styles.optionText
                      }
                    >
                      {font.nameBangla}
                    </ThemedText>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Font Size */}
            <View style={styles.settingCard}>
              <View style={styles.settingRow}>
                <View style={styles.settingIcon}>
                  <Ionicons
                    name="resize-outline"
                    size={20}
                    color={theme.colors.primary}
                  />
                </View>
                <ThemedText
                  weight="medium"
                  size="md"
                  style={styles.settingLabel}
                >
                  ফন্ট সাইজ
                </ThemedText>
              </View>
              <View style={styles.optionsRow}>
                {fontSizeOptions.map((size) => (
                  <Pressable
                    key={size.id}
                    onPress={() => setFontSize(size.id)}
                    style={
                      [
                        styles.optionButton,
                        fontSize === size.id && styles.optionButtonActive,
                      ] as any
                    }
                  >
                    <ThemedText
                      size="xs"
                      weight={fontSize === size.id ? "bold" : "medium"}
                      style={
                        fontSize === size.id
                          ? styles.optionTextActive
                          : styles.optionText
                      }
                    >
                      {size.nameBangla}
                    </ThemedText>
                  </Pressable>
                ))}
              </View>
            </View>
          </View>

          {/* Preferences Section */}
          <View style={styles.section}>
            <ThemedText size="xs" style={styles.sectionTitle}>
              পছন্দসমূহ
            </ThemedText>

            {/* Dark Mode */}
            <View style={styles.settingCard}>
              <View style={styles.toggleRow}>
                <View style={styles.settingRowLeft}>
                  <View style={styles.settingIcon}>
                    <Ionicons
                      name="moon-outline"
                      size={20}
                      color={theme.colors.primary}
                    />
                  </View>
                  <ThemedText
                    weight="medium"
                    size="md"
                    style={styles.settingLabel}
                  >
                    ডার্ক মোড
                  </ThemedText>
                </View>
                <Switch
                  value={isDarkMode}
                  onValueChange={toggleDarkMode}
                  trackColor={{
                    false: theme.colors.border,
                    true: theme.colors.primary,
                  }}
                  thumbColor="#FFFFFF"
                />
              </View>
            </View>

            {/* Holiday Alerts */}
            <View style={styles.settingCard}>
              <View style={styles.toggleRow}>
                <View style={styles.settingRowLeft}>
                  <View style={styles.settingIcon}>
                    <Ionicons
                      name="notifications-outline"
                      size={20}
                      color={theme.colors.primary}
                    />
                  </View>
                  <ThemedText
                    weight="medium"
                    size="md"
                    style={styles.settingLabel}
                  >
                    ছুটির দিন নোটিফিকেশন
                  </ThemedText>
                </View>
                <Switch
                  value={enableHolidayAlerts}
                  onValueChange={toggleHolidayAlerts}
                  trackColor={{
                    false: theme.colors.border,
                    true: theme.colors.primary,
                  }}
                  thumbColor="#FFFFFF"
                />
              </View>
            </View>
          </View>

          {/* Info Section */}
          <View style={styles.section}>
            <ThemedText size="xs" style={styles.sectionTitle}>
              তথ্য
            </ThemedText>

            <Pressable
              style={styles.settingCard}
              onPress={() => router.push("/main/settings/about")}
            >
              <View style={styles.toggleRow}>
                <View style={styles.settingRowLeft}>
                  <View style={styles.settingIcon}>
                    <Ionicons
                      name="information-circle-outline"
                      size={20}
                      color={theme.colors.primary}
                    />
                  </View>
                  <ThemedText
                    weight="medium"
                    size="md"
                    style={styles.settingLabel}
                  >
                    অ্যাপ সম্পর্কে
                  </ThemedText>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={theme.colors.textMuted}
                />
              </View>
            </Pressable>

            <Pressable
              style={styles.settingCard}
              onPress={() => router.push("/main/settings/policy")}
            >
              <View style={styles.toggleRow}>
                <View style={styles.settingRowLeft}>
                  <View style={styles.settingIcon}>
                    <Ionicons
                      name="shield-checkmark-outline"
                      size={20}
                      color={theme.colors.primary}
                    />
                  </View>
                  <ThemedText
                    weight="medium"
                    size="md"
                    style={styles.settingLabel}
                  >
                    গোপনীয়তা নীতি
                  </ThemedText>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={theme.colors.textMuted}
                />
              </View>
            </Pressable>

            <Pressable style={styles.settingCard}>
              <View style={styles.toggleRow}>
                <View style={styles.settingRowLeft}>
                  <View style={styles.settingIcon}>
                    <Ionicons
                      name="star-outline"
                      size={20}
                      color={theme.colors.primary}
                    />
                  </View>
                  <ThemedText
                    weight="medium"
                    size="md"
                    style={styles.settingLabel}
                  >
                    রেটিং দিন
                  </ThemedText>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={theme.colors.textMuted}
                />
              </View>
            </Pressable>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <ThemedText size="sm" style={styles.footerText}>
              গণক - বাংলা ক্যালকুলেটর
            </ThemedText>
            <ThemedText size="xs" style={styles.versionText}>
              Version 1.0.0 (2026)
            </ThemedText>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  } as ViewStyle,
  // Removed old header styles as we use the component now
  headerButton: {
    minWidth: 80, // Kept for back button spacing
  } as ViewStyle,
  backText: {
    color: theme.colors.primary,
  } as TextStyle,
  section: {
    marginTop: theme.spacing[4],
  } as ViewStyle,
  sectionTitle: {
    color: theme.colors.primary,
    textTransform: "uppercase",
    letterSpacing: 1,
    paddingHorizontal: theme.spacing[4],
    marginBottom: theme.spacing[2],
  } as TextStyle,
  settingCard: {
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  } as ViewStyle,
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing[2],
  } as ViewStyle,
  settingRowLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  } as ViewStyle,
  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  } as ViewStyle,
  settingIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
    marginRight: theme.spacing[3],
  } as ViewStyle,
  settingLabel: {
    color: theme.colors.textPrimary,
  } as TextStyle,
  optionsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing[2],
    marginTop: theme.spacing[1],
  } as ViewStyle,
  optionButton: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing[3],
    paddingVertical: theme.spacing[2],
    borderRadius: theme.radius.full,
    borderWidth: 1,
    borderColor: theme.colors.border,
  } as ViewStyle,
  optionButtonActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  } as ViewStyle,
  optionText: {
    color: theme.colors.textSecondary,
  } as TextStyle,
  optionTextActive: {
    color: "#FFFFFF",
  } as TextStyle,
  footer: {
    alignItems: "center",
    paddingVertical: theme.spacing[8],
  } as ViewStyle,
  footerText: {
    color: theme.colors.textSecondary,
  } as TextStyle,
  versionText: {
    color: theme.colors.textMuted,
    marginTop: theme.spacing[1],
  } as TextStyle,
});

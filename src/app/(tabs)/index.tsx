/**
 * Home Screen
 * Main dashboard with today's date, quick actions, and highlights
 */
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";

import { ThemedText } from "@/src/components/common/ThemedText";
import { OnThisDaySection } from "@/src/components/on-this-day";
import { useSunTimes } from "@/src/hooks/useSunTimes";
import {
  banglaMonths,
  banglaWeekdays,
  getBanglaDate,
  toBanglaDigits,
} from "@/src/utils/banglaDate";

export default function HomeScreen() {
  const theme = UnistylesRuntime.getTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const today = new Date();
  const bDate = getBanglaDate(today);

  // Format dates
  const dayName = banglaWeekdays[today.getDay()];
  const banglaDateStr = `${toBanglaDigits(bDate.day)} ${banglaMonths[bDate.month]} ${toBanglaDigits(bDate.year)}`;
  const englishDateStr = today.toLocaleDateString("bn-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  // Placeholder Hijri date
  const hijriDateStr = "১০ রজব ১৪৪৭";

  // Live sun times from API
  const { sunrise: sunriseTime, sunset: sunsetTime, dayLength } = useSunTimes();

  // Quick actions config - includes all tabs + settings
  const quickActions = [
    {
      id: "calendar",
      label: "পঞ্জিকা",
      icon: "calendar-outline",
      route: "/calendar",
    },
    {
      id: "calculator",
      label: "ক্যালকুলেটর",
      icon: "calculator-outline",
      route: "/calculator",
    },
    {
      id: "date-tool",
      label: "তারিখ কালক",
      icon: "calendar-number-outline",
      route: "/date-tool",
    },
    {
      id: "unit",
      label: "ইউনিট",
      icon: "swap-horizontal-outline",
      route: "/unit-converter",
    },
    {
      id: "settings",
      label: "সেটিংস",
      icon: "settings-outline",
      route: "/main/settings",
    },
  ];

  // Placeholder panjika info
  const tithi = "শুক্লা দশমী";
  const nakshatra = "রোহিণী";

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      {/* Custom Home Header - Settings icon left, App name right */}
      <View
        style={[
          styles.homeHeader,
          {
            paddingTop: insets.top + 12,
            backgroundColor: theme.colors.primary,
          },
        ]}
      >
        <Pressable
          onPress={() => router.push("/main/settings")}
          style={styles.homeHeaderIcon}
        >
          <Ionicons name="settings-outline" size={24} color="#FFFFFF" />
        </Pressable>

        <View style={styles.homeHeaderCenter} />

        <ThemedText weight="bold" size="lg" style={styles.homeHeaderTitle}>
          {dayName}
        </ThemedText>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Date Header Section with Gradient */}
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.primaryDark || "#1A8B4B"]}
          style={styles.dateHeaderSection}
        >
          <ThemedText size="sm" style={styles.dateSubtitle}>
            আজকের তারিখ
          </ThemedText>

          <ThemedText weight="bold" style={styles.banglaBigDate}>
            {banglaDateStr}
          </ThemedText>

          {/* Date Chips */}
          <View style={styles.dateChipsRow}>
            <View style={styles.dateChip}>
              <ThemedText size="sm" style={styles.dateChipText}>
                {englishDateStr}
              </ThemedText>
            </View>
            <View style={styles.dateChip}>
              <ThemedText size="sm" style={styles.dateChipText}>
                {hijriDateStr}
              </ThemedText>
            </View>
          </View>

          {/* Sun Times Card */}
          <View style={styles.sunTimesCard}>
            <View style={styles.sunTimeItem}>
              <Ionicons
                name="sunny-outline"
                size={20}
                color={theme.colors.warning}
              />
              <View style={styles.sunTimeTextContainer}>
                <ThemedText size="xs" style={styles.sunTimeLabel}>
                  সূর্যোদয়
                </ThemedText>
                <ThemedText weight="bold" size="md" style={styles.sunTimeValue}>
                  {sunriseTime}
                </ThemedText>
              </View>
            </View>
            <View style={styles.sunTimeDivider} />
            <View style={styles.sunTimeItem}>
              <Ionicons
                name="moon-outline"
                size={20}
                color={theme.colors.primary}
              />
              <View style={styles.sunTimeTextContainer}>
                <ThemedText size="xs" style={styles.sunTimeLabel}>
                  সূর্যাস্ত
                </ThemedText>
                <ThemedText weight="bold" size="md" style={styles.sunTimeValue}>
                  {sunsetTime}
                </ThemedText>
              </View>
            </View>
          </View>

          {/* Day Length */}
          <View style={styles.dayLengthContainer}>
            <Ionicons
              name="time-outline"
              size={16}
              color="rgba(255,255,255,0.7)"
            />
            <ThemedText size="sm" style={styles.dayLengthText}>
              দিনের দৈর্ঘ্য: {dayLength}
            </ThemedText>
          </View>
        </LinearGradient>

        {/* Quick Actions Grid */}
        <View style={styles.quickActionsContainer}>
          {quickActions.map((action) => (
            <Pressable
              key={action.id}
              style={styles.quickActionItem}
              onPress={() => action.route && router.push(action.route as any)}
            >
              <View style={styles.quickActionIconContainer}>
                <Ionicons
                  name={action.icon as any}
                  size={28}
                  color={theme.colors.primary}
                />
              </View>
              <ThemedText size="xs" style={styles.quickActionLabel}>
                {action.label}
              </ThemedText>
            </Pressable>
          ))}
        </View>

        {/* Info Cards Row */}
        <View style={styles.infoCardsRow}>
          {/* Tithi Card */}
          <View style={[styles.infoCard, { backgroundColor: "#E8F5E9" }]}>
            <View style={styles.infoCardHeader}>
              <MaterialCommunityIcons
                name="star-four-points"
                size={16}
                color={theme.colors.primary}
              />
              <ThemedText size="xs" style={styles.infoCardLabel}>
                তিথি
              </ThemedText>
            </View>
            <ThemedText weight="bold" size="lg" style={styles.infoCardValue}>
              {tithi}
            </ThemedText>
          </View>

          {/* Nakshatra Card */}
          <View style={[styles.infoCard, { backgroundColor: "#FFF8E1" }]}>
            <View style={styles.infoCardHeader}>
              <Ionicons name="star" size={16} color={theme.colors.warning} />
              <ThemedText size="xs" style={styles.infoCardLabel}>
                নক্ষত্র
              </ThemedText>
            </View>
            <ThemedText weight="bold" size="lg" style={styles.infoCardValue}>
              {nakshatra}
            </ThemedText>
          </View>
        </View>

        {/* On This Day Section */}
        <OnThisDaySection />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    paddingBottom: theme.spacing[20],
  },

  // Home Header
  homeHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  homeHeaderIcon: {
    padding: 4,
  },
  homeHeaderCenter: {
    flex: 1,
  },
  homeHeaderTitle: {
    color: "#FFFFFF",
    textTransform: "uppercase",
    letterSpacing: 1,
  },

  // Date Header Section
  dateHeaderSection: {
    paddingHorizontal: theme.spacing[4],
    paddingTop: theme.spacing[4],
    paddingBottom: theme.spacing[6],
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  dateSubtitle: {
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
    marginBottom: theme.spacing[1],
  },
  banglaBigDate: {
    color: "#FFFFFF",
    fontSize: 48,
    height: 30,
    textAlign: "center",
    marginBottom: theme.spacing[3],
  },
  dateChipsRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: theme.spacing[2],
    marginBottom: theme.spacing[4],
  },
  dateChip: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[2],
    borderRadius: theme.radius.full,
  },
  dateChipText: {
    color: "#FFFFFF",
  },

  // Sun Times Card
  sunTimesCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: theme.radius.xl,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
    marginHorizontal: theme.spacing[2],
    ...theme.shadows.md,
  },
  sunTimeItem: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    gap: theme.spacing[2],
  },
  sunTimeTextContainer: {
    alignItems: "flex-start",
  },
  sunTimeLabel: {
    color: theme.colors.textMuted,
  },
  sunTimeValue: {
    color: theme.colors.textPrimary,
  },
  sunTimeDivider: {
    width: 1,
    height: 40,
    backgroundColor: theme.colors.border,
    marginHorizontal: theme.spacing[3],
  },
  dayLengthContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing[1],
    marginTop: theme.spacing[3],
  },
  dayLengthText: {
    color: "rgba(255,255,255,0.8)",
  },

  // Quick Actions
  quickActionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[5],
  },
  quickActionItem: {
    alignItems: "center",
    width: "18%",
  },
  quickActionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.card,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: theme.spacing[1],
    ...theme.shadows.sm,
  },
  quickActionLabel: {
    color: theme.colors.textSecondary,
    textAlign: "center",
  },

  // Info Cards
  infoCardsRow: {
    flexDirection: "row",
    paddingHorizontal: theme.spacing[4],
    gap: theme.spacing[3],
    marginBottom: theme.spacing[4],
  },
  infoCard: {
    flex: 1,
    borderRadius: theme.radius.xl,
    padding: theme.spacing[4],
  },
  infoCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing[1],
    marginBottom: theme.spacing[2],
  },
  infoCardLabel: {
    color: theme.colors.textMuted,
  },
  infoCardValue: {
    color: theme.colors.textPrimary,
  },
}));

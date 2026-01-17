/**
 * Panjika Section Component
 * Shows আজকের পঞ্জিকা with live data - tithi, Hijri date, sunrise/sunset, holidays
 */
import { usePanjika } from "@/src/hooks/usePanjika";
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { toBanglaDigits } from "@/src/utils/banglaDate";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  ActivityIndicator,
  Modal,
  Pressable,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import { ThemedText } from "../common/ThemedText";
import { PanjikaCard } from "./PanjikaCard";

interface PanjikaSectionProps {
  onDetailPress?: () => void;
}

export function PanjikaSection({ onDetailPress }: PanjikaSectionProps) {
  const { styles, theme } = useStyles(stylesheet);
  const { data, isLoading, isOffline, isFromCache, refresh } = usePanjika();
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  // Format upcoming holiday date
  const formatHolidayDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    const day = toBanglaDigits(date.getDate());
    const month = date.toLocaleDateString("bn-BD", { month: "long" });
    return `${day} ${month}`;
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color={theme.colors.primary} />
          <ThemedText size="sm" style={styles.loadingText}>
            পঞ্জিকা লোড হচ্ছে...
          </ThemedText>
        </View>
      </View>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <ThemedText weight="bold" size="lg" style={styles.sectionTitle}>
            আজকের পঞ্জিকা
          </ThemedText>
          {(isOffline || isFromCache) && (
            <View style={styles.offlineBadge}>
              <Ionicons
                name="cloud-offline"
                size={12}
                color={theme.colors.warning}
              />
            </View>
          )}
        </View>
        <Pressable
          onPress={() => setShowDisclaimer(true)}
          style={styles.infoButton}
        >
          <Ionicons
            name="information-circle-outline"
            size={20}
            color={theme.colors.textMuted}
          />
        </Pressable>
      </View>

      {/* Offline Notice */}
      {isOffline && (
        <View style={styles.offlineNotice}>
          <ThemedText size="xs" style={styles.offlineText}>
            ইন্টারনেট সংযোগ নেই। সংযোগ চালু করলে হালনাগাদ পঞ্জিকা তথ্য দেখা
            যাবে।
          </ThemedText>
        </View>
      )}

      {/* Hijri Date Card */}
      <PanjikaCard
        icon="moon"
        iconBgColor="#E8F5E9"
        title={`হিজরি: ${toBanglaDigits(data.hijriDate.day)} ${data.hijriDate.monthNameBangla} ${toBanglaDigits(data.hijriDate.year)}`}
        subtitle={`${data.moonInfo.phaseBangla} (${toBanglaDigits(data.moonInfo.illumination)}% আলোকিত)`}
      />

      {/* Tithi Card */}
      <PanjikaCard
        icon="partly-sunny"
        iconBgColor="#E3F2FD"
        title={`তিথি: ${data.moonInfo.tithiName}`}
        subtitle={`পর্যন্ত ${data.moonInfo.tithiEndTime}, তারপর ${data.moonInfo.nextTithiName}`}
      />

      {/* Sunrise/Sunset Card */}
      <PanjikaCard
        icon="sunny"
        iconBgColor="#FFF3E0"
        title="সূর্যোদয় ও সূর্যাস্ত"
        subtitle={`${data.sunrise} ও ${data.sunset}`}
      />

      {/* Today's Holiday */}
      {data.todayHolidays.length > 0 && (
        <PanjikaCard
          icon="flag"
          iconBgColor="#FFEBEE"
          title="আজকের ছুটি"
          subtitle={data.todayHolidays.map((h) => h.titleBangla).join(", ")}
        />
      )}

      {/* Upcoming Holiday */}
      {data.upcomingHoliday && (
        <PanjikaCard
          icon="calendar"
          iconBgColor="#F3E5F5"
          title="আসন্ন ছুটি"
          subtitle={`${data.upcomingHoliday.titleBangla} (${formatHolidayDate(data.upcomingHoliday.date)})`}
        />
      )}

      {/* Disclaimer Modal */}
      <Modal
        visible={showDisclaimer}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDisclaimer(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowDisclaimer(false)}
        >
          <View style={styles.modalContent}>
            <Ionicons
              name="information-circle"
              size={40}
              color={theme.colors.primary}
            />
            <ThemedText weight="bold" size="md" style={styles.modalTitle}>
              গুরুত্বপূর্ণ তথ্য
            </ThemedText>
            <ThemedText size="sm" style={styles.modalText}>
              • হিজরি তারিখ গণনা ভিত্তিক। প্রকৃত তারিখ চাঁদ দেখার উপর নির্ভর
              করে।
            </ThemedText>
            <ThemedText size="sm" style={styles.modalText}>
              • ঈদ ও রমজানের তারিখ চাঁদ দেখার উপর নির্ভর করে পরিবর্তিত হতে পারে।
            </ThemedText>
            <ThemedText size="sm" style={styles.modalText}>
              • তিথি ও নক্ষত্র গণনা আনুমানিক।
            </ThemedText>
            <Pressable
              onPress={() => setShowDisclaimer(false)}
              style={styles.modalButton}
            >
              <ThemedText
                weight="medium"
                size="sm"
                style={styles.modalButtonText}
              >
                বুঝেছি
              </ThemedText>
            </Pressable>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    paddingHorizontal: theme.spacing[4],
    paddingTop: theme.spacing[5],
  } as ViewStyle,
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: theme.spacing[3],
  } as ViewStyle,
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing[2],
  } as ViewStyle,
  sectionTitle: {
    color: theme.colors.textPrimary,
  } as TextStyle,
  infoButton: {
    padding: theme.spacing[1],
  } as ViewStyle,
  offlineBadge: {
    padding: 4,
  } as ViewStyle,
  offlineNotice: {
    backgroundColor: theme.colors.warning + "20",
    paddingHorizontal: theme.spacing[3],
    paddingVertical: theme.spacing[2],
    borderRadius: theme.radius.md,
    marginBottom: theme.spacing[3],
  } as ViewStyle,
  offlineText: {
    color: theme.colors.warning,
  } as TextStyle,
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: theme.spacing[6],
    gap: theme.spacing[2],
  } as ViewStyle,
  loadingText: {
    color: theme.colors.textMuted,
  } as TextStyle,
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: theme.spacing[4],
  } as ViewStyle,
  modalContent: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.xl,
    padding: theme.spacing[5],
    width: "100%",
    maxWidth: 340,
    alignItems: "center",
  } as ViewStyle,
  modalTitle: {
    color: theme.colors.textPrimary,
    marginTop: theme.spacing[3],
    marginBottom: theme.spacing[3],
    textAlign: "center",
  } as TextStyle,
  modalText: {
    color: theme.colors.textSecondary,
    textAlign: "left",
    alignSelf: "stretch",
    marginBottom: theme.spacing[2],
    lineHeight: 20,
  } as TextStyle,
  modalButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing[6],
    paddingVertical: theme.spacing[2],
    borderRadius: theme.radius.full,
    marginTop: theme.spacing[3],
  } as ViewStyle,
  modalButtonText: {
    color: "#FFFFFF",
  } as TextStyle,
});

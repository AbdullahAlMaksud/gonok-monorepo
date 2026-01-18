/**
 * Calendar (Panjika) Screen
 * Bangla Calendar with monthly grid view and On This Day section
 */
import { Ionicons } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Header } from "@/src/components/common/Header";
import { ThemedText } from "@/src/components/common/ThemedText";

import {
  CalendarGrid,
  CalendarHeader,
  PanjikaSection,
} from "@/src/components/calendar";
import { useHijriDate, useHijriMonth } from "@/src/hooks/useHijriDate";
import { useTheme } from "@/src/lib/ThemeProvider";
import {
  BanglaDate,
  banglaMonths,
  getBanglaDate,
  toBanglaDigits,
} from "@/src/utils/banglaDate";

export default function CalendarScreen() {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<BanglaDate | undefined>(
    getBanglaDate(new Date()) // Initialize with today's Bangla date
  );
  const [selectedEnglishDate, setSelectedEnglishDate] = useState<
    Date | undefined
  >(new Date()); // Initialize with today
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Hijri Date Hook (Single date for header)
  const { hijriDate } = useHijriDate(selectedEnglishDate || currentDate);

  // Hijri Month Hook (For grid)
  const { hijriMonthData } = useHijriMonth(
    currentDate.getMonth() + 1,
    currentDate.getFullYear()
  );

  const bDate = getBanglaDate(currentDate);

  // Generate years for picker (100 years before and after current year)
  const currentYear = new Date().getFullYear();
  const years = useMemo(() => {
    const arr = [];
    for (let y = currentYear - 100; y <= currentYear + 100; y++) {
      arr.push(y);
    }
    return arr;
  }, [currentYear]);

  // Generate months
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  // Picker state
  const [pickerYear, setPickerYear] = useState(currentDate.getFullYear());
  const [pickerMonth, setPickerMonth] = useState(currentDate.getMonth());

  // Generate days for the current Gregorian month
  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];

    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      const bDateObj = getBanglaDate(date);

      days.push({
        banglaDay: bDateObj.day,
        englishDate: date,
        isCurrentMonth: true,
        isToday: date.toDateString() === new Date().toDateString(),
        weekdayIndex: date.getDay(),
        banglaDateObj: bDateObj,
      });
    }
    return days;
  }, [currentDate]);

  const handlePrevMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() - 1);
    setCurrentDate(newDate);
  };

  const handleNextMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + 1);
    setCurrentDate(newDate);
  };

  const handleToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDate(getBanglaDate(today));
    setSelectedEnglishDate(today);
  };

  const openDatePicker = () => {
    setPickerYear(currentDate.getFullYear());
    setPickerMonth(currentDate.getMonth());
    setShowDatePicker(true);
  };

  const confirmDatePicker = () => {
    setCurrentDate(new Date(pickerYear, pickerMonth, 1));
    setShowDatePicker(false);
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={["left", "right", "bottom"]}
    >
      {/* App Header */}
      <Header
        title="পঞ্জিকা"
        leftIcon={
          <Pressable onPress={handleToday} style={{ padding: 8 }}>
            <Ionicons name="calendar-outline" size={24} color="#FFFFFF" />
          </Pressable>
        }
      />

      {/* Main Content */}
      <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Calendar Card */}
          <View style={styles.calendarCard}>
            <CalendarHeader
              banglaMonth={banglaMonths[bDate.month]}
              banglaYear={bDate.year}
              banglaDay={selectedDate?.day}
              englishDate={selectedEnglishDate}
              hijriDate={hijriDate?.fullDate} // Pass hijri date to header
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
              onMonthYearPress={openDatePicker}
            />

            <CalendarGrid
              days={calendarDays}
              hijriData={hijriMonthData || undefined} // Pass hijri month data to grid
              selectedDate={selectedDate}
              onDayPress={(banglaDate) => {
                setSelectedDate(banglaDate);
                // Find the corresponding English date
                const matchingDay = calendarDays.find(
                  (d) =>
                    d.banglaDateObj.day === banglaDate.day &&
                    d.banglaDateObj.month === banglaDate.month &&
                    d.banglaDateObj.year === banglaDate.year,
                );
                if (matchingDay) {
                  setSelectedEnglishDate(matchingDay.englishDate);
                }
              }}
            />
          </View>

          {/* Panjika Section */}
          <PanjikaSection />
        </ScrollView>
      </View>

      {/* Date Picker Modal */}
      <Modal
        visible={showDatePicker}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDatePicker(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowDatePicker(false)}
        >
          <Pressable style={styles.modalContent} onPress={() => { }}>
            <ThemedText weight="bold" size="lg" style={styles.modalTitle}>
              তারিখ নির্বাচন করুন
            </ThemedText>

            {/* Year Picker */}
            <View style={styles.pickerSection}>
              <ThemedText size="sm" style={styles.pickerLabel}>
                সাল
              </ThemedText>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.pickerScroll}
              >
                {years
                  .filter((y) => y >= pickerYear - 5 && y <= pickerYear + 5)
                  .map((year) => (
                    <Pressable
                      key={year}
                      onPress={() => setPickerYear(year)}
                      style={[
                        styles.pickerItem,
                        pickerYear === year && styles.pickerItemSelected,
                      ]}
                    >
                      <ThemedText
                        weight={pickerYear === year ? "bold" : "regular"}
                        style={
                          pickerYear === year
                            ? styles.pickerTextSelected
                            : styles.pickerText
                        }
                      >
                        {toBanglaDigits(year)}
                      </ThemedText>
                    </Pressable>
                  ))}
              </ScrollView>
              <View style={styles.yearNavButtons}>
                <Pressable
                  onPress={() => setPickerYear((y) => y - 10)}
                  style={styles.yearNavBtn}
                >
                  <ThemedText size="sm" style={styles.yearNavText}>
                    -১০
                  </ThemedText>
                </Pressable>
                <Pressable
                  onPress={() => setPickerYear((y) => y + 10)}
                  style={styles.yearNavBtn}
                >
                  <ThemedText size="sm" style={styles.yearNavText}>
                    +১০
                  </ThemedText>
                </Pressable>
              </View>
            </View>

            {/* Month Picker */}
            <View style={styles.pickerSection}>
              <ThemedText size="sm" style={styles.pickerLabel}>
                মাস
              </ThemedText>
              <View style={styles.monthGrid}>
                {months.map((month, index) => (
                  <Pressable
                    key={month}
                    onPress={() => setPickerMonth(index)}
                    style={[
                      styles.monthItem,
                      pickerMonth === index && styles.pickerItemSelected,
                    ]}
                  >
                    <ThemedText
                      size="sm"
                      weight={pickerMonth === index ? "bold" : "regular"}
                      style={
                        pickerMonth === index
                          ? styles.pickerTextSelected
                          : styles.pickerText
                      }
                    >
                      {month.slice(0, 3)}
                    </ThemedText>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Actions */}
            <View style={styles.modalActions}>
              <Pressable
                onPress={() => setShowDatePicker(false)}
                style={styles.modalCancelBtn}
              >
                <ThemedText size="sm" style={styles.modalCancelText}>
                  বাতিল
                </ThemedText>
              </Pressable>
              <Pressable
                onPress={confirmDatePicker}
                style={styles.modalConfirmBtn}
              >
                <ThemedText
                  size="sm"
                  weight="bold"
                  style={styles.modalConfirmText}
                >
                  নির্বাচন করুন
                </ThemedText>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const createStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollContent: {
      paddingBottom: theme.spacing[4],
    },
    calendarCard: {
      marginHorizontal: theme.spacing[4],
      marginTop: theme.spacing[2],
      backgroundColor: theme.colors.card,
      borderRadius: theme.radius.xl,
      padding: theme.spacing[2],
      ...theme.shadows.md,
    },

    // Modal styles
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
      padding: theme.spacing[4],
    },
    modalContent: {
      backgroundColor: theme.colors.background,
      borderRadius: theme.radius.xl,
      padding: theme.spacing[4],
      width: "100%",
      maxWidth: 340,
    },
    modalTitle: {
      textAlign: "center",
      marginBottom: theme.spacing[4],
      color: theme.colors.textPrimary,
    },
    pickerSection: {
      marginBottom: theme.spacing[4],
    },
    pickerLabel: {
      color: theme.colors.textMuted,
      marginBottom: theme.spacing[2],
    },
    pickerScroll: {
      gap: theme.spacing[2],
    },
    pickerItem: {
      paddingHorizontal: theme.spacing[3],
      paddingVertical: theme.spacing[2],
      borderRadius: theme.radius.md,
      backgroundColor: theme.colors.surface,
    },
    pickerItemSelected: {
      backgroundColor: theme.colors.primary,
    },
    pickerText: {
      color: theme.colors.textPrimary,
    },
    pickerTextSelected: {
      color: "#FFFFFF",
    },
    yearNavButtons: {
      flexDirection: "row",
      justifyContent: "center",
      gap: theme.spacing[4],
      marginTop: theme.spacing[2],
    },
    yearNavBtn: {
      paddingHorizontal: theme.spacing[3],
      paddingVertical: theme.spacing[1],
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.md,
    },
    yearNavText: {
      color: theme.colors.primary,
    },
    monthGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: theme.spacing[2],
    },
    monthItem: {
      width: "30%",
      paddingVertical: theme.spacing[2],
      alignItems: "center",
      borderRadius: theme.radius.md,
      backgroundColor: theme.colors.surface,
    },
    modalActions: {
      flexDirection: "row",
      justifyContent: "flex-end",
      gap: theme.spacing[3],
      marginTop: theme.spacing[2],
    },
    modalCancelBtn: {
      paddingHorizontal: theme.spacing[4],
      paddingVertical: theme.spacing[2],
    },
    modalCancelText: {
      color: theme.colors.textMuted,
    },
    modalConfirmBtn: {
      paddingHorizontal: theme.spacing[4],
      paddingVertical: theme.spacing[2],
      backgroundColor: theme.colors.primary,
      borderRadius: theme.radius.md,
    },
    modalConfirmText: {
      color: "#FFFFFF",
    },
  });

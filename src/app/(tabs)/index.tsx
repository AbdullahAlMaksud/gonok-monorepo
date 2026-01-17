/**
 * Calendar (Home) Screen
 * Bangla Calendar with monthly grid view and On This Day section
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { useMemo, useState } from "react";
import { ScrollView, StatusBar, View, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  CalendarGrid,
  CalendarHeader,
  PanjikaSection,
  TopHeader,
} from "@/src/components/calendar";
import { OnThisDaySection } from "@/src/components/on-this-day";
import {
  BanglaDate,
  banglaMonths,
  getBanglaDate,
} from "@/src/utils/banglaDate";

export default function CalendarScreen() {
  const { styles, theme } = useStyles(stylesheet);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<BanglaDate | undefined>();

  const bDate = getBanglaDate(currentDate);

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
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={theme.colors.background}
      />

      {/* Top Header */}
      <TopHeader
        banglaMonth={banglaMonths[bDate.month]}
        banglaYear={bDate.year}
        englishMonth={currentDate.toLocaleString("default", { month: "long" })}
        englishYear={currentDate.getFullYear()}
        onTodayPress={handleToday}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Calendar Card */}
        <View style={styles.calendarCard}>
          <CalendarHeader
            banglaMonth={banglaMonths[bDate.month]}
            onPrevMonth={handlePrevMonth}
            onNextMonth={handleNextMonth}
          />

          <CalendarGrid
            days={calendarDays}
            selectedDate={selectedDate}
            onDayPress={setSelectedDate}
          />
        </View>

        {/* Panjika Section */}
        <PanjikaSection />

        {/* On This Day Section */}
        <OnThisDaySection />
      </ScrollView>
    </SafeAreaView>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  } as ViewStyle,
  scrollContent: {
    paddingBottom: theme.spacing[20],
  } as ViewStyle,
  calendarCard: {
    marginHorizontal: theme.spacing[4],
    marginTop: theme.spacing[4],
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.xl,
    padding: theme.spacing[3],
    ...theme.shadows.md,
  } as ViewStyle,
});

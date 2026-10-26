/**
 * Calendar Grid
 * 7-column grid layout for days (Saturday-first for Bangladesh)
 */
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

import { BanglaDate } from "@/src/utils/banglaDate";
import { ThemedText } from "../common/ThemedText";
import { DayCell } from "./DayCell";

interface CalendarGridProps {
  days: {
    banglaDay: number;
    englishDate: Date;
    isCurrentMonth: boolean;
    isToday: boolean;
    isHoliday?: boolean;
    weekdayIndex: number; // 0-6 (Sun-Sat)
    banglaDateObj: BanglaDate;
  }[];
  hijriData?: Record<
    string,
    { day: string; month: string; year: string; fullDate: string }
  >; // New prop
  onDayPress: (date: BanglaDate) => void;
  selectedDate?: BanglaDate;
}

// Bangladesh week starts with Saturday (শনি)
const WEEKDAYS_BANGLA = [
  "শনি",
  "রবি",
  "সোম",
  "মঙ্গল",
  "বৃহঃ",
  "বৃহু",
  "শুক্র",
];

// Map JS weekday (0=Sun) to BD weekday (0=Sat)
function jsToBDWeekday(jsWeekday: number): number {
  // JS: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
  // BD: 0=Sat, 1=Sun, 2=Mon, 3=Tue, 4=Wed, 5=Thu, 6=Fri
  return (jsWeekday + 1) % 7;
}

export function CalendarGrid({
  days,
  hijriData,
  onDayPress,
  selectedDate,
}: CalendarGridProps) {
  // Group days into weeks (Saturday-first)
  const weeks: ((typeof days)[0] | null)[][] = [];
  let currentWeek: ((typeof days)[0] | null)[] = [];

  // Add padding for first week based on BD weekday
  const firstDay = days[0];
  if (firstDay) {
    const bdWeekday = jsToBDWeekday(firstDay.weekdayIndex);
    for (let i = 0; i < bdWeekday; i++) {
      currentWeek.push(null);
    }
  }

  days.forEach((day) => {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });

  // Fill last week if needed
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }

  return (
    <View style={styles.container}>
      {/* Weekday Headers */}
      <View style={styles.weekdayHeader}>
        {WEEKDAYS_BANGLA.map((day, index) => {
          // Friday (index 6) is weekend in BD
          const isWeekend = index === 6;
          return (
            <View key={day} style={styles.weekdayCell}>
              <ThemedText
                size="sm"
                weight="medium"
                style={
                  [styles.weekdayText, isWeekend && styles.weekendText] as any
                }
              >
                {day}
              </ThemedText>
            </View>
          );
        })}
      </View>

      {/* Days Grid */}
      <View style={styles.grid}>
        {weeks.map((week, weekIndex) => (
          <View key={weekIndex} style={styles.weekRow}>
            {week.map((day, dayIndex) => (
              <View key={dayIndex} style={styles.dayContainer}>
                {day && (
                  <DayCell
                    day={day.banglaDay}
                    englishDay={day.englishDate.getDate()}
                    hijriDay={
                      hijriData?.[day.englishDate.getDate().toString()]?.day
                    } // Pass Hijri day
                    isToday={day.isToday}
                    isWeekend={jsToBDWeekday(day.weekdayIndex) === 6} // Friday
                    isSelected={
                      selectedDate &&
                      selectedDate.day === day.banglaDateObj.day &&
                      selectedDate.month === day.banglaDateObj.month &&
                      selectedDate.year === day.banglaDateObj.year
                    }
                    onPress={() => onDayPress(day.banglaDateObj)}
                  />
                )}
              </View>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
  },
  weekdayHeader: {
    flexDirection: "row",
    paddingVertical: theme.spacing[2],
    borderBottomWidth: 0,
  },
  weekdayCell: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  weekdayText: {
    color: theme.colors.textMuted,
    fontSize: 13,
  },
  weekendText: {
    color: theme.colors.weekendText,
  },
  grid: {
    paddingTop: theme.spacing[1],
  },
  weekRow: {
    flexDirection: "row",
  },
  dayContainer: {
    flex: 1,
  },
}));

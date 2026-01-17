/**
 * Bangladesh Public Holidays 2026
 * Static dataset for offline support
 */
import { Holiday } from "@/src/types/panjika";

export const bangladeshHolidays2026: Holiday[] = [
  // January
  {
    date: "2026-01-01",
    titleBangla: "নববর্ষ",
    titleEnglish: "New Year",
    type: "optional",
  },

  // February
  {
    date: "2026-02-21",
    titleBangla: "শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস",
    titleEnglish: "Language Martyrs Day",
    type: "national",
  },

  // March
  {
    date: "2026-03-17",
    titleBangla: "শেখ মুজিবুর রহমানের জন্মদিন",
    titleEnglish: "Sheikh Mujibur Rahman's Birthday",
    type: "national",
  },
  {
    date: "2026-03-26",
    titleBangla: "স্বাধীনতা দিবস",
    titleEnglish: "Independence Day",
    type: "national",
  },
  {
    date: "2026-03-29",
    titleBangla: "শব-ই-বরাত",
    titleEnglish: "Shab-e-Barat",
    type: "religious",
    isMoonDependent: true,
  },

  // April
  {
    date: "2026-04-14",
    titleBangla: "পহেলা বৈশাখ",
    titleEnglish: "Bangla New Year",
    type: "national",
  },
  {
    date: "2026-04-13",
    titleBangla: "রমজান শুরু (আনুমানিক)",
    titleEnglish: "Ramadan Begins",
    type: "religious",
    isMoonDependent: true,
  },

  // May
  {
    date: "2026-05-01",
    titleBangla: "মে দিবস",
    titleEnglish: "May Day",
    type: "national",
  },
  {
    date: "2026-05-13",
    titleBangla: "ঈদুল ফিতর (আনুমানিক)",
    titleEnglish: "Eid ul-Fitr",
    type: "religious",
    isMoonDependent: true,
  },
  {
    date: "2026-05-14",
    titleBangla: "ঈদুল ফিতর ছুটি",
    titleEnglish: "Eid ul-Fitr Holiday",
    type: "religious",
    isMoonDependent: true,
  },
  {
    date: "2026-05-26",
    titleBangla: "বুদ্ধ পূর্ণিমা",
    titleEnglish: "Buddha Purnima",
    type: "religious",
  },

  // July
  {
    date: "2026-07-20",
    titleBangla: "ঈদুল আজহা (আনুমানিক)",
    titleEnglish: "Eid ul-Adha",
    type: "religious",
    isMoonDependent: true,
  },
  {
    date: "2026-07-21",
    titleBangla: "ঈদুল আজহা ছুটি",
    titleEnglish: "Eid ul-Adha Holiday",
    type: "religious",
    isMoonDependent: true,
  },
  {
    date: "2026-07-22",
    titleBangla: "ঈদুল আজহা ছুটি",
    titleEnglish: "Eid ul-Adha Holiday",
    type: "religious",
    isMoonDependent: true,
  },

  // August
  {
    date: "2026-08-15",
    titleBangla: "জাতীয় শোক দিবস",
    titleEnglish: "National Mourning Day",
    type: "national",
  },
  {
    date: "2026-08-18",
    titleBangla: "আশুরা (আনুমানিক)",
    titleEnglish: "Ashura",
    type: "religious",
    isMoonDependent: true,
  },
  {
    date: "2026-08-22",
    titleBangla: "জন্মাষ্টমী",
    titleEnglish: "Janmashtami",
    type: "religious",
  },

  // October
  {
    date: "2026-10-17",
    titleBangla: "ঈদে মিলাদুন্নবী (আনুমানিক)",
    titleEnglish: "Eid-e-Milad-un-Nabi",
    type: "religious",
    isMoonDependent: true,
  },
  {
    date: "2026-10-23",
    titleBangla: "দুর্গাপূজা",
    titleEnglish: "Durga Puja",
    type: "religious",
  },
  {
    date: "2026-10-24",
    titleBangla: "দুর্গাপূজা ছুটি",
    titleEnglish: "Durga Puja Holiday",
    type: "religious",
  },

  // November
  {
    date: "2026-11-14",
    titleBangla: "দীপাবলি",
    titleEnglish: "Diwali",
    type: "religious",
  },

  // December
  {
    date: "2026-12-16",
    titleBangla: "বিজয় দিবস",
    titleEnglish: "Victory Day",
    type: "national",
  },
  {
    date: "2026-12-25",
    titleBangla: "বড়দিন",
    titleEnglish: "Christmas",
    type: "religious",
  },
];

// Hijri month names
export const hijriMonthsBangla: string[] = [
  "মুহাররম",
  "সফর",
  "রবিউল আউয়াল",
  "রবিউস সানি",
  "জমাদিউল আউয়াল",
  "জমাদিউস সানি",
  "রজব",
  "শাবান",
  "রমজান",
  "শাওয়াল",
  "জিলকদ",
  "জিলহজ",
];

export const hijriMonthsEnglish: string[] = [
  "Muharram",
  "Safar",
  "Rabi al-Awwal",
  "Rabi al-Thani",
  "Jumada al-Awwal",
  "Jumada al-Thani",
  "Rajab",
  "Sha'ban",
  "Ramadan",
  "Shawwal",
  "Dhul Qa'dah",
  "Dhul Hijjah",
];

// Tithi names in Bangla (15 tithis for each fortnight)
export const tithiNames: string[] = [
  "প্রতিপদ",
  "দ্বিতীয়া",
  "তৃতীয়া",
  "চতুর্থী",
  "পঞ্চমী",
  "ষষ্ঠী",
  "সপ্তমী",
  "অষ্টমী",
  "নবমী",
  "দশমী",
  "একাদশী",
  "দ্বাদশী",
  "ত্রয়োদশী",
  "চতুর্দশী",
  "পূর্ণিমা", // or অমাবস্যা
];

// Moon phase names in Bangla
export const moonPhasesBangla: Record<string, string> = {
  new_moon: "অমাবস্যা",
  waxing_crescent: "শুক্লা প্রতিপদ",
  first_quarter: "শুক্লা অষ্টমী",
  waxing_gibbous: "শুক্লা একাদশী",
  full_moon: "পূর্ণিমা",
  waning_gibbous: "কৃষ্ণা প্রতিপদ",
  last_quarter: "কৃষ্ণা অষ্টমী",
  waning_crescent: "কৃষ্ণা ত্রয়োদশী",
};

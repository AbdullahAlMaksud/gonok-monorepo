/**
 * Static Holiday Data
 * Common holidays in Bangladesh
 */

export interface Holiday {
  date: string; // MM-DD format (Gregorian)
  name: string;
  type: "public" | "observance";
}

export const holidays: Holiday[] = [
  {
    date: "02-21",
    name: "শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস",
    type: "public",
  },
  {
    date: "03-17",
    name: "জাতির জনক বঙ্গবন্ধু শেখ মুজিবুর রহমানের জন্মদিবস",
    type: "public",
  },
  { date: "03-26", name: "স্বাধীনতা ও জাতীয় দিবস", type: "public" },
  { date: "04-14", name: "পহেলা বৈশাখ", type: "public" },
  { date: "05-01", name: "মে দিবস", type: "public" },
  { date: "08-15", name: "জাতীয় শোক দিবস", type: "public" },
  { date: "12-16", name: "বিজয় দিবস", type: "public" },
  { date: "12-25", name: "বড়দিন", type: "public" },
  // Eid dates usually variable, can be added dynamically or estimated
];

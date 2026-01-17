/**
 * Power Unit Conversion Config
 * Base unit: Watt
 */
import { CategoryConfig } from "./types";

export const powerConfig: CategoryConfig = {
  id: "power",
  name: "Power",
  nameBangla: "শক্তি",
  icon: "flash-outline",
  baseUnit: "watt",
  units: [
    { id: "watt", name: "Watt", nameBangla: "ওয়াট", symbol: "W", toBase: 1 },
    {
      id: "kilowatt",
      name: "Kilowatt",
      nameBangla: "কিলোওয়াট",
      symbol: "kW",
      toBase: 1000,
    },
    {
      id: "megawatt",
      name: "Megawatt",
      nameBangla: "মেগাওয়াট",
      symbol: "MW",
      toBase: 1000000,
    },
    {
      id: "horsepower",
      name: "Horsepower",
      nameBangla: "অশ্বশক্তি",
      symbol: "hp",
      toBase: 745.7,
    },
    {
      id: "btu_hr",
      name: "BTU/hour",
      nameBangla: "বিটিইউ/ঘণ্টা",
      symbol: "BTU/h",
      toBase: 0.293071,
    },
    {
      id: "calorie_sec",
      name: "Calorie/second",
      nameBangla: "ক্যালরি/সেকেন্ড",
      symbol: "cal/s",
      toBase: 4.184,
    },
  ],
};

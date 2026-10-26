/**
 * Volume Unit Conversion Config
 * Base unit: Liter
 */
import { CategoryConfig } from "./types";

export const volumeConfig: CategoryConfig = {
  id: "volume",
  name: "Volume",
  nameBangla: "আয়তন",
  icon: "water-outline",
  baseUnit: "liter",
  units: [
    { id: "liter", name: "Liter", nameBangla: "লিটার", symbol: "L", toBase: 1 },
    {
      id: "milliliter",
      name: "Milliliter",
      nameBangla: "মিলিলিটার",
      symbol: "mL",
      toBase: 0.001,
    },
    {
      id: "cubic_meter",
      name: "Cubic Meter",
      nameBangla: "ঘন মিটার",
      symbol: "m³",
      toBase: 1000,
    },
    {
      id: "cubic_centimeter",
      name: "Cubic Centimeter",
      nameBangla: "ঘন সেন্টিমিটার",
      symbol: "cm³",
      toBase: 0.001,
    },
    {
      id: "gallon_us",
      name: "Gallon (US)",
      nameBangla: "গ্যালন (ইউএস)",
      symbol: "gal",
      toBase: 3.78541,
    },
    {
      id: "gallon_uk",
      name: "Gallon (UK)",
      nameBangla: "গ্যালন (ইউকে)",
      symbol: "gal UK",
      toBase: 4.54609,
    },
    {
      id: "quart",
      name: "Quart",
      nameBangla: "কোয়ার্ট",
      symbol: "qt",
      toBase: 0.946353,
    },
    {
      id: "pint",
      name: "Pint",
      nameBangla: "পাইন্ট",
      symbol: "pt",
      toBase: 0.473176,
    },
    { id: "cup", name: "Cup", nameBangla: "কাপ", symbol: "cup", toBase: 0.24 },
  ],
};

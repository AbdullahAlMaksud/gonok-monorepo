/**
 * Length Unit Conversion Config
 * Base unit: Meter
 */
import { CategoryConfig } from "./types";

export const lengthConfig: CategoryConfig = {
  id: "length",
  name: "Length",
  nameBangla: "দৈর্ঘ্য",
  icon: "resize-outline",
  baseUnit: "meter",
  units: [
    { id: "meter", name: "Meter", nameBangla: "মিটার", symbol: "m", toBase: 1 },
    {
      id: "kilometer",
      name: "Kilometer",
      nameBangla: "কিলোমিটার",
      symbol: "km",
      toBase: 1000,
    },
    {
      id: "centimeter",
      name: "Centimeter",
      nameBangla: "সেন্টিমিটার",
      symbol: "cm",
      toBase: 0.01,
    },
    {
      id: "millimeter",
      name: "Millimeter",
      nameBangla: "মিলিমিটার",
      symbol: "mm",
      toBase: 0.001,
    },
    {
      id: "mile",
      name: "Mile",
      nameBangla: "মাইল",
      symbol: "mi",
      toBase: 1609.344,
    },
    {
      id: "yard",
      name: "Yard",
      nameBangla: "গজ",
      symbol: "yd",
      toBase: 0.9144,
    },
    {
      id: "feet",
      name: "Feet",
      nameBangla: "ফুট",
      symbol: "ft",
      toBase: 0.3048,
    },
    {
      id: "inch",
      name: "Inch",
      nameBangla: "ইঞ্চি",
      symbol: "in",
      toBase: 0.0254,
    },
  ],
};

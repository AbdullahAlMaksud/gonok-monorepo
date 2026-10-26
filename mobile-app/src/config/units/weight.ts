/**
 * Weight Unit Conversion Config
 * Base unit: Kilogram
 */
import { CategoryConfig } from "./types";

export const weightConfig: CategoryConfig = {
  id: "weight",
  name: "Weight",
  nameBangla: "ওজন",
  icon: "barbell-outline",
  baseUnit: "kilogram",
  units: [
    {
      id: "kilogram",
      name: "Kilogram",
      nameBangla: "কিলোগ্রাম",
      symbol: "kg",
      toBase: 1,
    },
    {
      id: "gram",
      name: "Gram",
      nameBangla: "গ্রাম",
      symbol: "g",
      toBase: 0.001,
    },
    {
      id: "milligram",
      name: "Milligram",
      nameBangla: "মিলিগ্রাম",
      symbol: "mg",
      toBase: 0.000001,
    },
    {
      id: "pound",
      name: "Pound",
      nameBangla: "পাউন্ড",
      symbol: "lb",
      toBase: 0.453592,
    },
    {
      id: "ounce",
      name: "Ounce",
      nameBangla: "আউন্স",
      symbol: "oz",
      toBase: 0.0283495,
    },
    {
      id: "ton",
      name: "Metric Ton",
      nameBangla: "মেট্রিক টন",
      symbol: "t",
      toBase: 1000,
    },
    {
      id: "seer",
      name: "Seer",
      nameBangla: "সের",
      symbol: "seer",
      toBase: 0.9333,
    },
    {
      id: "maund",
      name: "Maund",
      nameBangla: "মণ",
      symbol: "maund",
      toBase: 37.3242,
    },
  ],
};

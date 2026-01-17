/**
 * Area Unit Conversion Config
 * Base unit: Square Meter
 */
import { CategoryConfig } from "./types";

export const areaConfig: CategoryConfig = {
  id: "area",
  name: "Area",
  nameBangla: "ক্ষেত্রফল",
  icon: "grid-outline",
  baseUnit: "square_meter",
  units: [
    {
      id: "square_meter",
      name: "Square Meter",
      nameBangla: "বর্গ মিটার",
      symbol: "m²",
      toBase: 1,
    },
    {
      id: "square_kilometer",
      name: "Square Kilometer",
      nameBangla: "বর্গ কিলোমিটার",
      symbol: "km²",
      toBase: 1000000,
    },
    {
      id: "square_centimeter",
      name: "Square Centimeter",
      nameBangla: "বর্গ সেন্টিমিটার",
      symbol: "cm²",
      toBase: 0.0001,
    },
    {
      id: "square_feet",
      name: "Square Feet",
      nameBangla: "বর্গ ফুট",
      symbol: "ft²",
      toBase: 0.092903,
    },
    {
      id: "square_inch",
      name: "Square Inch",
      nameBangla: "বর্গ ইঞ্চি",
      symbol: "in²",
      toBase: 0.00064516,
    },
    {
      id: "acre",
      name: "Acre",
      nameBangla: "একর",
      symbol: "ac",
      toBase: 4046.86,
    },
    {
      id: "hectare",
      name: "Hectare",
      nameBangla: "হেক্টর",
      symbol: "ha",
      toBase: 10000,
    },
    {
      id: "bigha",
      name: "Bigha",
      nameBangla: "বিঘা",
      symbol: "bigha",
      toBase: 1337.804,
    },
    {
      id: "katha",
      name: "Katha",
      nameBangla: "কাঠা",
      symbol: "katha",
      toBase: 66.89,
    },
    {
      id: "shotangsho",
      name: "Shotangsho",
      nameBangla: "শতাংশ",
      symbol: "শতাংশ",
      toBase: 40.4686,
    },
  ],
};

/**
 * Unit Conversion Utilities
 * Conversion logic and factors for various units
 */

export type UnitCategory = "length" | "weight" | "area" | "temp" | "time";

export interface Unit {
  id: string;
  name: string; // Display name (English/Bangla)
  factor: number; // Conversion factor to base unit
  base?: boolean; // Is this the base unit?
}

const lengthUnits: Unit[] = [
  { id: "m", name: "Meter", factor: 1, base: true },
  { id: "km", name: "Kilometer", factor: 1000 },
  { id: "cm", name: "Centimeter", factor: 0.01 },
  { id: "mm", name: "Millimeter", factor: 0.001 },
  { id: "in", name: "Inch", factor: 0.0254 },
  { id: "ft", name: "Foot", factor: 0.3048 },
  { id: "yd", name: "Yard", factor: 0.9144 },
  { id: "mi", name: "Mile", factor: 1609.34 },
];

const weightUnits: Unit[] = [
  { id: "kg", name: "Kilogram", factor: 1, base: true },
  { id: "g", name: "Gram", factor: 0.001 },
  { id: "mg", name: "Milligram", factor: 0.000001 },
  { id: "lb", name: "Pound", factor: 0.453592 },
  { id: "oz", name: "Ounce", factor: 0.0283495 },
  { id: "ton", name: "Ton", factor: 1000 },
];

const areaUnits: Unit[] = [
  { id: "sqm", name: "Sq Meter", factor: 1, base: true },
  { id: "sqkm", name: "Sq Kilometer", factor: 1000000 },
  { id: "sqft", name: "Sq Foot", factor: 0.092903 },
  { id: "acre", name: "Acre", factor: 4046.86 },
  { id: "hec", name: "Hectare", factor: 10000 },
  { id: "bigha", name: "Bigha (BD)", factor: 1337.8 }, // Approx 14400 sq ft or 1337 sqm depending on region. Standardizing.
  { id: "katha", name: "Katha (BD)", factor: 66.89 },
];

const tempUnits: Unit[] = [
  { id: "c", name: "Celsius", factor: 1, base: true }, // Special handling needed
  { id: "f", name: "Fahrenheit", factor: 1 },
  { id: "k", name: "Kelvin", factor: 1 },
];

export const unitsData: Record<UnitCategory, Unit[]> = {
  length: lengthUnits,
  weight: weightUnits,
  area: areaUnits,
  temp: tempUnits,
  time: [], // Todo
};

/**
 * Converts value from one unit to another
 */
export function convertUnit(
  value: number,
  fromId: string,
  toId: string,
  category: UnitCategory,
): number {
  if (category === "temp") {
    return convertTemp(value, fromId, toId);
  }

  const units = unitsData[category];
  const fromUnit = units.find((u) => u.id === fromId);
  const toUnit = units.find((u) => u.id === toId);

  if (!fromUnit || !toUnit) return 0;

  // Convert to base, then to target
  const baseValue = value * fromUnit.factor;
  return baseValue / toUnit.factor;
}

function convertTemp(value: number, fromId: string, toId: string): number {
  let celsius = value;

  // To Celsius
  if (fromId === "f") celsius = (value - 32) * (5 / 9);
  if (fromId === "k") celsius = value - 273.15;

  // From Celsius
  if (toId === "c") return celsius;
  if (toId === "f") return celsius * (9 / 5) + 32;
  if (toId === "k") return celsius + 273.15;

  return celsius;
}

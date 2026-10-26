/**
 * Unit Conversion Configuration Index
 * Exports all unit configs and conversion utilities
 */
import { areaConfig } from "./area";
import { lengthConfig } from "./length";
import { powerConfig } from "./power";
import { temperatureConfig, TemperatureUnitConfig } from "./temperature";
import { CategoryConfig } from "./types";
import { volumeConfig } from "./volume";
import { weightConfig } from "./weight";

export { temperatureConfig, TemperatureUnitConfig } from "./temperature";
export * from "./types";

// All categories
export const unitCategories = [
  lengthConfig,
  weightConfig,
  areaConfig,
  volumeConfig,
  powerConfig,
];

// Temperature is handled separately due to formula-based conversion
export { temperatureConfig as temperatureCategory };

/**
 * Convert value between units
 * @param value - Input value
 * @param fromUnit - Source unit config
 * @param toUnit - Target unit config
 */
export function convertUnit(
  value: number,
  fromUnitToBase: number,
  toUnitToBase: number,
): number {
  // Convert to base unit, then to target unit
  const baseValue = value * fromUnitToBase;
  return baseValue / toUnitToBase;
}

/**
 * Convert temperature between units
 */
export function convertTemperature(
  value: number,
  fromUnit: TemperatureUnitConfig,
  toUnit: TemperatureUnitConfig,
): number {
  const kelvin = fromUnit.toKelvin(value);
  return toUnit.fromKelvin(kelvin);
}

/**
 * Get category by ID
 */
export function getCategoryById(
  categoryId: string,
): CategoryConfig | typeof temperatureConfig | null {
  if (categoryId === "temperature") {
    return temperatureConfig;
  }
  return unitCategories.find((c) => c.id === categoryId) || null;
}

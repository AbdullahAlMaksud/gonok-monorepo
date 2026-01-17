/**
 * Unit Converter Types
 */

export interface UnitConfig {
  id: string;
  name: string;
  nameBangla: string;
  symbol: string;
  toBase: number; // Multiplier to convert to base unit
}

export interface CategoryConfig {
  id: string;
  name: string;
  nameBangla: string;
  icon: string;
  baseUnit: string;
  units: UnitConfig[];
}

// Special handling for temperature
export interface TemperatureUnit extends Omit<UnitConfig, "toBase"> {
  toBase: (value: number) => number;
  fromBase: (value: number) => number;
}

/**
 * Temperature Unit Conversion Config
 * Special formula-based conversion
 */

export interface TemperatureUnitConfig {
  id: string;
  name: string;
  nameBangla: string;
  symbol: string;
  toKelvin: (value: number) => number;
  fromKelvin: (value: number) => number;
}

export const temperatureConfig = {
  id: "temperature",
  name: "Temperature",
  nameBangla: "তাপমাত্রা",
  icon: "thermometer-outline",
  units: [
    {
      id: "celsius",
      name: "Celsius",
      nameBangla: "সেলসিয়াস",
      symbol: "°C",
      toKelvin: (c: number) => c + 273.15,
      fromKelvin: (k: number) => k - 273.15,
    },
    {
      id: "fahrenheit",
      name: "Fahrenheit",
      nameBangla: "ফারেনহাইট",
      symbol: "°F",
      toKelvin: (f: number) => (f - 32) * (5 / 9) + 273.15,
      fromKelvin: (k: number) => (k - 273.15) * (9 / 5) + 32,
    },
    {
      id: "kelvin",
      name: "Kelvin",
      nameBangla: "কেলভিন",
      symbol: "K",
      toKelvin: (k: number) => k,
      fromKelvin: (k: number) => k,
    },
  ] as TemperatureUnitConfig[],
};

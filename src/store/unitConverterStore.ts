/**
 * Unit Converter Store
 * Manages state for unit conversion
 */
import { create } from "zustand";
import { UnitCategory, convertUnit } from "../utils/unitConversion";

interface UnitConverterState {
  category: UnitCategory;
  fromUnit: string;
  toUnit: string;
  inputValue: string;
  resultValue: string;

  // Actions
  setCategory: (cat: UnitCategory) => void;
  setFromUnit: (id: string) => void;
  setToUnit: (id: string) => void;
  setInputValue: (val: string) => void;
  swapUnits: () => void;
}

export const useUnitConverterStore = create<UnitConverterState>((set, get) => ({
  category: "length",
  fromUnit: "m",
  toUnit: "km",
  inputValue: "",
  resultValue: "",

  setCategory: (cat) => set({ category: cat, inputValue: "", resultValue: "" }), // Reset on category change
  setFromUnit: (id) => updateResult({ fromUnit: id }, set, get),
  setToUnit: (id) => updateResult({ toUnit: id }, set, get),
  setInputValue: (val) => updateResult({ inputValue: val }, set, get),
  swapUnits: () => {
    const { fromUnit, toUnit } = get();
    updateResult({ fromUnit: toUnit, toUnit: fromUnit }, set, get);
  },
}));

// Helper to auto-calculate result on state change
function updateResult(
  partial: Partial<UnitConverterState>,
  set: any,
  get: () => UnitConverterState,
) {
  set(partial);
  const state = get();

  if (!state.inputValue) {
    set({ resultValue: "" });
    return;
  }

  const num = parseFloat(state.inputValue);
  if (isNaN(num)) {
    set({ resultValue: "Error" });
    return;
  }

  const result = convertUnit(num, state.fromUnit, state.toUnit, state.category);
  // Format to avoid long decimals
  set({ resultValue: parseFloat(result.toPrecision(8)).toString() });
}

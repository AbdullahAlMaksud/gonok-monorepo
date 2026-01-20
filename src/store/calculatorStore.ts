/**
 * Calculator Store
 * Manages calculator state: display value, history, operations
 */
import { create } from "zustand";
import { evaluateExpression, formatResult } from "../utils/math";

interface CalculatorState {
  display: string;
  history: string[]; // Last 5 calculations
  lastExpression?: string;
  isResult: boolean; // Is the current display a result? (auto-clear on next input)

  // Actions
  append: (val: string) => void;
  clear: () => void;
  backspace: () => void;
  calculate: () => void;
}

export const useCalculatorStore = create<CalculatorState>((set, get) => ({
  display: "",
  history: [],
  isResult: false,

  append: (val) => {
    const { display, isResult } = get();
    // Logic for new input vs appending
    if (isResult) {
      // If prev was result, if operator -> continue with result, if number -> clear and start new
      const isOperator = ["+", "-", "*", "/"].includes(val);
      if (isOperator) {
        set({ display: display + val, isResult: false });
      } else {
        set({ display: val, isResult: false });
      }
    } else {
      set({ display: display + val });
    }
  },

  clear: () => set({ display: "", isResult: false, lastExpression: "" }),

  backspace: () =>
    set((state) => ({
      display: state.display.slice(0, -1),
      isResult: false,
    })),

  calculate: () => {
    const { display, history } = get();
    if (!display) return;

    const result = evaluateExpression(display);
    const formatted = formatResult(result);

    // Add to history
    const newHistory = [`${display} = ${formatted}`, ...history].slice(0, 5);

    set({
      display: formatted,
      lastExpression: display,
      history: newHistory,
      isResult: true,
    });
  },
}));

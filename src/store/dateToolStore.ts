/**
 * Date Tool Store
 * Manages state for Date Utility tool
 */
import { create } from "zustand";

interface DateToolState {
  mode: "difference" | "add-subtract";
  startDate: Date;
  endDate: Date; // For difference mode
  daysToAdd: string; // For add/subtract mode (string input)
  operation: "add" | "subtract";

  // Actions
  setMode: (mode: "difference" | "add-subtract") => void;
  setStartDate: (date: Date) => void;
  setEndDate: (date: Date) => void;
  setDaysToAdd: (days: string) => void;
  setOperation: (op: "add" | "subtract") => void;
}

export const useDateToolStore = create<DateToolState>((set) => ({
  mode: "difference",
  startDate: new Date(),
  endDate: new Date(),
  daysToAdd: "",
  operation: "add",

  setMode: (mode) => set({ mode }),
  setStartDate: (date) => set({ startDate: date }),
  setEndDate: (date) => set({ endDate: date }),
  setDaysToAdd: (days) => set({ daysToAdd: days }),
  setOperation: (op) => set({ operation: op }),
}));

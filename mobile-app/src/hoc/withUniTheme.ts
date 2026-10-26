import { ComponentType } from "react";

import { UnistylesRuntime, withUnistyles } from "react-native-unistyles";

import { UnistylesTheme } from "@/src/lib/unistyles";

export type WithTheme<T = unknown> = T & {
  theme: UnistylesTheme;
  rt: typeof UnistylesRuntime;
};

export const withUniTheme = <T>(Component: ComponentType<WithTheme<T>>) => {
  return withUnistyles(
    Component,
    (theme, rt) => ({ theme, rt }) as unknown as Partial<WithTheme<T>>,
  );
};

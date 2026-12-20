import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Khalidha: a trusted Homs trade ledger in green and gold; sand ground, green band, gold only for the mark and what earns attention.
// Hex mirror of the RGB channels in global.css — change a token in both places.
export const palette = {
  light: {
    background: "#f7f2e6",
    foreground: "#17251f",
    card: "#eaf3ee",
    cardForeground: "#17251f",
    primary: "#0b4f3a",
    primaryForeground: "#fbf8ef",
    secondary: "#f0e4cc",
    secondaryForeground: "#17251f",
    muted: "#e2e8e1",
    mutedForeground: "#56635c",
    destructive: "#a8261e",
    destructiveForeground: "#ffffff",
    border: "#d0d9d1",
    input: "#f7f2e6",
    gold: "#c9a24b",
    goldForeground: "#17251f",
  },
  dark: {
    background: "#0c1c16",
    foreground: "#f3efe4",
    card: "#142c23",
    cardForeground: "#f3efe4",
    primary: "#2e8b6b",
    primaryForeground: "#ffffff",
    secondary: "#302c1e",
    secondaryForeground: "#f3efe4",
    muted: "#1c362c",
    mutedForeground: "#a8b8af",
    destructive: "#ff6961",
    destructiveForeground: "#17251f",
    border: "#2c463b",
    input: "#0c1c16",
    gold: "#c9a24b",
    goldForeground: "#17251f",
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};

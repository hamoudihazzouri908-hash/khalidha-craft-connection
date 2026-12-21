import { SymbolView, type AndroidSymbol, type SFSymbol } from "expo-symbols";
import type { ReactNode } from "react";
import Svg, { Path } from "react-native-svg";
import {
  type ColorValue,
  Pressable,
  type PressableProps,
  Text,
  TextInput,
  type TextInputProps,
  type TextProps,
  View,
} from "react-native";

import { DEMO_DATA } from "@/lib/data";
import { ROW } from "@/lib/rtl";
import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

const variants = {
  brand: "font-kufi text-[24px] leading-[38px] text-gold",
  title: "font-kufi text-[24px] leading-[40px] text-foreground",
  heading: "font-kufi text-[19px] leading-[32px] text-foreground",
  label: "font-kufisb text-[15px] leading-[26px] text-foreground",
  body: "font-body text-[15px] leading-[26px] text-foreground",
  small: "font-body text-[13px] leading-[22px] text-muted-foreground",
  button: "font-kufi text-[17px] leading-[28px] text-primary-foreground",
};

type TProps = TextProps & { variant?: keyof typeof variants; align?: "right" | "center" | "left" };

/** Arabic text: right-aligned, right-to-left, in the brand faces. */
export function T({ variant = "body", align = "right", className, style, ...props }: TProps) {
  return (
    <Text
      className={cn(variants[variant], className)}
      style={[{ textAlign: align, writingDirection: "rtl" }, style]}
      {...props}
    />
  );
}

const icons = {
  plumbing: ["drop", "water_drop"],
  electric: ["bolt", "bolt"],
  carpentry: ["hammer", "carpenter"],
  paint: ["paintbrush", "format_paint"],
  cooling: ["snowflake", "ac_unit"],
  support: ["headphones", "support_agent"],
  design: ["pencil", "draw"],
  code: ["chevron.left.forwardslash.chevron.right", "code"],
  marketing: ["megaphone", "campaign"],
  training: ["graduationcap", "school"],
  repair: ["iphone", "smartphone"],
  craft: ["wrench.and.screwdriver", "handyman"],
  tech: ["desktopcomputer", "desktop_windows"],
  pin: ["mappin", "location_on"],
  search: ["magnifyingglass", "search"],
  star: ["star.fill", "star"],
  verified: ["checkmark.shield", "verified_user"],
  lock: ["lock", "lock"],
  info: ["info.circle", "info"],
  check: ["checkmark", "check"],
  add: ["plus.circle", "add_circle"],
  orders: ["list.bullet", "receipt_long"],
  chart: ["chart.bar", "bar_chart"],
} as const;

export type IconName = keyof typeof icons;

export function Icon({ name, size = 22, color }: { name: IconName; size?: number; color: ColorValue }) {
  const [sf, android] = icons[name];
  return (
    <SymbolView
      {...symbolProps(sf as SFSymbol, { android: android as AndroidSymbol })}
      size={size}
      tintColor={color}
    />
  );
}

/** A chevron drawn by the app, so its direction is the same on every phone: back points right, onward points left. */
export function Chevron({ to, size = 20, color }: { to: "back" | "onward"; size?: number; color: ColorValue }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Path
        d={to === "back" ? "M7.5 4.5 13 10l-5.5 5.5" : "M12.5 4.5 7 10l5.5 5.5"}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

type ActionProps = Omit<PressableProps, "children"> & { label: string; tone?: "green" | "gold"; className?: string };

/** The full-width action: green for requesting a service, gold for sending a proposal. */
export function Action({ label, tone = "green", className, ...props }: ActionProps) {
  return (
    <Pressable
      accessibilityRole="button"
      className={cn(
        "min-h-[52px] items-center justify-center rounded-control px-inset active:opacity-80",
        tone === "green" ? "bg-primary" : "bg-gold",
        className,
      )}
      {...props}
    >
      <T variant="button" align="center" className={tone === "gold" ? "text-gold-foreground" : undefined}>
        {label}
      </T>
    </Pressable>
  );
}

type FieldProps = TextInputProps & { label: string; optional?: boolean; error?: string; hint?: string };

export function Field({ label, optional, error, hint, multiline, className, ...props }: FieldProps) {
  return (
    <View className="gap-stack">
      <T variant="label">
        {label}
        {optional ? <T variant="small"> (اختياري)</T> : null}
      </T>
      <TextInput
        accessibilityLabel={label}
        multiline={multiline}
        textAlignVertical={multiline ? "top" : "center"}
        className={cn(
          "min-h-[52px] rounded-control border-[1.5px] bg-background px-inset py-item font-body text-[15px] text-foreground placeholder:text-muted-foreground",
          multiline ? "min-h-[104px]" : undefined,
          error ? "border-destructive" : "border-border",
          className,
        )}
        style={{ textAlign: "right", writingDirection: "rtl" }}
        {...props}
      />
      {error ? (
        <T variant="small" className="text-destructive">
          {error}
        </T>
      ) : hint ? (
        <T variant="small">{hint}</T>
      ) : null}
    </View>
  );
}

export function Chip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      className={cn(
        "min-h-[44px] items-center justify-center rounded-full border-[1.5px] px-inset active:opacity-70",
        selected ? "border-primary bg-primary" : "border-border bg-background",
      )}
    >
      <T variant="label" align="center" className={selected ? "text-primary-foreground" : undefined}>
        {label}
      </T>
    </Pressable>
  );
}

/** A sand-and-gold notice box, as on the owner's board. */
export function Notice({ icon, title, children }: { icon: IconName; title?: string; children: ReactNode }) {
  const c = useThemeColors();
  return (
    <View className={cn(ROW, "gap-item rounded-card border-[1.5px] border-gold bg-secondary p-inset")}>
      <View className="pt-inline">
        <Icon name={icon} size={22} color={c.primary} />
      </View>
      <View className="flex-1 gap-inline">
        {title ? <T variant="label">{title}</T> : null}
        <T variant="small" className="text-secondary-foreground">
          {children}
        </T>
      </View>
    </View>
  );
}

/** Marks a screen that is showing example content. Renders nothing in a production build. */
export function DemoLabel() {
  if (!DEMO_DATA) return null;
  return (
    <View className="self-end rounded-full border-[1.5px] border-gold bg-secondary px-item py-inline">
      <T variant="small" className="text-secondary-foreground">
        بيانات تجريبية
      </T>
    </View>
  );
}

export function Rating({ value }: { value: number }) {
  const c = useThemeColors();
  return (
    <View
      accessibilityLabel={`التقييم ${value.toFixed(1)} من 5`}
      className="flex-row items-center gap-inline rounded-full border-[1.5px] border-gold bg-background px-item py-inline"
    >
      <Icon name="star" size={14} color={c.gold} />
      <T variant="label" className="text-[13px] leading-[22px]">
        {value.toFixed(1)}
      </T>
    </View>
  );
}

export function Verified() {
  const c = useThemeColors();
  return (
    <View className={cn(ROW, "items-center gap-inline rounded-full bg-primary px-item py-inline")}>
      <Icon name="verified" size={14} color={c.primaryForeground} />
      <T variant="label" className="text-[13px] leading-[24px] text-primary-foreground">
        موثّق
      </T>
    </View>
  );
}

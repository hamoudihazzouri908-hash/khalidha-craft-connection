import { Image } from "expo-image";
import { useRouter } from "expo-router";
import type { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { Kind } from "@/lib/data";
import { tick } from "@/lib/haptics";
import { ROW } from "@/lib/rtl";
import { actions, useStore } from "@/lib/store";
import { useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

import { useToastClearance } from "@/lib/toast-clearance";

import { Chevron, Icon, T } from "./ui";

const logo = require("../../assets/logo.png");

type ShellProps = {
  title: string;
  /** Inner screens show a back button beside the title. */
  back?: boolean;
  /** Extra content inside the green band, such as the search field. */
  band?: ReactNode;
  /** The tab that is lit in the bottom bar; none on inner screens. */
  active?: Kind;
  /** An action pinned above the bottom bar. */
  pinned?: ReactNode;
  children: ReactNode;
};

/** Every screen: the green Khalidha band on top, the content, and the «حرفي / تقني» bar at the bottom. */
export function Shell({ title, back, band, active, pinned, children }: ShellProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const c = useThemeColors();
  const orderCount = useStore((s) => s.orders.length);
  // Toasts rise above the tab bar and any pinned action.
  useToastClearance(pinned ? 136 : 68);

  const goTo = (kind: Kind) => {
    tick();
    actions.setKind(kind);
    if (!active) router.dismissTo("/browse");
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: c.background }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View className="gap-item bg-primary px-margin pb-inset" style={{ paddingTop: insets.top + 12 }}>
        <View className={cn(ROW, "items-center justify-between")}>
          <View className={cn(ROW, "items-center gap-item")}>
            <Image
              source={logo}
              accessibilityLabel="شعار خالدها"
              style={{ width: 44, height: 44, borderRadius: 22, borderWidth: 1.5, borderColor: c.gold }}
              contentFit="cover"
            />
            <T variant="brand">خالدها</T>
          </View>
          <View className={cn(ROW, "items-center gap-stack")}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={orderCount ? `طلباتي، ${orderCount}` : "طلباتي"}
              onPress={() => router.push("/orders")}
              className={cn(
                ROW,
                "min-h-[44px] min-w-[44px] items-center justify-center gap-inline rounded-full border border-primary-foreground/30 px-item active:opacity-70",
              )}
            >
              <Icon name="orders" size={18} color={c.gold} />
              {orderCount ? (
                <T variant="label" className="text-primary-foreground">
                  {orderCount}
                </T>
              ) : null}
            </Pressable>
            <View
              className={cn(
                ROW,
                "min-h-[44px] items-center gap-inline rounded-full border border-primary-foreground/30 px-inset",
              )}
            >
              <Icon name="pin" size={16} color={c.gold} />
              <T variant="label" className="text-primary-foreground">
                حمص
              </T>
            </View>
          </View>
        </View>

        <View className={cn(ROW, "items-center gap-item")}>
          {back ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="رجوع"
              onPress={() => (router.canGoBack() ? router.back() : router.replace("/browse"))}
              className="min-h-[44px] min-w-[44px] items-center justify-center rounded-control border border-primary-foreground/30 active:opacity-70"
            >
              <Chevron to="back" color={c.primaryForeground} />
            </Pressable>
          ) : null}
          <T variant="title" accessibilityRole="header" className="flex-1 text-primary-foreground">
            {title}
          </T>
        </View>
        {band}
      </View>

      <View className="flex-1">{children}</View>

      {pinned ? <View className="bg-background px-margin pb-item pt-stack">{pinned}</View> : null}

      <View
        className={cn(ROW, "gap-stack border-t border-border bg-card px-inset pt-stack")}
        style={{ paddingBottom: Math.max(insets.bottom, 8) }}
      >
        {(["craft", "tech"] as const).map((kind) => {
          const on = active === kind;
          return (
            <Pressable
              key={kind}
              accessibilityRole="tab"
              accessibilityState={{ selected: on }}
              onPress={() => goTo(kind)}
              className={cn(
                ROW,
                "min-h-[52px] flex-1 items-center justify-center gap-stack rounded-control active:opacity-70",
                on ? "bg-primary" : undefined,
              )}
            >
              <Icon name={kind} size={20} color={on ? c.primaryForeground : c.mutedForeground} />
              <T variant="button" className={on ? undefined : "text-muted-foreground"}>
                {kind === "craft" ? "حرفي" : "تقني"}
              </T>
            </Pressable>
          );
        })}
      </View>
    </KeyboardAvoidingView>
  );
}

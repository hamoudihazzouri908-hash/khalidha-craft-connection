import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView, View } from "react-native";

import { PriceLine, ProviderIdentity } from "@/components/kh/ProviderCard";
import { Shell } from "@/components/kh/Shell";
import { Action, DemoLabel, Icon, Notice, T } from "@/components/kh/ui";
import { useToast } from "@/components/ui/Toast";
import { findProvider, journey } from "@/lib/data";
import { readable } from "@/lib/layout";
import { formatOrderNumber } from "@/lib/orders";
import { arabicDigits, ltr, ROW } from "@/lib/rtl";
import { actions, useStore } from "@/lib/store";
import { space, useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

// Steps 1 and 2 are done the moment a request is registered; it then waits on step 3.
const CURRENT_STEP = 2;

export default function OrderDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const c = useThemeColors();
  const toast = useToast();
  const order = useStore((s) => s.orders.find((o) => o.id === id));
  const provider = findProvider(order?.providerId);

  if (!order || !provider) {
    return (
      <Shell title="الطلب" back>
        <View className="flex-1 items-center justify-center gap-item p-margin">
          <T variant="heading" align="center">
            هذا الطلب غير موجود
          </T>
          <Action label="طلباتي" className="self-stretch" onPress={() => router.replace("/orders")} />
        </View>
      </Shell>
    );
  }

  const cancel = () => {
    actions.removeOrder(order.id);
    toast.show({
      message: `أُلغي الطلب ${ltr(formatOrderNumber(order.number))}`,
      action: { label: "تراجع", onPress: () => actions.restoreOrder(order) },
    });
    router.dismissTo("/browse");
  };

  return (
    <Shell
      title="طلبك مسجّل"
      back
      pinned={<Action label="العودة إلى القائمة" onPress={() => router.dismissTo("/browse")} />}
    >
      <ScrollView contentContainerStyle={[readable, { padding: space.margin, gap: space.inset }]}>
        <DemoLabel />
        <View className={cn(ROW, "items-center justify-between")}>
          <T variant="title" className="text-[30px] leading-[48px] text-primary">
            {ltr(formatOrderNumber(order.number))}
          </T>
          <View className="rounded-full bg-gold px-inset py-inline">
            <T variant="label" className="text-gold-foreground">
              بانتظار القبول
            </T>
          </View>
        </View>
        <T variant="body" className="text-muted-foreground">
          هذا الرقم مرجعك للضمان والتقييم والشكوى. السعر بينكتب قبل الشغل، والضمان بعده.
        </T>

        <View className="gap-item rounded-card border-[1.5px] border-border bg-card p-inset">
          <ProviderIdentity provider={provider} />
          <View className="h-hairline bg-foreground/20" />
          <PriceLine provider={provider} />
        </View>

        <View>
          <T variant="heading">رحلة الطلب</T>
          {journey.map((step, i) => {
            const done = i < CURRENT_STEP;
            const now = i === CURRENT_STEP;
            return (
              <View key={step.title} className={cn(ROW, "gap-item py-stack")}>
                <View
                  className={cn(
                    "h-[32px] w-[32px] items-center justify-center rounded-full",
                    done ? "bg-primary" : now ? "bg-gold" : "border-[1.5px] border-border bg-background",
                  )}
                >
                  {done ? (
                    <Icon name="check" size={16} color={c.primaryForeground} />
                  ) : (
                    <T variant="label" align="center" className={now ? "text-gold-foreground" : "text-muted-foreground"}>
                      {arabicDigits(i + 1)}
                    </T>
                  )}
                </View>
                <View className="flex-1">
                  <T variant="label" className={done || now ? undefined : "text-muted-foreground"}>
                    {step.title}
                    {now ? " — الآن" : ""}
                  </T>
                  <T variant="small">{step.detail}</T>
                </View>
              </View>
            );
          })}
        </View>

        <View className="gap-stack rounded-card border-[1.5px] border-border bg-card p-inset">
          <T variant="label" className="text-muted-foreground">
            ما كتبته
          </T>
          <T variant="body">{order.description}</T>
          {order.address || order.area ? (
            <T variant="body" className="text-muted-foreground">
              {[order.area, order.address].filter(Boolean).join("، ")}
            </T>
          ) : null}
        </View>

        <Notice icon="info" title="نسخة تجريبية">
          الطلب محفوظ على هذا الهاتف، ولم يُرسل بعد إلى مقدّم الخدمة.
        </Notice>

        <Pressable
          accessibilityRole="button"
          onPress={cancel}
          className="min-h-[44px] items-center justify-center rounded-control active:bg-muted"
        >
          <T variant="label" align="center" className="text-destructive">
            إلغاء الطلب
          </T>
        </Pressable>
      </ScrollView>
    </Shell>
  );
}

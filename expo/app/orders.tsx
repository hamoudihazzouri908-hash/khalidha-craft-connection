import { useRouter } from "expo-router";
import { FlatList, Pressable, View } from "react-native";

import { Shell } from "@/components/kh/Shell";
import { Action, Chevron, DemoLabel, T } from "@/components/kh/ui";
import { findProvider } from "@/lib/data";
import { readable } from "@/lib/layout";
import { formatOrderNumber } from "@/lib/orders";
import { ltr, ROW } from "@/lib/rtl";
import { useStore } from "@/lib/store";
import { space, useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

function dayLabel(at: number): string {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const days = Math.ceil((start.getTime() - at) / 86_400_000);
  if (days <= 0) return "اليوم";
  if (days === 1) return "أمس";
  const d = new Date(at);
  return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
}

export default function Orders() {
  const router = useRouter();
  const c = useThemeColors();
  const orders = useStore((s) => s.orders);

  return (
    <Shell title="طلباتي" back>
      <FlatList
        data={orders}
        keyExtractor={(order) => order.id}
        contentContainerStyle={[readable, { padding: space.margin, gap: space.item, flexGrow: 1 }]}
        ListHeaderComponent={orders.length > 0 ? <DemoLabel /> : undefined}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center gap-item">
            <T variant="heading" align="center">
              ما عندك طلبات بعد
            </T>
            <T variant="body" align="center" className="text-muted-foreground">
              كل طلب بتسجّله بيظهر هون برقمه وحالته.
            </T>
            <Action label="اطلب خدمة" className="self-stretch" onPress={() => router.dismissTo("/browse")} />
          </View>
        }
        renderItem={({ item }) => {
          const provider = findProvider(item.providerId);
          return (
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push(`/order/${item.id}`)}
              className={cn(
                ROW,
                "items-center gap-item rounded-card border-[1.5px] border-border bg-card p-inset active:opacity-80",
              )}
            >
              <View className="flex-1">
                <T variant="heading" className="text-primary">
                  {ltr(formatOrderNumber(item.number))}
                </T>
                <T variant="label">{provider ? `${provider.name} · ${provider.trade}` : "مقدّم خدمة"}</T>
                <T variant="small">
                  {dayLabel(item.createdAt)} — بانتظار القبول
                </T>
              </View>
              <Chevron to="onward" size={18} color={c.mutedForeground} />
            </Pressable>
          );
        }}
      />
    </Shell>
  );
}

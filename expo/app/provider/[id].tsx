import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, View } from "react-native";

import { PriceLine, ProviderIdentity } from "@/components/kh/ProviderCard";
import { Shell } from "@/components/kh/Shell";
import { Action, DemoLabel, Icon, T } from "@/components/kh/ui";
import { findProvider } from "@/lib/data";
import { readable } from "@/lib/layout";
import { ROW } from "@/lib/rtl";
import { space, useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

export default function ProviderProfile() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const c = useThemeColors();
  const provider = findProvider(id);

  if (!provider) {
    return (
      <Shell title="ملف مقدم الخدمة" back>
        <View className="flex-1 items-center justify-center gap-item p-margin">
          <T variant="heading" align="center">
            هذا الملف غير موجود
          </T>
          <Action label="العودة إلى القائمة" className="self-stretch" onPress={() => router.replace("/browse")} />
        </View>
      </Shell>
    );
  }

  return (
    <Shell
      title="ملف مقدم الخدمة"
      back
      pinned={<Action label="اطلب الخدمة" onPress={() => router.push(`/order/new?provider=${provider.id}`)} />}
    >
      <ScrollView contentContainerStyle={[readable, { padding: space.margin, gap: space.item }]}>
        <DemoLabel />
        <ProviderIdentity provider={provider} large />
        <PriceLine provider={provider} />

        <T variant="heading" className="pt-inset">
          خدماته
        </T>
        {provider.services.map((service) => (
          <View
            key={service}
            className={cn(ROW, "min-h-[52px] items-center gap-item rounded-card border-[1.5px] border-border bg-card px-inset")}
          >
            <View className="h-[28px] w-[28px] items-center justify-center rounded-full bg-primary">
              <Icon name="check" size={16} color={c.primaryForeground} />
            </View>
            <T variant="label" className="flex-1 py-stack">
              {service}
            </T>
          </View>
        ))}

        <T variant="heading" className="pt-inset">
          التقييمات
        </T>
        {provider.reviews.length === 0 ? (
          <T variant="body" className="text-muted-foreground">
            لا توجد تقييمات بعد
          </T>
        ) : null}
        {provider.reviews.map((review) => (
          <View key={review.name} className="gap-inline rounded-card border-[1.5px] border-border bg-card p-inset">
            <View className={cn(ROW, "items-center justify-between")}>
              <T variant="label">{review.name}</T>
              <View className="flex-row gap-[2px]" accessibilityLabel={`${review.stars} من 5`}>
                {Array.from({ length: review.stars }, (_, i) => (
                  <Icon key={i} name="star" size={14} color={c.gold} />
                ))}
              </View>
            </View>
            <T variant="body" className="text-muted-foreground">
              {review.text}
            </T>
          </View>
        ))}
      </ScrollView>
    </Shell>
  );
}

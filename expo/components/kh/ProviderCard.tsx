import { Pressable, View } from "react-native";

import type { Provider } from "@/lib/data";
import { formatPrice } from "@/lib/orders";
import { ROW } from "@/lib/rtl";
import { useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

import { Action, Icon, Rating, T, Verified } from "./ui";

/** Name, trade and neighbourhood with the trade's symbol. Never a phone number. */
export function ProviderIdentity({ provider, large }: { provider: Provider; large?: boolean }) {
  const c = useThemeColors();
  const box = large ? 72 : 60;
  return (
    <View className={cn(ROW, "items-start gap-item")}>
      <View
        className="items-center justify-center rounded-control border-[1.5px] border-border bg-background"
        style={{ width: box, height: box }}
      >
        <Icon name={provider.icon} size={large ? 32 : 26} color={c.primary} />
      </View>
      <View className="flex-1">
        <T variant={large ? "title" : "heading"}>{provider.name}</T>
        <T variant="body" className="text-muted-foreground">
          <T variant="label" className="text-primary">
            {provider.trade}
          </T>
          {"  ▪  "}
          {provider.area}
        </T>
      </View>
      <Rating value={provider.rating} />
    </View>
  );
}

export function PriceLine({ provider }: { provider: Provider }) {
  return (
    <View className={cn(ROW, "items-center justify-between")}>
      <Verified />
      <T variant="label" className="text-[16px]">
        يبدأ من {formatPrice(provider.priceFrom)} ل.س
      </T>
    </View>
  );
}

type Props = { provider: Provider; onOpen: () => void; onOrder: () => void };

export function ProviderCard({ provider, onOpen, onOrder }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${provider.name}، ${provider.trade}، ${provider.area}`}
      onPress={onOpen}
      className={cn(
        "gap-item rounded-card p-inset active:opacity-90",
        provider.featured ? "border-2 border-gold bg-background" : "border-[1.5px] border-border bg-card",
      )}
    >
      {provider.featured ? (
        <View className={cn(ROW)}>
          <View className="rounded-full bg-gold px-item py-inline">
            <T variant="label" className="text-[13px] leading-[24px] text-gold-foreground">
              بطاقة مميزة
            </T>
          </View>
        </View>
      ) : null}
      <ProviderIdentity provider={provider} />
      <T variant="body" className="text-muted-foreground">
        {provider.summary}
      </T>
      <View className="h-hairline bg-foreground/20" />
      <PriceLine provider={provider} />
      <Action label="اطلب الخدمة" onPress={onOrder} />
    </Pressable>
  );
}

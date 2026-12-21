import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, View } from "react-native";

import { PriceLine, ProviderIdentity } from "@/components/kh/ProviderCard";
import { Shell } from "@/components/kh/Shell";
import { Action, DemoLabel, Field, T } from "@/components/kh/ui";
import { findProvider } from "@/lib/data";
import { success } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { formatOrderNumber, nextOrderNumber, type OrderErrors, type OrderInput, validateOrder } from "@/lib/orders";
import { ltr, ROW } from "@/lib/rtl";
import { actions, useStore } from "@/lib/store";
import { space } from "@/lib/theme";
import { cn } from "@/lib/utils";

const blank: OrderInput = { description: "", address: "", area: "", phone: "" };

export default function NewOrder() {
  const { provider: providerId } = useLocalSearchParams<{ provider: string }>();
  const router = useRouter();
  const provider = findProvider(providerId);
  const number = useStore((s) => nextOrderNumber(s.orders));
  const lastPhone = useStore((s) => s.orders[0]?.phone ?? "");
  const draft = useStore((s) => (providerId ? s.drafts[providerId] : undefined));
  const [errors, setErrors] = useState<OrderErrors>({});

  if (!provider) {
    return (
      <Shell title="طلب خدمة" back>
        <View className="flex-1 items-center justify-center gap-item p-margin">
          <T variant="heading" align="center">
            اختر مقدّم خدمة أولاً
          </T>
          <Action label="العودة إلى القائمة" className="self-stretch" onPress={() => router.replace("/browse")} />
        </View>
      </Shell>
    );
  }

  const remote = provider.remote ?? false;
  // What was typed is kept if the person leaves and comes back; the contact number starts from last time's.
  const form = draft ?? { ...blank, phone: lastPhone };
  const change = (patch: Partial<OrderInput>) => {
    actions.saveDraft(provider.id, { ...form, ...patch });
    const cleared = { ...errors };
    for (const key of Object.keys(patch) as (keyof OrderInput)[]) delete cleared[key];
    setErrors(cleared);
  };

  const submit = () => {
    const found = validateOrder(form, { remote });
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    const order = actions.createOrder(provider.id, form);
    success();
    router.replace(`/order/${order.id}`);
  };

  return (
    <Shell title="طلب خدمة" back pinned={<Action label="إرسال الطلب" onPress={submit} />}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[readable, { padding: space.margin, gap: space.inset }]}
      >
        <DemoLabel />
        <View className={cn(ROW, "items-center justify-between")}>
          <T variant="heading" className="text-[22px] text-primary">
            {ltr(formatOrderNumber(number))}
          </T>
          <View className="rounded-full bg-gold px-inset py-inline">
            <T variant="label" className="text-gold-foreground">
              طلب خدمة
            </T>
          </View>
        </View>

        <View className="gap-stack">
          <T variant="label" className="text-muted-foreground">
            الخدمة المختارة
          </T>
          <View className="gap-item rounded-card border-2 border-primary bg-card p-inset">
            <ProviderIdentity provider={provider} />
            <View className="h-hairline bg-foreground/20" />
            <PriceLine provider={provider} />
          </View>
        </View>

        <View>
          <T variant="heading">تفاصيل الطلب</T>
          <T variant="body" className="text-muted-foreground">
            {remote
              ? "صف المطلوب بالتفصيل وأضف رقم التواصل."
              : "صف المشكلة بالتفصيل وأضف عنوان الزيارة ورقم التواصل."}
          </T>
        </View>

        <Field
          label={remote ? "وصف المطلوب" : "وصف المشكلة"}
          placeholder={remote ? "مثال: شعار وهوية لمحل حلويات" : "مثال: تسرب ماء أسفل حوض المطبخ"}
          multiline
          value={form.description}
          onChangeText={(description) => change({ description })}
          error={errors.description}
        />
        <Field
          label="عنوان الزيارة"
          optional={remote}
          placeholder="الحي، الشارع، ورقم البناء"
          textContentType="fullStreetAddress"
          value={form.address}
          onChangeText={(address) => change({ address })}
          error={errors.address}
        />
        <Field
          label="الحي"
          optional={remote}
          placeholder="مثال: حي الإنشاءات"
          value={form.area}
          onChangeText={(area) => change({ area })}
          error={errors.area}
        />
        <Field
          label="رقم التواصل"
          placeholder="مثال: 0933 123 456"
          keyboardType="phone-pad"
          textContentType="telephoneNumber"
          autoComplete="tel"
          value={form.phone}
          onChangeText={(phone) => change({ phone })}
          error={errors.phone}
          hint="رقمك ما بينكشف لمقدّم الخدمة إلا بعد ما يقبل الطلب."
        />
      </ScrollView>
    </Shell>
  );
}

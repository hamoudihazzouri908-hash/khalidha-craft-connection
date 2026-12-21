import { useRouter } from "expo-router";
import { useMemo, useRef, useState } from "react";
import { FlatList, Pressable, ScrollView, type ScrollViewInstance, TextInput, View } from "react-native";

import { ProviderCard } from "@/components/kh/ProviderCard";
import { Shell } from "@/components/kh/Shell";
import { Action, Chevron, Chip, DemoLabel, Icon, T } from "@/components/kh/ui";
import { DEMO_DATA, listProviders, type Provider, trades } from "@/lib/data";
import { tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { arabicDigits, ROW } from "@/lib/rtl";
import { useStore } from "@/lib/store";
import { space, useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

type Row = { key: string; provider?: Provider };

function countLabel(n: number, tech: boolean): string {
  const d = arabicDigits(n);
  if (tech) {
    if (n === 0) return "لا تقنيين";
    if (n === 1) return "تقني واحد متاح";
    if (n === 2) return "تقنيان متاحان";
    return n <= 10 ? `${d} تقنيين متاحين` : `${d} تقنياً متاحاً`;
  }
  if (n === 0) return "لا نتائج";
  if (n === 1) return "نتيجة واحدة";
  if (n === 2) return "نتيجتان";
  return n <= 10 ? `${d} نتائج` : `${d} نتيجة`;
}

export default function Browse() {
  const router = useRouter();
  const c = useThemeColors();
  const kind = useStore((s) => s.kind);
  const tech = kind === "tech";
  const [query, setQuery] = useState("");
  const [trade, setTrade] = useState<Record<string, string | null>>({});
  const chips = useRef<ScrollViewInstance>(null);
  const selected = trade[kind] ?? null;

  const results = useMemo(() => listProviders(kind, selected, query), [kind, selected, query]);
  const rows = useMemo<Row[]>(() => {
    const list: Row[] = results.map((provider) => ({ key: provider.id, provider }));
    // Technicians can list their own service: the invitation sits right after the featured card.
    if (tech) list.splice(Math.min(1, list.length), 0, { key: "add-service" });
    return list;
  }, [results, tech]);

  const pick = (value: string | null) => {
    tick();
    setTrade((t) => ({ ...t, [kind]: value }));
  };

  const header = (
    <View className="gap-inset pb-item">
      <DemoLabel />
      <ScrollView
        key={kind}
        ref={chips}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        // The strip reads from the right: it opens at its right end.
        onContentSizeChange={() => chips.current?.scrollToEnd({ animated: false })}
        style={{ marginHorizontal: -space.margin }}
        contentContainerStyle={{
          flexDirection: "row-reverse",
          flexGrow: 1,
          gap: space.stack,
          paddingHorizontal: space.margin,
        }}
      >
        <Chip label="الكل" selected={!selected} onPress={() => pick(null)} />
        {trades[kind].map((name) => (
          <Chip key={name} label={name} selected={selected === name} onPress={() => pick(name)} />
        ))}
      </ScrollView>
      <View className={cn(ROW, "items-center justify-between")}>
        <T variant="heading">{tech ? "تقنيون في حمص" : "حرفيون في حمص"}</T>
        <T variant="label" className="text-primary">
          {countLabel(results.length, tech)}
        </T>
      </View>
    </View>
  );

  const footer = (
    <View className="gap-item pt-inset">
      {tech ? null : (
        <Banner
          title="اقترح حرفة"
          text="حرفة أو مهنة غير موجودة في القوائم؟ اقترحها هنا."
          onPress={() => router.push("/suggest")}
        />
      )}
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push("/owner")}
        className={cn(ROW, "min-h-[52px] items-center gap-item rounded-card px-inset active:bg-muted")}
      >
        <Icon name="chart" size={20} color={c.primary} />
        <T variant="label" className="flex-1">
          لوحة مؤشرات المالك
        </T>
        <Chevron to="onward" size={18} color={c.mutedForeground} />
      </Pressable>
      {DEMO_DATA ? (
        <T variant="small" align="center">
          الأسماء والأسعار المعروضة أمثلة تجريبية.
        </T>
      ) : null}
    </View>
  );

  // Nothing was searched or filtered: the list itself is empty, as in a production build before providers join.
  const none = !selected && !query.trim();
  const empty = none ? (
    <View className="items-center gap-item py-group">
      <T variant="heading" align="center">
        لا يوجد مقدّمو خدمة بعد
      </T>
      <T variant="body" align="center" className="text-muted-foreground">
        يظهر {tech ? "التقنيون" : "الحرفيون"} هنا عند انضمامهم إلى خالدها.
      </T>
    </View>
  ) : (
    <View className="items-center gap-item py-group">
      <T variant="heading" align="center">
        ما لقينا نتيجة مطابقة
      </T>
      <T variant="body" align="center" className="text-muted-foreground">
        جرّب كلمة ثانية أو شوف كل {tech ? "التقنيين" : "الحرفيين"}.
      </T>
      <Action
        label="اعرض الكل"
        className="self-stretch"
        onPress={() => {
          setQuery("");
          pick(null);
        }}
      />
    </View>
  );

  return (
    <Shell
      title={tech ? "قائمة التقنيين" : "قائمة الحرفيين"}
      active={kind}
      band={
        <View className={cn(ROW, "min-h-[52px] items-center gap-stack rounded-control bg-card px-inset")}>
          <Icon name="search" size={20} color={c.primary} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={tech ? "ابحث عن تقني..." : "ابحث عن حرفي..."}
            accessibilityLabel={tech ? "ابحث عن تقني" : "ابحث عن حرفي"}
            returnKeyType="search"
            className="min-h-[44px] flex-1 font-body text-[15px] text-foreground placeholder:text-muted-foreground"
            style={{ textAlign: "right", writingDirection: "rtl" }}
          />
        </View>
      }
    >
      <FlatList
        key={kind}
        data={rows}
        keyExtractor={(row) => row.key}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={header}
        ListFooterComponent={footer}
        ListEmptyComponent={results.length === 0 && !tech ? empty : undefined}
        contentContainerStyle={[readable, { padding: space.margin, gap: space.item }]}
        renderItem={({ item }) =>
          item.provider ? (
            <ProviderCard
              provider={item.provider}
              onOpen={() => router.push(`/provider/${item.provider?.id}`)}
              onOrder={() => router.push(`/order/new?provider=${item.provider?.id}`)}
            />
          ) : (
            <View className="gap-item">
              {results.length === 0 ? empty : null}
              <Banner
                title="أضف خدمتك"
                text="تقني وتريد إدراج خدمتك في خالدها؟ ابدأ من هنا."
                onPress={() => router.push("/add-service")}
              />
            </View>
          )
        }
      />
    </Shell>
  );
}

function Banner({ title, text, onPress }: { title: string; text: string; onPress: () => void }) {
  const c = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      className={cn(ROW, "items-center gap-item rounded-card bg-primary p-inset active:opacity-90")}
    >
      <View className="flex-1">
        <T variant="heading" className="text-primary-foreground">
          {title}
        </T>
        <T variant="body" className="text-primary-foreground/80">
          {text}
        </T>
      </View>
      <Icon name="add" size={28} color={c.gold} />
    </Pressable>
  );
}

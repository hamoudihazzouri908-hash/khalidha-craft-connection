import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, View } from "react-native";

import { Shell } from "@/components/kh/Shell";
import { Action, Chip, Field, Notice, T } from "@/components/kh/ui";
import { trades } from "@/lib/data";
import { success, tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { ROW } from "@/lib/rtl";
import { actions } from "@/lib/store";
import { space } from "@/lib/theme";
import { cn } from "@/lib/utils";

type Errors = { name?: string; area?: string; summary?: string };

export default function AddService() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [trade, setTrade] = useState(trades.tech[0]);
  const [area, setArea] = useState("");
  const [summary, setSummary] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const submit = () => {
    const found: Errors = {};
    if (name.trim().length < 3) found.name = "اكتب اسمك الكامل.";
    if (!area.trim()) found.area = "اكتب اسم الحي.";
    if (summary.trim().length < 10) found.summary = "اكتب سطراً عن خدمتك وخبرتك.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    actions.addListing({ name: name.trim(), trade, area: area.trim(), summary: summary.trim() });
    success();
    setSent(true);
  };

  if (sent) {
    return (
      <Shell
        title="أضف خدمتك"
        back
        pinned={<Action label="العودة إلى القائمة" onPress={() => router.dismissTo("/browse")} />}
      >
        <View className="flex-1 justify-center gap-inset p-margin">
          <T variant="title" align="center">
            سجّلنا طلب إدراج خدمتك في «{trade}»
          </T>
          <T variant="body" align="center" className="text-muted-foreground">
            ما بتظهر أي خدمة بالقائمة قبل التحقق من هوية صاحبها ومهارته.
          </T>
          <Notice icon="info" title="نسخة تجريبية">
            الطلب محفوظ على هذا الهاتف، ولم يُرسل بعد إلى الإدارة.
          </Notice>
        </View>
      </Shell>
    );
  }

  return (
    <Shell title="أضف خدمتك" back pinned={<Action tone="gold" label="إرسال طلب الإدراج" onPress={submit} />}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[readable, { padding: space.margin, gap: space.inset }]}
      >
        <T variant="body" className="text-muted-foreground">
          تقني مقيم في حمص؟ املأ بيانات خدمتك وستتواصل معك الإدارة للتوثيق قبل ظهورها في القائمة.
        </T>
        <Field
          label="الاسم الكامل"
          placeholder="اسمك كما سيظهر في بطاقتك"
          textContentType="name"
          autoComplete="name"
          value={name}
          onChangeText={(text) => {
            setName(text);
            setErrors((e) => ({ ...e, name: undefined }));
          }}
          error={errors.name}
        />
        <View className="gap-stack">
          <T variant="label">التخصص</T>
          <View className={cn(ROW, "flex-wrap gap-stack")}>
            {trades.tech.map((option) => (
              <Chip
                key={option}
                label={option}
                selected={trade === option}
                onPress={() => {
                  tick();
                  setTrade(option);
                }}
              />
            ))}
          </View>
        </View>
        <Field
          label="الحي"
          placeholder="مثال: حي الإنشاءات"
          value={area}
          onChangeText={(text) => {
            setArea(text);
            setErrors((e) => ({ ...e, area: undefined }));
          }}
          error={errors.area}
        />
        <Field
          label="وصف مختصر للخدمة"
          multiline
          placeholder="سطر أو سطران عن خدمتك وخبرتك"
          value={summary}
          onChangeText={(text) => {
            setSummary(text);
            setErrors((e) => ({ ...e, summary: undefined }));
          }}
          error={errors.summary}
        />
      </ScrollView>
    </Shell>
  );
}

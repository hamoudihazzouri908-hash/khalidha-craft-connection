import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";

import { Shell } from "@/components/kh/Shell";
import { Action, Field, Notice, T } from "@/components/kh/ui";
import { success, tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { ROW } from "@/lib/rtl";
import { actions, type Suggestion } from "@/lib/store";
import { space } from "@/lib/theme";
import { cn } from "@/lib/utils";

const roles: { value: Suggestion["role"]; label: string }[] = [
  { value: "craftsman", label: "أنا حرفي أمارسها" },
  { value: "citizen", label: "أنا مواطن أحتاجها" },
];

export default function SuggestCraft() {
  const router = useRouter();
  const [craft, setCraft] = useState("");
  const [role, setRole] = useState<Suggestion["role"]>("citizen");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState<string>();

  const submit = () => {
    if (craft.trim().length < 2) {
      setError("اكتب اسم الحرفة أو المهنة.");
      return;
    }
    actions.addSuggestion({ craft: craft.trim(), role, note: note.trim() });
    success();
    setSent(craft.trim());
  };

  if (sent) {
    return (
      <Shell
        title="اقترح حرفة"
        back
        pinned={<Action label="العودة إلى القائمة" onPress={() => router.dismissTo("/browse")} />}
      >
        <View className="flex-1 justify-center gap-inset p-margin">
          <T variant="title" align="center">
            سجّلنا اقتراحك: «{sent}»
          </T>
          <Notice icon="info" title="نسخة تجريبية">
            الاقتراح محفوظ على هذا الهاتف، ولم يُرسل بعد إلى الإدارة.
          </Notice>
        </View>
      </Shell>
    );
  }

  return (
    <Shell title="اقترح حرفة" back pinned={<Action tone="gold" label="إرسال الاقتراح" onPress={submit} />}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[readable, { padding: space.margin, gap: space.inset }]}
      >
        <T variant="body" className="text-muted-foreground">
          حرفة أو مهنة غير موجودة في القوائم؟ اقترحها هنا، وستضيفها الإدارة بعد المراجعة إن كانت مناسبة.
        </T>
        <Field
          label="اسم الحرفة / المهنة المقترحة"
          placeholder="مثال: تصليح غسالات، خياطة وتفصيل..."
          value={craft}
          onChangeText={(text) => {
            setCraft(text);
            setError(undefined);
          }}
          error={error}
        />
        <View className="gap-stack">
          <T variant="label">من أنت؟</T>
          <View className={cn(ROW, "gap-item")}>
            {roles.map((option) => {
              const on = role === option.value;
              return (
                <Pressable
                  key={option.value}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: on }}
                  onPress={() => {
                    tick();
                    setRole(option.value);
                  }}
                  className={cn(
                    "min-h-[56px] flex-1 items-center justify-center rounded-control border-[1.5px] px-stack active:opacity-70",
                    on ? "border-primary bg-primary" : "border-border bg-background",
                  )}
                >
                  <T variant="label" align="center" className={on ? "text-primary-foreground" : undefined}>
                    {option.label}
                  </T>
                </Pressable>
              );
            })}
          </View>
        </View>
        <Field
          label="ملاحظة"
          optional
          multiline
          placeholder="أي تفاصيل تساعد الإدارة: أحياء تحتاجها، أو خبرتك فيها"
          value={note}
          onChangeText={setNote}
        />
      </ScrollView>
    </Shell>
  );
}

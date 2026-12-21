import { ScrollView, View } from "react-native";

import { Shell } from "@/components/kh/Shell";
import { DemoLabel, Notice, T } from "@/components/kh/ui";
import { ownerSample } from "@/lib/data";
import { readable } from "@/lib/layout";
import { formatPrice } from "@/lib/orders";
import { ROW } from "@/lib/rtl";
import { useStore } from "@/lib/store";
import { space } from "@/lib/theme";
import { cn } from "@/lib/utils";

function Stat({ value, label, share }: { value: string; label: string; share?: number }) {
  return (
    <View className="flex-1 gap-inline rounded-card border-[1.5px] border-border bg-card p-inset">
      <T variant="title" className="text-primary">
        {value}
      </T>
      <T variant="body" className="text-muted-foreground">
        {label}
      </T>
      {share === undefined ? null : (
        <View
          accessibilityLabel={`${Math.round(share * 100)}٪`}
          className={cn(ROW, "mt-stack h-[8px] overflow-hidden rounded-full bg-foreground/10")}
        >
          <View
            className="h-full rounded-full bg-gold"
            style={{ width: `${Math.round(share * 100)}%` }}
          />
        </View>
      )}
    </View>
  );
}

export default function OwnerBoard() {
  // Requests registered on this phone count on top of the example totals (development only).
  const mine = useStore((s) => s.orders.length);
  const s = ownerSample;
  const published = (s?.published ?? 0) + mine;

  return (
    <Shell title="لوحة مؤشرات المالك" back>
      <ScrollView contentContainerStyle={[readable, { padding: space.margin, gap: space.item }]}>
        <DemoLabel />
        <T variant="body" className="text-muted-foreground">
          مؤشرات عامة عن نشاط منصة خالدها في حمص.
        </T>
        <Notice icon="lock" title="أرقام إجمالية فقط — لا محتوى طلبات ولا محادثات">
          المالك لا يطّلع على تفاصيل طلبات الناس ولا محادثاتهم ولا دخل مقدمي الخدمة؛ هذه اللوحة تعرض
          عدّادات عامة فقط.
        </Notice>
        {s ? (
          <>
            <View className={cn(ROW, "gap-item")}>
              <Stat value={formatPrice(s.users)} label="عدد المستخدمين" />
              <Stat value={formatPrice(published)} label="الطلبات المنشورة" share={1} />
            </View>
            <View className={cn(ROW, "gap-item")}>
              <Stat
                value={formatPrice(s.accepted)}
                label="الطلبات المقبولة"
                share={s.accepted / published}
              />
              <Stat
                value={formatPrice(s.completed)}
                label="الطلبات المكتملة"
                share={s.completed / published}
              />
            </View>
            <Stat value={`${s.rating} من 5`} label="متوسط التقييم" share={s.rating / 5} />
            <Notice icon="info">
              هذه أرقام تجريبية للعرض. عند ربط المنصة تُحدَّث تلقائيًا من عدّاداتها، ولا تتضمن أي بيانات
              شخصية عن المستخدمين أو مقدمي الخدمة.
            </Notice>
          </>
        ) : (
          <View className="items-center gap-item py-group">
            <T variant="heading" align="center">
              لا توجد بيانات بعد
            </T>
            <T variant="body" align="center" className="text-muted-foreground">
              تظهر المؤشرات هنا عند ربط المنصة بعدّاداتها.
            </T>
          </View>
        )}
      </ScrollView>
    </Shell>
  );
}

import { createFileRoute, redirect } from "@tanstack/react-router";
import { Inbox, Palette } from "lucide-react";

import { CategoryCard } from "@/components/site/CategoryCard";
import { PageBand } from "@/components/site/PageBand";
import { ProviderCard, ProviderCardSkeleton } from "@/components/site/ProviderCard";
import { Section } from "@/components/site/Section";
import { EmptyState, ErrorState } from "@/components/site/States";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { currentHost } from "@/lib/current-host";
import { portals } from "@/lib/portals";
import { internalPagesOpen } from "@/lib/preview-host";

const title = "نظام التصميم - خالدها";

export const Route = createFileRoute("/design-system")({
  // Internal reference: open in development and in previews, sent home on the published site.
  beforeLoad: () => {
    if (!internalPagesOpen(import.meta.env.PROD, currentHost())) throw redirect({ to: "/" });
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: "مرجع ألوان خالدها وخطوطها ومكوّنات واجهتها." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: title },
      { property: "og:description", content: "مرجع ألوان خالدها وخطوطها ومكوّنات واجهتها." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DesignSystem,
});

const swatches = [
  { name: "أخضر خالدها", className: "bg-primary" },
  { name: "ذهبي التراث", className: "bg-gold" },
  { name: "حبر داكن", className: "bg-foreground" },
  { name: "رملي دافئ", className: "bg-background" },
  { name: "أخضر فاتح", className: "bg-card" },
  { name: "رملي ثانوي", className: "bg-secondary" },
];

function DesignSystem() {
  const sample = portals.craft.categories[0];
  const owner = portals.tech.providers[0];
  return (
    <>
      <PageBand
        eyebrow="مرجع داخلي"
        title="نظام التصميم"
        lead="الألوان والخطوط والمكوّنات التي تُبنى منها كل صفحات خالدها."
        icon={<Palette />}
      />

      <Section title="الألوان">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {swatches.map((s) => (
            <li key={s.name} className="space-y-2">
              <div className={`h-20 rounded-xl border-[1.5px] border-border ${s.className}`} />
              <p className="text-sm font-medium">{s.name}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="sand" title="الخطوط">
        <div className="space-y-3">
          <p className="font-display text-4xl font-bold">عنوان بخط نوتو كوفي العربي</p>
          <p className="font-display text-2xl font-semibold">عنوان فرعي</p>
          <p className="max-w-2xl text-lg">نص بخط نوتو سانس العربي: اطلب معلّماً أو تقنياً موثّقاً في حمص.</p>
          <p className="text-sm text-muted-foreground">نص صغير للتفاصيل والملاحظات.</p>
        </div>
      </Section>

      <Section title="الأزرار والنماذج والنوافذ">
        <div className="flex flex-wrap items-center gap-3">
          <Button>اطلب الخدمة</Button>
          <Button variant="gold">أضف خدمتك</Button>
          <Button variant="outline">زر ثانوي</Button>
          <Button variant="ghost">زر هادئ</Button>
          <Button disabled>غير متاح</Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">افتح نافذة</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>نافذة حوار</DialogTitle>
                <DialogDescription>تُغلق بزر الإغلاق أو بمفتاح Esc، ويبقى التركيز داخلها.</DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
        <div className="mt-8 max-w-sm space-y-2">
          <Label htmlFor="ds-area">الحي</Label>
          <Input id="ds-area" placeholder="مثال: حي الإنشاءات" />
        </div>
      </Section>

      <Section tone="sand" title="البطاقات">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sample ? <CategoryCard category={sample} /> : null}
          {owner ? <ProviderCard provider={owner} /> : null}
          <ProviderCardSkeleton />
        </div>
      </Section>

      <Section title="الحالات">
        <div className="grid gap-5 md:grid-cols-2">
          <EmptyState icon={Inbox} title="لا طلبات بعد" text="عندما تسجّل طلباً يظهر هنا برقمه وحالته." />
          <ErrorState onRetry={() => undefined} />
        </div>
      </Section>
    </>
  );
}

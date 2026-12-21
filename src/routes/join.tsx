import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, Gift, Lock, PlusCircle } from "lucide-react";

import { PageBand } from "@/components/site/PageBand";
import { Reveal } from "@/components/site/Reveal";
import { IconBadge, Section } from "@/components/site/Section";
import { Button } from "@/components/ui/button";

const title = "أضف خدمتك - خالدها";
const description = "للحرفيين والتقنيين في حمص: إدراج أساسي مجاني دائماً، توثيق للهوية والحرفة، وطلبات مسجّلة تصلك داخل المنصة.";

export const Route = createFileRoute("/join")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Join,
});

const points = [
  {
    icon: Gift,
    title: "الإدراج الأساسي مجاني دائماً",
    text: "وتجربة المؤسسين مجانية 90 يوماً، أو حتى تصلك 3 طلبات حقيقية، أيهما أبعد.",
  },
  {
    icon: BadgeCheck,
    title: "توثيق قبل الظهور",
    text: "نوثّق هويتك وحرفتك أولاً، ثم تظهر صفحتك وعليها شارة «موثّق».",
  },
  {
    icon: Lock,
    title: "رقمك لا يُنشر",
    text: "صفحتك تعرض اسمك وحرفتك وتقييمك وصور شغلك وحيّك فقط. رقمك يظهر للزبون بعد أن تقبل طلبه وتكتب عرضك.",
  },
];

function Join() {
  return (
    <>
      <PageBand
        eyebrow="لمقدّمي الخدمة"
        title="أضف خدمتك"
        lead="معلّم أو تقني في حمص؟ مكانك محفوظ في خالدها: لا معلم بلا شغل."
        icon={<PlusCircle />}
      />
      <Section>
        <ul className="grid gap-5 md:grid-cols-3">
          {points.map((p, i) => (
            <li key={p.title}>
              <Reveal
                delay={i * 0.06}
                className="h-full space-y-3 rounded-2xl border-[1.5px] border-border bg-card p-6 shadow-card"
              >
                <IconBadge>
                  <p.icon />
                </IconBadge>
                <h2 className="text-lg">{p.title}</h2>
                <p className="text-muted-foreground">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10 space-y-4 rounded-2xl border-[1.5px] border-gold bg-secondary p-6 sm:p-8">
          <h2 className="text-xl">التسجيل يُفتح مع الحسابات</h2>
          <p className="max-w-2xl text-secondary-foreground">
            نجهّز الآن حسابات مقدّمي الخدمة. عند فتحها تسجّل من هذه الصفحة، وتختار بوابتك وقسمك، ثم يبدأ التوثيق.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/craftsmen">أقسام بوابة الحرفيين</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/technicians">أقسام بوابة التقنيين</Link>
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}

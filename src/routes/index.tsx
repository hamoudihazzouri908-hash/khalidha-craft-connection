import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, BadgeCheck, FileText, Lock, ScrollText } from "lucide-react";

import logo from "@/assets/khalidha-logo.png";
import { AblaqPattern } from "@/components/site/AblaqPattern";
import { Reveal } from "@/components/site/Reveal";
import { IconBadge, Section } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { journey, portals } from "@/lib/portals";

const title = "خالدها - حرفيو حمص وتقنيوها الموثوقون";
const description =
  "اطلب معلّماً أو تقنياً موثّقاً في حمص بطلب مسجّل برقم وسعر مكتوب قبل الشغل. لا بيت بلا معلم، ولا معلم بلا شغل.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

const promises = [
  {
    icon: Lock,
    title: "لا أرقام منشورة",
    text: "لا رقم هاتف ولا زر واتساب على أي صفحة. التواصل يبدأ بطلب مسجّل، والرقم يظهر بعد القبول فقط.",
  },
  {
    icon: FileText,
    title: "السعر مكتوب قبل الشغل",
    text: "عرض واضح قبل أن يبدأ أحد: المواد منفصلة عن الأجرة.",
  },
  {
    icon: BadgeCheck,
    title: "موثّقون فقط",
    text: "لا يظهر معلّم ولا تقني قبل توثيق هويته وحرفته.",
  },
  {
    icon: ScrollText,
    title: "ضمان مكتوب من مقدّم الخدمة",
    text: "بعد «تم الشغل» يكتب لك المعلّم أو التقني ضمانه بنفسه، ويبقى محفوظاً مع طلبك.",
  },
];

/** The three short reminders under the hero; each repeats a promise explained further down the page. */
const trust = [
  { icon: FileText, label: "سعر مكتوب قبل الشغل" },
  { icon: Lock, label: "رقمك محمي" },
  { icon: ScrollText, label: "ضمان مكتوب" },
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <AblaqPattern />
        <div className="relative container-page grid items-center gap-10 pb-12 pt-12 md:grid-cols-[minmax(0,1fr)_auto] md:pb-16 md:pt-20">
          <div className="space-y-5">
            <p className="font-display text-lg font-semibold text-gold-soft">
              خالدها - حرفيو حمص وتقنيوها الموثوقون
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl">
              لا بيت بلا معلم،
              <br />
              <span className="text-gold">ولا معلم بلا شغل</span>
            </h1>
            <p className="max-w-xl text-lg text-primary-foreground/85">
              اطلب معلّماً أو تقنياً موثّقاً في حمص. طلبك يُسجَّل برقم، والسعر يُكتب لك قبل أن يبدأ الشغل.
            </p>
          </div>
          <img
            src={logo}
            alt="شعار خالدها: سيف داخل مسنّن داخل دبوس موقع"
            width={224}
            height={224}
            fetchPriority="high"
            className="mx-auto hidden size-56 rounded-full border-2 border-gold object-cover md:block"
          />
        </div>
      </section>

      <section aria-label="لماذا خالدها" className="border-b border-border bg-secondary">
        <ul className="container-page grid grid-cols-3 gap-2 py-2.5 sm:gap-4 sm:py-4">
          {trust.map((t, i) => (
            <li key={t.label}>
              <Reveal
                lift
                delay={i * 0.06}
                className="flex h-full flex-col items-center gap-1.5 text-center sm:flex-row sm:justify-center sm:gap-3 sm:text-start"
              >
                <IconBadge className="size-9 [&>svg]:size-4.5">
                  <t.icon />
                </IconBadge>
                <span className="font-display text-xs leading-snug font-semibold sm:text-sm md:text-base">
                  {t.label}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="portals-title" className="container-page pt-10 md:pt-14">
        <h2 id="portals-title" className="mb-8 text-2xl md:text-3xl">
          ماذا تحتاج؟
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {[portals.craft, portals.tech].map((p, i) => (
            <Reveal key={p.key} lift delay={i * 0.06} className="h-full">
              <Link
                to={p.path}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border-[1.5px] border-gold bg-background shadow-card transition-shadow duration-300 hover:shadow-raised"
              >
                <div className="aspect-16/9 overflow-hidden bg-muted">
                  <img
                    src={p.photo}
                    alt={p.photoAlt}
                    width={1200}
                    height={800}
                    className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
                  <div className="flex items-center gap-4">
                    <IconBadge className="size-14 [&>svg]:size-7">
                      <p.icon />
                    </IconBadge>
                    <h2 className="text-2xl">{p.title}</h2>
                  </div>
                  <p className="text-muted-foreground">{p.lead}</p>
                  <ul className="flex flex-wrap gap-2">
                    {p.categories.map((c) => (
                      <li
                        key={c.name}
                        className="rounded-full bg-card px-3 py-1 text-sm font-medium"
                      >
                        {c.name}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-2 pt-2 font-display font-bold text-primary">
                    ادخل {p.title}
                    <ArrowLeft className="size-5 transition-transform duration-300 motion-safe:group-hover:-translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Section title="كيف يمشي الطلب؟" lead="ست خطوات، كلها داخل خالدها.">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {journey.map((s, i) => (
            <li key={s.title}>
              <Reveal
                delay={(i % 3) * 0.06}
                className="flex h-full gap-4 rounded-2xl border-[1.5px] border-border bg-card p-5 shadow-card"
              >
                <IconBadge className="font-display text-lg font-bold">{i + 1}</IconBadge>
                <div className="min-w-0">
                  <h3 className="text-lg">{s.title}</h3>
                  <p className="text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="sand" title="ليش تثق بخالدها؟">
        <ul className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {promises.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={(i % 2) * 0.06} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <p.icon className="mt-1 size-7 text-primary" />
                <div>
                  <h3 className="text-xl">{p.title}</h3>
                  <p className="text-secondary-foreground/85">{p.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Reveal className="flex flex-col items-start gap-5 rounded-2xl bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-10">
          <div className="space-y-2">
            <h2 className="text-2xl text-gold md:text-3xl">معلّم أو تقني في حمص؟</h2>
            <p className="max-w-xl text-primary-foreground/85">
              الإدراج الأساسي مجاني دائماً. وثّق هويتك وحرفتك، ودَع الطلبات المسجّلة تصلك.
            </p>
          </div>
          <Button asChild variant="gold" size="lg" className="shrink-0">
            <Link to="/join">أضف خدمتك</Link>
          </Button>
        </Reveal>
      </Section>
    </>
  );
}

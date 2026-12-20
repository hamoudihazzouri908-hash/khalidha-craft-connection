import { Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Portal } from "@/lib/portals";

import { CategoryCard } from "./CategoryCard";
import { PageBand } from "./PageBand";
import { ProviderCard, type ProviderCardData } from "./ProviderCard";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { EmptyState } from "./States";

/** One portal's entrance: its own band, its own categories, and where its verified providers will be listed. */
export function PortalPage({
  portal,
  preview,
  previewTitle,
  previewLead,
}: {
  portal: Portal;
  preview: ProviderCardData;
  previewTitle: string;
  previewLead: string;
}) {
  const Icon = portal.icon;
  return (
    <>
      <PageBand
        eyebrow={portal.tab}
        title={portal.title}
        lead={portal.lead}
        icon={<Icon />}
        photo={{ src: portal.photo, alt: portal.photoAlt }}
      />

      <Section title={`أقسام ${portal.title}`}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portal.categories.map((c, i) => (
            <li key={c.name}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <CategoryCard category={c} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="sand" title={previewTitle} lead={previewLead}>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
          <Reveal>
            <ProviderCard provider={preview} />
          </Reveal>
          <Reveal delay={0.08}>
            <EmptyState
              icon={ShieldCheck}
              title="نوثّق أول دفعة الآن"
              text={`لا يظهر أحد في ${portal.title} قبل توثيق هويته وحرفته. تُفتح هنا قائمة الموثّقين فور اكتمال التوثيق.`}
              action={
                <Button asChild>
                  <Link to="/join">أنت {portal.tab}؟ أضف خدمتك</Link>
                </Button>
              }
            />
          </Reveal>
        </div>
      </Section>
    </>
  );
}

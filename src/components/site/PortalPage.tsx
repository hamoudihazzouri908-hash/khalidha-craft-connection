import { Link } from "@tanstack/react-router";
import { UserPlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Portal } from "@/lib/portals";

import { CategoryCard, OtherServiceCard } from "./CategoryCard";
import { PageBand } from "./PageBand";
import { ProviderCard } from "./ProviderCard";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { CategoryEmpty, EmptyState } from "./States";

const joinButton = (
  <Button asChild variant="gold">
    <Link to="/join">أضف خدمتك</Link>
  </Button>
);

/** One portal's entrance: its own band, its suggested services, and its providers with an invitation to join. */
export function PortalPage({ portal }: { portal: Portal }) {
  const Icon = portal.icon;
  const hasProviders = portal.providers.length > 0;
  return (
    <>
      <PageBand
        eyebrow={portal.tab}
        title={portal.title}
        lead={portal.lead}
        icon={<Icon />}
        photo={{ src: portal.photo, alt: portal.photoAlt }}
      />

      <Section
        title="اقتراحات مبدئية"
        lead="هذه الخدمات اقتراحات للبداية فقط، وليست قائمة مغلقة: مقدّم الخدمة حرّ أن يختار منها أو يسمّي خدمته بنفسه."
      >
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portal.categories.map((c, i) => (
            <li key={c.name}>
              <Reveal lift delay={(i % 3) * 0.06} className="h-full">
                <CategoryCard
                  category={c}
                  {...(hasProviders
                    ? {}
                    : {
                        footer: <CategoryEmpty text={portal.categoryInvite} action={joinButton} />,
                      })}
                />
              </Reveal>
            </li>
          ))}
          <li>
            <Reveal lift delay={(portal.categories.length % 3) * 0.06} className="h-full">
              <OtherServiceCard />
            </Reveal>
          </li>
        </ul>
      </Section>

      {hasProviders ? (
        <Section tone="sand" title={portal.providersTitle}>
          <ul className="mb-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {portal.providers.map((p) => (
              <li key={p.name}>
                <Reveal className="h-full">
                  <ProviderCard provider={p} />
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={0.08}>
            <EmptyState icon={UserPlus} title={portal.providersInvite} action={joinButton} />
          </Reveal>
        </Section>
      ) : null}
    </>
  );
}

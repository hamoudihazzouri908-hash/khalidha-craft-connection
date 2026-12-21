import { BadgeCheck, MapPin, Star } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import type { Provider } from "@/lib/portals";

const price = (n: number) => new Intl.NumberFormat("en-US").format(Math.round(n));

/**
 * A craftsman's or technician's public card: name, service, rating, neighbourhood and starting price.
 * Only the name is required; every other part is left out when the provider has no value for it.
 * It never carries a phone number or a direct-contact button; the only action is «اطلب الخدمة».
 */
export function ProviderCard({ provider, action }: { provider: Provider; action?: ReactNode }) {
  const p = provider;
  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl border-[1.5px] border-border bg-background p-5 shadow-card transition-shadow duration-300 hover:shadow-raised">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4">
        <span
          aria-hidden
          className="flex size-14 items-center justify-center rounded-full bg-primary font-display text-2xl font-bold text-gold"
        >
          {p.name.trim().charAt(0)}
        </span>
        <div className="min-w-0">
          <h3 className="truncate text-lg">{p.name}</h3>
          {p.category ? <p className="text-sm font-medium text-primary">{p.category}</p> : null}
        </div>
        {p.rating !== undefined ? (
          <span
            aria-label={`التقييم ${p.rating.toFixed(1)} من 5`}
            className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-gold px-2.5 py-0.5 font-display text-sm font-semibold"
          >
            <Star className="size-3.5 fill-gold text-gold" />
            {p.rating.toFixed(1)}
          </span>
        ) : null}
      </div>

      {p.summary ? <p className="text-muted-foreground">{p.summary}</p> : null}

      {p.verified || p.area ? (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          {p.verified ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-0.5 font-display font-semibold text-primary-foreground">
              <BadgeCheck className="size-4" />
              موثّق
            </span>
          ) : null}
          {p.area ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-card px-3 py-0.5">
              <MapPin className="size-4 text-primary" />
              {p.area}
            </span>
          ) : null}
        </div>
      ) : null}

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        {p.priceFrom !== undefined ? (
          <p className="text-sm text-muted-foreground">
            يبدأ من{" "}
            <span className="font-display text-base font-bold text-foreground">
              {price(p.priceFrom)}
            </span>{" "}
            ل.س
          </p>
        ) : (
          <span />
        )}
        {action ?? <Button disabled>اطلب الخدمة</Button>}
      </div>
    </article>
  );
}

/** The card's shape while providers load. */
export function ProviderCardSkeleton() {
  return (
    <div
      aria-hidden
      className="flex flex-col gap-4 rounded-2xl border-[1.5px] border-border bg-background p-5"
    >
      <div className="flex items-center gap-4">
        <Skeleton className="size-14 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-4 w-1/3" />
        </div>
      </div>
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-4/5" />
      <div className="flex items-center justify-between border-t border-border pt-4">
        <Skeleton className="h-5 w-28" />
        <Skeleton className="h-11 w-28" />
      </div>
    </div>
  );
}

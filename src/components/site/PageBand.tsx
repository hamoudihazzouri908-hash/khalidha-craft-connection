import type { ReactNode } from "react";

import { AblaqPattern } from "./AblaqPattern";

/** The green band that opens every inner page, with an optional photograph beside it on wide screens. */
export function PageBand({
  eyebrow,
  title,
  lead,
  icon,
  photo,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  icon?: ReactNode;
  photo?: { src: string; alt: string };
}) {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <AblaqPattern />
      <div className="relative container-page grid items-center gap-8 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_26rem]">
        <div className="flex flex-col gap-4">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/60 px-4 py-1 font-display text-sm font-semibold text-gold-soft [&>svg]:size-4">
            {icon}
            {eyebrow}
          </p>
          <h1 className="text-3xl md:text-5xl">{title}</h1>
          <p className="max-w-2xl text-lg text-primary-foreground/85">{lead}</p>
        </div>
        {photo ? (
          <img
            src={photo.src}
            alt={photo.alt}
            width={1200}
            height={800}
            fetchPriority="high"
            className="aspect-3/2 w-full rounded-2xl border-[1.5px] border-gold/60 object-cover"
          />
        ) : null}
      </div>
    </section>
  );
}

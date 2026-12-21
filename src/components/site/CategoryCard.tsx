import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import type { ReactNode } from "react";

import type { Category } from "@/lib/portals";

import { IconBadge } from "./Section";

const shell =
  "group flex h-full flex-col overflow-hidden rounded-2xl border-[1.5px] border-border bg-background shadow-card transition-shadow duration-300 hover:shadow-raised";

/** A suggested service: its photograph, icon, name and what it covers, with an optional footer such as an invitation. */
export function CategoryCard({ category, footer }: { category: Category; footer?: ReactNode }) {
  return (
    <article className={shell}>
      <div className="aspect-4/3 overflow-hidden bg-muted">
        <img
          src={category.photo}
          alt={category.photoAlt}
          loading="lazy"
          width={960}
          height={720}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="relative flex flex-1 flex-col gap-1 p-5 pt-8">
        <IconBadge className="absolute -top-6 start-5 border-[3px] border-background">
          <category.icon />
        </IconBadge>
        <h3 className="text-lg">{category.name}</h3>
        <p className="text-sm text-muted-foreground">{category.summary}</p>
        {footer ? <div className="mt-auto pt-4">{footer}</div> : null}
      </div>
    </article>
  );
}

/** The last card in every list of suggested services: a provider whose service is not listed adds it. */
export function OtherServiceCard() {
  return (
    <Link
      to="/join"
      className={`${shell} border-dashed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold`}
    >
      <div className="flex aspect-4/3 items-center justify-center bg-secondary">
        <span className="flex size-20 items-center justify-center rounded-full border-2 border-dashed border-gold text-primary transition-transform duration-300 group-hover:scale-105">
          <Plus className="size-9" />
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-5">
        <h3 className="text-lg">خدمة أخرى</h3>
        <p className="text-sm text-muted-foreground">ما لقيت خدمتك؟ أضفها بنفسك</p>
      </div>
    </Link>
  );
}

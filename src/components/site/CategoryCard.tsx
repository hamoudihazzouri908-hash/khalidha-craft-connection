import type { Category } from "@/lib/portals";

import { IconBadge } from "./Section";

/** A service category: its photograph, icon, name and what it covers. */
export function CategoryCard({ category }: { category: Category }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border-[1.5px] border-border bg-background shadow-card transition-shadow duration-300 hover:shadow-raised">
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
      </div>
    </article>
  );
}

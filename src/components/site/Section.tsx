import { motion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

/** One page section: the shared width and spacing, an optional heading and lead. */
export function Section({
  title,
  lead,
  tone = "plain",
  className,
  children,
}: {
  title?: string;
  lead?: string;
  tone?: "plain" | "sand";
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={cn(tone === "sand" ? "bg-secondary" : undefined, className)}>
      <div className="container-page section-y">
        {title ? (
          <Reveal className="mb-8 max-w-2xl space-y-2">
            <h2 className="text-2xl md:text-3xl">{title}</h2>
            {lead ? <p className="text-muted-foreground">{lead}</p> : null}
          </Reveal>
        ) : null}
        {children}
      </div>
    </section>
  );
}

/**
 * A round icon holder in the brand green; gold icon on dark, used for categories, steps and features.
 * Inside a `Reveal` with `lift` it grows slightly while the card is under the pointer.
 */
export function IconBadge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.span
      variants={{ hover: { scale: 1.08, transition: { duration: 0.2, ease: "easeOut" } } }}
      className={cn(
        "flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-gold [&>svg]:size-6",
        className,
      )}
    >
      {children}
    </motion.span>
  );
}

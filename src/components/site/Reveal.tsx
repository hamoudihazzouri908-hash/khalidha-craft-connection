import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/**
 * A restrained entrance: content fades up a few pixels the first time it scrolls into view.
 * With `lift` it also rises slightly under the pointer, and any IconBadge inside it grows a touch.
 */
export function Reveal({
  children,
  delay = 0,
  lift = false,
  className,
}: {
  children: ReactNode;
  delay?: number;
  lift?: boolean;
  className?: string;
}) {
  // Reduced motion: no lift under the pointer at all, and the entrance keeps only its fade.
  const reduce = useReducedMotion();
  return (
    <motion.div
      {...(className ? { className } : {})}
      variants={{
        hidden: { opacity: 0, y: 14 },
        shown: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut", delay } },
        hover: { y: -4, transition: { duration: 0.2, ease: "easeOut" } },
      }}
      initial="hidden"
      whileInView="shown"
      {...(lift && !reduce ? { whileHover: "hover" } : {})}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </motion.div>
  );
}

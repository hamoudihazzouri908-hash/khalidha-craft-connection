import { RefreshCw, TriangleAlert, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";

/** Shown where a list has nothing yet: says why, and offers the next step. */
export function EmptyState({
  icon: Icon,
  title,
  text,
  action,
}: {
  icon: LucideIcon;
  title: string;
  text?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border-[1.5px] border-dashed border-border bg-card/60 px-6 py-12 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-secondary text-primary">
        <Icon className="size-7" />
      </span>
      <div className="max-w-md space-y-1">
        <h3 className="text-xl">{title}</h3>
        {text ? <p className="text-muted-foreground">{text}</p> : null}
      </div>
      {action}
    </div>
  );
}

/** The compact empty state inside a suggested service with no provider yet: one line and the join button. */
export function CategoryEmpty({ text, action }: { text: string; action: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3 border-t border-dashed border-border pt-4">
      <p className="font-display text-sm font-semibold text-primary">{text}</p>
      {action}
    </div>
  );
}

/** Shown when something failed to load: plain words and a way to try again. */
export function ErrorState({
  title = "ما انفتحت الصفحة",
  text = "صار خطأ من عندنا. جرّب مرة ثانية بعد لحظة.",
  onRetry,
}: {
  title?: string;
  text?: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-4 rounded-2xl border-[1.5px] border-destructive/40 bg-background px-6 py-12 text-center"
    >
      <span className="flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <TriangleAlert className="size-7" />
      </span>
      <div className="max-w-md space-y-1">
        <h3 className="text-xl">{title}</h3>
        <p className="text-muted-foreground">{text}</p>
      </div>
      {onRetry ? (
        <Button onClick={onRetry}>
          <RefreshCw />
          جرّب مرة ثانية
        </Button>
      ) : null}
    </div>
  );
}

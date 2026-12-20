import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import logo from "@/assets/khalidha-logo.png";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/craftsmen", label: "بوابة الحرفيين" },
  { to: "/technicians", label: "بوابة التقنيين" },
] as const;

const linkClass =
  "rounded-md px-3 py-2 font-display text-[15px] font-semibold text-primary-foreground/85 transition-colors duration-200 hover:bg-primary-foreground/10 hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-gold";
const activeClass = "bg-primary-foreground/10 text-gold";

export function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link to="/" {...(onNavigate ? { onClick: onNavigate } : {})} className="flex shrink-0 items-center gap-3">
      <img
        src={logo}
        alt="شعار خالدها"
        width={44}
        height={44}
        className="size-11 rounded-full border-[1.5px] border-gold object-cover"
      />
      <span className="font-display text-2xl font-bold text-gold">خالدها</span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-gold/30 bg-primary">
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <Brand />

        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={linkClass}
              activeProps={{ className: activeClass }}
              activeOptions={{ exact: true }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="gold" className="hidden sm:inline-flex">
            <Link to="/join">أضف خدمتك</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="القائمة"
              className="inline-flex size-11 items-center justify-center rounded-md border border-primary-foreground/30 text-primary-foreground lg:hidden"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72 border-gold/30 bg-primary p-6 text-primary-foreground">
              <SheetTitle className="font-display text-xl text-gold">خالدها</SheetTitle>
              <SheetDescription className="text-primary-foreground/75">حرفيو حمص وتقنيوها الموثوقون</SheetDescription>
              <nav aria-label="قائمة الموبايل" className="mt-6 flex flex-col gap-1">
                {links.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className={`${linkClass} min-h-11 text-start`}
                    activeProps={{ className: activeClass }}
                    activeOptions={{ exact: true }}
                  >
                    {l.label}
                  </Link>
                ))}
                <Button asChild variant="gold" size="lg" className="mt-4">
                  <Link to="/join" onClick={() => setOpen(false)}>
                    أضف خدمتك
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

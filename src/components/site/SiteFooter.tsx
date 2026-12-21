import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-gold/30 bg-primary-deep text-primary-foreground">
      <div className="container-page grid gap-8 py-10 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="space-y-2">
          <p className="font-display text-xl font-bold text-gold">خالدها</p>
          <p className="text-primary-foreground/80">حرفيو حمص وتقنيوها الموثوقون</p>
          <p className="font-display font-semibold">لا بيت بلا معلم، ولا معلم بلا شغل</p>
        </div>
        <nav aria-label="البوابات" className="flex flex-col gap-1">
          <p className="font-display font-bold text-gold-soft">البوابات</p>
          <Link to="/craftsmen" className="inline-flex min-h-11 items-center text-primary-foreground/85 hover:text-primary-foreground">
            بوابة الحرفيين
          </Link>
          <Link to="/technicians" className="inline-flex min-h-11 items-center text-primary-foreground/85 hover:text-primary-foreground">
            بوابة التقنيين
          </Link>
        </nav>
        <nav aria-label="لمقدّمي الخدمة" className="flex flex-col gap-1">
          <p className="font-display font-bold text-gold-soft">لمقدّمي الخدمة</p>
          <Link to="/join" className="inline-flex min-h-11 items-center text-primary-foreground/85 hover:text-primary-foreground">
            أضف خدمتك
          </Link>
          <p className="flex min-h-11 items-center gap-2 text-primary-foreground/80">
            <MapPin className="size-4 shrink-0 text-gold" />
            حمص
          </p>
        </nav>
      </div>
    </footer>
  );
}

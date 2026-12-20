import { createFileRoute } from "@tanstack/react-router";

import { PortalPage } from "@/components/site/PortalPage";
import { portals } from "@/lib/portals";

const title = "بوابة الحرفيين - خالدها";
const description = "معلّمو حمص الموثّقون: سباكة، كهرباء، نجارة، دهان وتكييف، بطلب مسجّل وسعر مكتوب قبل الشغل.";

export const Route = createFileRoute("/craftsmen")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Craftsmen,
});

function Craftsmen() {
  return (
    <PortalPage
      portal={portals.craft}
      previewTitle="هكذا تظهر بطاقة المعلّم"
      previewLead="الاسم، الحرفة، التقييم، الحي والسعر الذي يبدأ منه. بلا رقم هاتف: التواصل يبدأ بزر «اطلب الخدمة»."
      preview={{
        label: "مثال توضيحي",
        name: "أحمد العلي",
        trade: "سباكة",
        area: "حي الإنشاءات",
        summary: "إصلاح التسربات وتركيب الأدوات الصحية",
        rating: 4.9,
        priceFrom: 75000,
        verified: true,
      }}
    />
  );
}

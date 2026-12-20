import { createFileRoute } from "@tanstack/react-router";

import { PortalPage } from "@/components/site/PortalPage";
import { portals } from "@/lib/portals";

const title = "بوابة التقنيين - خالدها";
const description = "تقنيو حمص: تصميم ومونتاج، برمجة، دعم تقني وصيانة، تسويق إلكتروني وتدريب حاسوب، بطلب مسجّل وسعر مكتوب.";

export const Route = createFileRoute("/technicians")({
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
  component: Technicians,
});

function Technicians() {
  return (
    <PortalPage
      portal={portals.tech}
      previewTitle="المسؤول التقني للبوابة"
      previewLead="وأي تقني في حمص يستطيع أن يعرض خدمته في هذه البوابة بعد التوثيق."
      preview={{
        label: "المسؤول التقني",
        name: "حمودي - محمد عبد المجيد الحزوري",
        trade: "تدريب حاسوب ودعم تقني",
        area: "حمص",
        summary: "مدرّب حاسوب (ICDL) ودعم تقني في حمص.",
      }}
    />
  );
}

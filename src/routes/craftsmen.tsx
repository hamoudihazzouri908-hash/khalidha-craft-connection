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
  return <PortalPage portal={portals.craft} />;
}

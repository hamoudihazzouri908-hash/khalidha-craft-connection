import { createFileRoute } from "@tanstack/react-router";
import { PlusCircle } from "lucide-react";

import { PageBand } from "@/components/site/PageBand";

const title = "أضف خدمتك - خالدها";
const description = "للحرفيين والتقنيين في حمص: أضف خدمتك في خالدها. التسجيل يفتح قريباً.";

export const Route = createFileRoute("/join")({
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
  component: Join,
});

function Join() {
  return (
    <>
      <PageBand
        eyebrow="لمقدّمي الخدمة"
        title="أضف خدمتك"
        lead="معلّم أو تقني في حمص؟ مكانك محفوظ في خالدها: لا معلم بلا شغل."
        icon={<PlusCircle />}
      />
      {/* The registration form goes here. Pricing and platform rules are explained inside sign-up, never on this page. */}
      <section className="container-page section-y">
        <p className="text-center text-muted-foreground">التسجيل يفتح قريباً</p>
      </section>
    </>
  );
}

import {
  Code,
  Droplets,
  GraduationCap,
  Hammer,
  Headset,
  Megaphone,
  Monitor,
  PaintRoller,
  Palette,
  Snowflake,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

import catCode from "@/assets/photos/cat-code.jpg";
import catCarpentry from "@/assets/photos/cat-carpentry.jpg";
import catCooling from "@/assets/photos/cat-cooling.jpg";
import catDesign from "@/assets/photos/cat-design.jpg";
import catElectric from "@/assets/photos/cat-electric.jpg";
import catMarketing from "@/assets/photos/cat-marketing.jpg";
import catPaint from "@/assets/photos/cat-paint.jpg";
import catPlumbing from "@/assets/photos/cat-plumbing.jpg";
import catSupport from "@/assets/photos/cat-support.jpg";
import catTraining from "@/assets/photos/cat-training.jpg";
import portalCraft from "@/assets/photos/portal-craft.jpg";
import portalTech from "@/assets/photos/portal-tech.jpg";

export type PortalKey = "craft" | "tech";

export type Category = { name: string; summary: string; icon: LucideIcon; photo: string; photoAlt: string };

/** A provider's public card. Only the name is required; the card shows just the fields that are filled in. */
export type Provider = {
  name: string;
  /** One of the portal's suggested services, or a service the provider named. */
  category?: string;
  area?: string;
  summary?: string;
  rating?: number;
  /** Starting price in Syrian pounds. */
  priceFrom?: number;
  verified?: boolean;
};

export type Portal = {
  key: PortalKey;
  path: "/craftsmen" | "/technicians";
  /** The short word from the phone app's two tabs. */
  tab: string;
  title: string;
  lead: string;
  icon: LucideIcon;
  photo: string;
  photoAlt: string;
  /** Starting suggestions only: a provider may pick one or name a service of their own. */
  categories: Category[];
  /** To list another provider, add an object here. */
  providers: Provider[];
  providersTitle: string;
  /** The invitation under the providers list. */
  providersInvite: string;
  /** The invitation inside each suggested service while the portal has no providers. */
  categoryInvite: string;
};

// The two portals, their suggested services and their providers. Providers come from the database in a later phase.
export const portals: Record<PortalKey, Portal> = {
  craft: {
    key: "craft",
    path: "/craftsmen",
    tab: "حرفي",
    title: "بوابة الحرفيين",
    lead: "معلّمو حمص الموثّقون لشغل البيت: من تسريب الماء إلى دهان الغرفة، بطلب مسجّل وسعر مكتوب قبل الشغل.",
    icon: Wrench,
    photo: portalCraft,
    photoAlt: "يدا معلّم يشدّ وصلة نحاسية تحت مغسلة",
    providers: [],
    providersTitle: "المعلّمون في خالدها",
    providersInvite: "كن من أوائل المعلّمين في خالدها",
    categoryInvite: "كن أول معلّم في هذه الحرفة بخالدها",
    categories: [
      {
        name: "سباكة",
        summary: "إصلاح التسربات، تمديدات الماء والصرف، تركيب الأدوات الصحية",
        icon: Droplets,
        photo: catPlumbing,
        photoAlt: "تركيب حنفية مطبخ",
      },
      {
        name: "كهرباء",
        summary: "تمديدات، لوحات، إنارة وإصلاح الأعطال",
        icon: Zap,
        photo: catElectric,
        photoAlt: "صيانة لوحة كهرباء منزلية",
      },
      {
        name: "نجارة",
        summary: "أبواب، خزائن، مطابخ وتصليح الأثاث",
        icon: Hammer,
        photo: catCarpentry,
        photoAlt: "نجّار يسحج لوح خشب",
      },
      {
        name: "دهان",
        summary: "دهان الجدران والأسقف، معجون وديكور",
        icon: PaintRoller,
        photo: catPaint,
        photoAlt: "دهان جدار بالرول",
      },
      {
        name: "تكييف وتبريد",
        summary: "تركيب المكيفات وصيانتها، برادات وغسالات",
        icon: Snowflake,
        photo: catCooling,
        photoAlt: "صيانة مكيّف جداري",
      },
    ],
  },
  tech: {
    key: "tech",
    path: "/technicians",
    tab: "تقني",
    title: "بوابة التقنيين",
    lead: "تقنيو حمص لشغل الحاسوب والموبايل والإنترنت: تصميم، برمجة، دعم وتدريب، وكثير منه يُنجز عن بُعد.",
    icon: Monitor,
    photo: portalTech,
    photoAlt: "تقني يعمل على حاسوب محمول وبجانبه حاسوب مفتوح للصيانة",
    providers: [{ name: "محمد الحزوري" }],
    providersTitle: "التقنيون في خالدها",
    providersInvite: "كن من أوائل التقنيين في خالدها",
    categoryInvite: "كن أول تقني في هذه الخدمة بخالدها",
    categories: [
      {
        name: "تصميم ومونتاج",
        summary: "شعارات، منشورات، مونتاج فيديو",
        icon: Palette,
        photo: catDesign,
        photoAlt: "مصمّم يرسم على لوح رسم رقمي",
      },
      {
        name: "برمجة",
        summary: "مواقع، تطبيقات وأنظمة للمحلات والشركات",
        icon: Code,
        photo: catCode,
        photoAlt: "كتابة برنامج على حاسوب محمول",
      },
      {
        name: "دعم تقني وصيانة",
        summary: "صيانة الحواسيب، الشبكات وتنصيب البرامج",
        icon: Headset,
        photo: catSupport,
        photoAlt: "صيانة حاسوب محمول مفتوح",
      },
      {
        name: "تسويق إلكتروني",
        summary: "إدارة الصفحات والإعلانات",
        icon: Megaphone,
        photo: catMarketing,
        photoAlt: "تصوير منتجات محل بالموبايل",
      },
      {
        name: "تدريب حاسوب",
        summary: "دورات ICDL وتدريب فردي على الحاسوب",
        icon: GraduationCap,
        photo: catTraining,
        photoAlt: "قاعة تدريب على الحاسوب",
      },
    ],
  },
};

/** The six steps every request goes through, in order. */
export const journey: { title: string; text: string }[] = [
  { title: "الطلب", text: "تختار المعلّم أو التقني وتضغط «اطلب الخدمة»." },
  { title: "التسجيل", text: "يُسجَّل طلبك برقم خاص به، مثل KH-1042#." },
  { title: "القبول والعرض", text: "يقبل مقدّم الخدمة ويكتب سعره: المواد منفصلة عن الأجرة." },
  { title: "انكشاف الرقم", text: "بعد القبول فقط يظهر رقم كل طرف للآخر." },
  { title: "التنفيذ", text: "يتم الشغل على السعر المكتوب." },
  { title: "الإغلاق", text: "تضغط «تم الشغل»، تقيّم، ويكتب لك مقدّم الخدمة ضمانه." },
];

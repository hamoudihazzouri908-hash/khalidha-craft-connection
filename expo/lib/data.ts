// A public profile never carries a phone number or a direct-contact button: name, trade, rating,
// work and neighbourhood only.

/**
 * The single switch for example content. Every invented provider, review and total below is exposed
 * only while this is true (development). A production build has no providers, no reviews and no totals.
 */
export const DEMO_DATA = __DEV__;

export type Kind = "craft" | "tech";

export type IconKey =
  | "plumbing"
  | "electric"
  | "carpentry"
  | "paint"
  | "cooling"
  | "support"
  | "design"
  | "code"
  | "marketing"
  | "training"
  | "repair";

export type Review = { name: string; stars: number; text: string };

export type Provider = {
  id: string;
  kind: Kind;
  name: string;
  trade: string;
  area: string;
  rating: number;
  priceFrom: number;
  summary: string;
  services: string[];
  reviews: Review[];
  icon: IconKey;
  featured?: boolean;
  /** Usually done remotely, so no visit address is needed. */
  remote?: boolean;
};

export const trades: Record<Kind, string[]> = {
  craft: ["سباكة", "كهرباء", "نجارة", "دهان", "تكييف وتبريد"],
  tech: ["تصميم ومونتاج", "برمجة", "دعم تقني وصيانة", "تسويق إلكتروني", "تدريب حاسوب"],
};

// DEV-ONLY DEMO DATA: invented names, ratings, prices and reviews. Never a real person or a real review.
const demoProviders: Provider[] = [
  {
    id: "ahmad-ali",
    kind: "craft",
    name: "أحمد العلي",
    trade: "سباكة",
    area: "حي الإنشاءات",
    rating: 4.9,
    priceFrom: 75000,
    summary: "إصلاح التسربات وتركيب الأدوات الصحية",
    services: ["إصلاح التسربات", "تركيب الأدوات الصحية", "تمديدات المياه والصرف الصحي"],
    reviews: [
      { name: "أبو محمد", stars: 5, text: "شغل نظيف والتزم بالموعد، حلّ مشكلة التسرب من أول زيارة." },
      { name: "أم سامر", stars: 5, text: "تعامل راقٍ والسعر واضح من البداية، بلا أي إضافات مفاجئة." },
    ],
    icon: "plumbing",
  },
  {
    id: "mahmoud-hasan",
    kind: "craft",
    name: "محمود الحسن",
    trade: "كهرباء",
    area: "حي الوعر",
    rating: 4.8,
    priceFrom: 85000,
    summary: "صيانة التمديدات وتركيب وحدات الإنارة",
    services: ["صيانة التمديدات الكهربائية", "تركيب وحدات الإنارة", "فحص القواطع ولوحات الكهرباء"],
    reviews: [
      { name: "أبو خالد", stars: 5, text: "عرف العطل بسرعة وكتب السعر قبل ما يبلش." },
      { name: "هبة", stars: 4, text: "شغل مرتب، تأخر ربع ساعة بس خبّرني قبل." },
    ],
    icon: "electric",
  },
  {
    id: "khaled-najjar",
    kind: "craft",
    name: "خالد النجار",
    trade: "نجارة",
    area: "حي الغوطة",
    rating: 4.7,
    priceFrom: 120000,
    summary: "تفصيل خزائن وأبواب وصيانة الأثاث الخشبي",
    services: ["تفصيل خزائن ومطابخ", "تركيب وصيانة الأبواب", "ترميم الأثاث الخشبي"],
    reviews: [
      { name: "أبو يزن", stars: 5, text: "فصّل خزانة على القياس بالضبط، والتسليم بوقته." },
      { name: "ريم", stars: 4, text: "شغله متقن والمواد محسوبة لحالها عن الأجرة." },
    ],
    icon: "carpentry",
  },
  {
    id: "samer-dahhan",
    kind: "craft",
    name: "سامر الأحمد",
    trade: "دهان",
    area: "حي الخالدية",
    rating: 4.8,
    priceFrom: 90000,
    summary: "دهان داخلي وخارجي ومعالجة الرطوبة",
    services: ["دهان الغرف والصالونات", "معالجة الرطوبة والتشققات", "ديكورات وورق جدران"],
    reviews: [
      { name: "أم علي", stars: 5, text: "غطّى الأثاث ونضّف وراه، والبيت رجع جديد." },
      { name: "فراس", stars: 5, text: "نصحني باللون المناسب وما زاد عليّ شي." },
    ],
    icon: "paint",
  },
  {
    id: "yaser-takyif",
    kind: "craft",
    name: "ياسر درويش",
    trade: "تكييف وتبريد",
    area: "حي عكرمة",
    rating: 4.6,
    priceFrom: 100000,
    summary: "تركيب وصيانة المكيفات والبرادات",
    services: ["تركيب المكيفات", "تعبئة الغاز والتنظيف", "صيانة البرادات والغسالات"],
    reviews: [
      { name: "أبو ليث", stars: 5, text: "إجا بنفس اليوم بعز الشوب وصلّح المكيف." },
      { name: "سلمى", stars: 4, text: "شرحلي العطل وكلفته قبل ما يفك أي قطعة." },
    ],
    icon: "cooling",
  },
  {
    id: "demo-tech",
    kind: "tech",
    name: "مقدّم خدمة تجريبي",
    trade: "دعم تقني وصيانة",
    area: "جميع أحياء حمص",
    rating: 4.8,
    priceFrom: 50000,
    summary: "جاهز لتلبية طلبات الدعم التقني مباشرة: صيانة الحواسيب والشبكات، وحل الأعطال التقنية في المنزل أو المكتب.",
    services: ["صيانة الحواسيب والشبكات", "تدريب حاسوب وICDL", "دعم فني في المنزل أو المكتب"],
    reviews: [
      { name: "أبو كرم", stars: 5, text: "رجّعلي اللابتوب يشتغل ونقل ملفاتي كلها بأمان." },
      { name: "لينا", stars: 5, text: "درّبني عالحاسوب من الصفر بصبر وطولة بال." },
    ],
    icon: "support",
    featured: true,
  },
  {
    id: "rana-abdullah",
    kind: "tech",
    name: "رنا عبد الله",
    trade: "تصميم ومونتاج",
    area: "حي الحميدية",
    rating: 4.9,
    priceFrom: 60000,
    summary: "تصميم الهويات والشعارات ومنشورات التواصل، ومونتاج فيديو",
    services: ["تصميم شعار وهوية", "منشورات تواصل اجتماعي", "مونتاج فيديو قصير"],
    reviews: [
      { name: "محل الأمانة", stars: 5, text: "صمّمت لافتة المحل والمنشورات بذوق عالي." },
      { name: "عمر", stars: 5, text: "التعديلات كانت سريعة والسعر متل ما اتفقنا." },
    ],
    icon: "design",
    remote: true,
  },
  {
    id: "omar-code",
    kind: "tech",
    name: "عمر السباعي",
    trade: "برمجة",
    area: "حي الإنشاءات",
    rating: 4.8,
    priceFrom: 250000,
    summary: "برمجة مواقع وتطبيقات للمحلات والشركات الصغيرة",
    services: ["موقع تعريفي للمحل", "متجر إلكتروني بسيط", "صيانة وتحديث المواقع"],
    reviews: [
      { name: "مكتبة النور", stars: 5, text: "عمل موقع بسيط وواضح وعلّمنا كيف نحدّثه." },
      { name: "جود", stars: 4, text: "ملتزم بالمدة والشرح مكتوب خطوة بخطوة." },
    ],
    icon: "code",
    remote: true,
  },
  {
    id: "nour-marketing",
    kind: "tech",
    name: "نور الأتاسي",
    trade: "تسويق إلكتروني",
    area: "حي الوعر",
    rating: 4.7,
    priceFrom: 80000,
    summary: "إدارة صفحات التواصل وحملات إعلانية للمحلات",
    services: ["إدارة صفحة فيسبوك وإنستغرام", "حملة إعلانية ممولة", "خطة محتوى شهرية"],
    reviews: [
      { name: "حلويات السلام", stars: 5, text: "زاد التفاعل عالصفحة من أول شهر." },
      { name: "باسل", stars: 4, text: "تقارير واضحة عن كل حملة." },
    ],
    icon: "marketing",
    remote: true,
  },
  {
    id: "majd-repair",
    kind: "tech",
    name: "مجد طليمات",
    trade: "دعم تقني وصيانة",
    area: "حي الغوطة",
    rating: 4.7,
    priceFrom: 45000,
    summary: "صيانة موبايلات وحواسيب وتركيب كاميرات وشبكات",
    services: ["صيانة موبايلات", "تركيب كاميرات مراقبة", "تمديد شبكات الإنترنت"],
    reviews: [
      { name: "أبو فادي", stars: 5, text: "ركّب الكاميرات وربطها عالموبايل بنفس اليوم." },
      { name: "رغد", stars: 4, text: "بدّل الشاشة وعطاني ضمان مكتوب." },
    ],
    icon: "repair",
  },
  {
    id: "dima-training",
    kind: "tech",
    name: "ديمة الخطيب",
    trade: "تدريب حاسوب",
    area: "حي الخالدية",
    rating: 4.9,
    priceFrom: 40000,
    summary: "دروس حاسوب وICDL للطلاب والموظفين، حضورياً أو عن بُعد",
    services: ["دورة ICDL كاملة", "وورد وإكسل للمبتدئين", "جلسات فردية عن بُعد"],
    reviews: [
      { name: "آلاء", stars: 5, text: "نجحت بالICDL من أول مرة بفضل شرحها." },
      { name: "أبو ماهر", stars: 5, text: "علّمتني الإكسل لشغل المحل بطريقة سهلة." },
    ],
    icon: "training",
    remote: true,
  },
];

/** Empty in a production build. */
export const providers: Provider[] = DEMO_DATA ? demoProviders : [];

export function findProvider(id: string | undefined): Provider | undefined {
  return providers.find((p) => p.id === id);
}

/** Featured first, then by rating. */
export function listProviders(kind: Kind, trade: string | null, query: string): Provider[] {
  const q = query.trim();
  return providers
    .filter((p) => p.kind === kind)
    .filter((p) => !trade || p.trade === trade)
    .filter((p) => !q || [p.name, p.trade, p.area, p.summary, ...p.services].some((t) => t.includes(q)))
    .sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false) || b.rating - a.rating);
}

/** The six steps every request goes through. */
export const journey = [
  { title: "الطلب", detail: "اخترت مقدّم الخدمة وضغطت «اطلب الخدمة»." },
  { title: "التسجيل", detail: "سُجّل طلبك برقم فيه الخدمة والحي والتفاصيل." },
  { title: "القبول والعرض", detail: "مقدّم الخدمة يقبل داخل التطبيق ويكتب عرضه وسعره." },
  { title: "انكشاف الرقم", detail: "عند القبول فقط يظهر الرقمان للطرفين." },
  { title: "التنفيذ", detail: "تُنفَّذ الخدمة عندك أو عن بُعد بحسب نوعها." },
  { title: "الإغلاق", detail: "يُغلق الطلب بزر «تم الشغل» مع التقييم والضمان المكتوب." },
];

export type OwnerTotals = { users: number; published: number; accepted: number; completed: number; rating: number };

// DEV-ONLY DEMO DATA: invented totals for the owner's board.
const demoTotals: OwnerTotals = { users: 1248, published: 386, accepted: 312, completed: 274, rating: 4.8 };

/** Null in a production build: the board then shows «لا توجد بيانات بعد». */
export const ownerSample: OwnerTotals | null = DEMO_DATA ? demoTotals : null;

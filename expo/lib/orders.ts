// Request rules: every request gets a registered number, and a phone number is collected
// privately so it can be revealed to the provider only after they accept inside the app.

export const FIRST_ORDER_NUMBER = 1042;

export type OrderInput = {
  description: string;
  address: string;
  area: string;
  phone: string;
};

export type OrderErrors = Partial<Record<keyof OrderInput, string>>;

/** The next registered number: one above the highest so far, starting at 1042. */
export function nextOrderNumber(existing: readonly { number: number }[]): number {
  return existing.reduce((max, o) => Math.max(max, o.number), FIRST_ORDER_NUMBER - 1) + 1;
}

/** 1042 → "#KH-1042" */
export function formatOrderNumber(n: number): string {
  return `#KH-${n}`;
}

/** 75000 → "75,000" */
export function formatPrice(amount: number): string {
  return String(Math.round(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/** Keeps the digits of a phone number however it was typed (spaces, dashes, +, Arabic-Indic digits). */
export function normalizePhone(raw: string): string {
  return raw
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/\D/g, "");
}

export function isValidPhone(raw: string): boolean {
  const digits = normalizePhone(raw);
  return digits.length >= 9 && digits.length <= 13;
}

/** What is missing from a request. A remote service needs no visit address or neighbourhood. */
export function validateOrder(input: OrderInput, options: { remote: boolean }): OrderErrors {
  const errors: OrderErrors = {};
  if (input.description.trim().length < 5) errors.description = "اكتب وصفاً قصيراً للمطلوب.";
  if (!options.remote) {
    if (!input.address.trim()) errors.address = "اكتب عنوان الزيارة.";
    if (!input.area.trim()) errors.area = "اكتب اسم الحي.";
  }
  if (!isValidPhone(input.phone)) errors.phone = "اكتب رقم موبايل صحيح، مثال: 0933 123 456";
  return errors;
}

/** The ready message that opens any move to WhatsApp after acceptance; it always carries the request number. */
export function whatsappOpening(n: number): string {
  return `طلب خالدها رقم ${formatOrderNumber(n)} - تم قبول طلبك، وهذا تواصلنا لتنفيذه.`;
}

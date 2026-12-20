import { I18nManager } from "react-native";

// The app is Arabic and reads right-to-left on every phone, whatever the phone's language.
// A row that starts at the right edge: the first child sits rightmost.
export const ROW = I18nManager.isRTL ? "flex-row" : "flex-row-reverse";

const eastern = "٠١٢٣٤٥٦٧٨٩";

/** 5 → "٥": counts beside Arabic words are set in Arabic-Indic digits. */
export function arabicDigits(n: number): string {
  return String(n).replace(/\d/g, (d) => eastern[Number(d)]);
}

/** Keeps a Latin code such as "#KH-1042" in its own order inside Arabic text. */
export function ltr(text: string): string {
  return `\u200E${text}\u200E`;
}

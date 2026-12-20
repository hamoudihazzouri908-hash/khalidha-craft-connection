import { expect, test } from "bun:test";

import {
  formatOrderNumber,
  formatPrice,
  isValidPhone,
  nextOrderNumber,
  normalizePhone,
  validateOrder,
  whatsappOpening,
} from "./orders";

test("the first request is registered as #KH-1042 and numbers only go up", () => {
  expect(formatOrderNumber(nextOrderNumber([]))).toBe("#KH-1042");
  expect(nextOrderNumber([{ number: 1042 }, { number: 1045 }])).toBe(1046);
});

test("prices are written with thousands separators", () => {
  expect(formatPrice(75000)).toBe("75,000");
  expect(formatPrice(900)).toBe("900");
});

test("a phone number is accepted the way people type it", () => {
  expect(normalizePhone("+963 933-123 456")).toBe("963933123456");
  expect(normalizePhone("٠٩٣٣١٢٣٤٥٦")).toBe("0933123456");
  expect(isValidPhone("0933 123 456")).toBe(true);
  expect(isValidPhone("12345")).toBe(false);
});

test("a home visit needs an address and neighbourhood; a remote service does not", () => {
  const input = { description: "تسرب ماء أسفل حوض المطبخ", address: "", area: "", phone: "0933123456" };
  expect(Object.keys(validateOrder(input, { remote: false })).sort()).toEqual(["address", "area"]);
  expect(validateOrder(input, { remote: true })).toEqual({});
});

test("a request without a description or contact number is refused", () => {
  const errors = validateOrder({ description: "", address: "x", area: "y", phone: "" }, { remote: false });
  expect(errors.description).toBeDefined();
  expect(errors.phone).toBeDefined();
});

test("the WhatsApp opening message carries the request number", () => {
  expect(whatsappOpening(1042)).toContain("#KH-1042");
});

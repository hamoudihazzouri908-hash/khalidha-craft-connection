import { expect, test } from "bun:test";

test("a production build exposes no example providers, reviews or totals", async () => {
  (globalThis as { __DEV__?: boolean }).__DEV__ = false;
  const data = await import("./data");
  expect(data.DEMO_DATA).toBe(false);
  expect(data.providers).toEqual([]);
  expect(data.listProviders("craft", null, "")).toEqual([]);
  expect(data.listProviders("tech", null, "")).toEqual([]);
  expect(data.findProvider("demo-tech")).toBeUndefined();
  expect(data.ownerSample).toBeNull();
});

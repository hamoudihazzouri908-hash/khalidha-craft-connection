import { describe, expect, it } from "vitest";

import { internalPagesOpen, isPreviewHost } from "@/lib/preview-host";

const id = "42fe3e70-70c2-42e0-b4a9-df67090f54eb";

describe("internal pages", () => {
  it("are closed on the published site and on custom domains", () => {
    for (const host of ["khalidha-craft-connection.lovable.app", `project--${id}.lovable.app`, "khalidha.com", "id-preview--x.evil.com"]) {
      expect(internalPagesOpen(true, host)).toBe(false);
    }
  });

  it("stay open in development and in previews", () => {
    expect(internalPagesOpen(false, "localhost")).toBe(true);
    for (const host of [
      `id-preview--${id}.lovable.app`,
      `id-preview-6--${id}.lovable.app`,
      "preview--khalidha-craft-connection.lovable.app",
      `project--${id}-dev.lovable.app`,
      `${id}.lovableproject.com`,
    ]) {
      expect(isPreviewHost(host)).toBe(true);
      expect(internalPagesOpen(true, host)).toBe(true);
    }
  });
});

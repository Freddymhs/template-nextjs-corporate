import { describe, it, expect } from "vitest";
import { createMetadata } from "../metadata";
import { SITE_NAME, SITE_DESCRIPTION } from "@/constants/site";

describe("createMetadata", () => {
  it("returns site name as title when no title is provided", () => {
    const meta = createMetadata();
    expect(meta.title).toBe(SITE_NAME);
  });

  it("formats title as 'Page | SiteName' when title is provided", () => {
    const meta = createMetadata({ title: "Servicios" });
    expect(meta.title).toBe(`Servicios | ${SITE_NAME}`);
  });

  it("uses default description when none is provided", () => {
    const meta = createMetadata();
    expect(meta.description).toBe(SITE_DESCRIPTION);
  });

  it("uses provided description", () => {
    const meta = createMetadata({ description: "Custom description" });
    expect(meta.description).toBe("Custom description");
  });

  it("openGraph title matches page title", () => {
    const meta = createMetadata({ title: "Nosotros" });
    const og = meta.openGraph as { title?: string };
    expect(og?.title).toBe(`Nosotros | ${SITE_NAME}`);
  });

  it("sets locale to es_AR", () => {
    const meta = createMetadata();
    const og = meta.openGraph as { locale?: string };
    expect(og?.locale).toBe("es_AR");
  });
});

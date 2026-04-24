import { describe, it, expect } from "vitest";
import { SITE_NAME, SITE_URL, CONTACT_EMAIL, NAV_LINKS, FOOTER_LINKS, STATS } from "../site";

describe("site constants", () => {
  it("SITE_NAME is a non-empty string", () => {
    expect(typeof SITE_NAME).toBe("string");
    expect(SITE_NAME.length).toBeGreaterThan(0);
  });

  it("SITE_URL is a valid https URL", () => {
    expect(SITE_URL).toMatch(/^https:\/\//);
  });

  it("CONTACT_EMAIL contains @", () => {
    expect(CONTACT_EMAIL).toContain("@");
  });

  it("NAV_LINKS has at least 4 entries all with href and label", () => {
    expect(NAV_LINKS.length).toBeGreaterThanOrEqual(4);
    for (const link of NAV_LINKS) {
      expect(link.href).toMatch(/^\//);
      expect(link.label.length).toBeGreaterThan(0);
    }
  });

  it("FOOTER_LINKS sections have non-empty links", () => {
    for (const section of FOOTER_LINKS) {
      expect(section.section.length).toBeGreaterThan(0);
      expect(section.links.length).toBeGreaterThan(0);
    }
  });

  it("STATS has 4 entries with value and label", () => {
    expect(STATS.length).toBe(4);
    for (const stat of STATS) {
      expect(stat.value.length).toBeGreaterThan(0);
      expect(stat.label.length).toBeGreaterThan(0);
    }
  });
});

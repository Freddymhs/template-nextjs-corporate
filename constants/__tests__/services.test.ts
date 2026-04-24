import { describe, it, expect } from "vitest";
import { SERVICES } from "../services";

describe("services constants", () => {
  it("has at least 3 services", () => {
    expect(SERVICES.length).toBeGreaterThanOrEqual(3);
  });

  it("every service has required fields", () => {
    for (const service of SERVICES) {
      expect(service.id.length).toBeGreaterThan(0);
      expect(service.icon.length).toBeGreaterThan(0);
      expect(service.title.length).toBeGreaterThan(0);
      expect(service.description.length).toBeGreaterThan(0);
      expect(Array.isArray(service.features)).toBe(true);
      expect(service.features.length).toBeGreaterThan(0);
    }
  });

  it("service ids are unique", () => {
    const ids = SERVICES.map((s) => s.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });
});

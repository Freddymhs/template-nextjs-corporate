import { describe, it, expect } from "vitest";
import { PRICING_PLANS } from "../pricing";

describe("pricing constants", () => {
  it("has exactly 3 plans", () => {
    expect(PRICING_PLANS.length).toBe(3);
  });

  it("every plan has required fields", () => {
    for (const plan of PRICING_PLANS) {
      expect(plan.id.length).toBeGreaterThan(0);
      expect(plan.name.length).toBeGreaterThan(0);
      expect(plan.price.length).toBeGreaterThan(0);
      expect(plan.description.length).toBeGreaterThan(0);
      expect(plan.cta.length).toBeGreaterThan(0);
      expect(Array.isArray(plan.features)).toBe(true);
      expect(plan.features.length).toBeGreaterThan(0);
      expect(typeof plan.highlighted).toBe("boolean");
    }
  });

  it("exactly one plan is highlighted", () => {
    const highlighted = PRICING_PLANS.filter((p) => p.highlighted);
    expect(highlighted.length).toBe(1);
  });

  it("plan ids are unique", () => {
    const ids = PRICING_PLANS.map((p) => p.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });
});

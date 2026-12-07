import { describe, expect, it } from "vitest";
import { hasConfiguredGuestPrice } from "./tripPricing";

describe("guest price availability", () => {
  it("only treats positive configured prices as bookable", () => {
    expect(hasConfiguredGuestPrice(25)).toBe(true);
    expect(hasConfiguredGuestPrice(0)).toBe(false);
    expect(hasConfiguredGuestPrice(-1)).toBe(false);
    expect(hasConfiguredGuestPrice(null)).toBe(false);
    expect(hasConfiguredGuestPrice(undefined)).toBe(false);
  });
});

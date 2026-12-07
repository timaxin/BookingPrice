import { describe, expect, it } from "vitest";
import { calculateBookingPrice } from "./calculateBookingPrice";

describe("calculateBookingPrice", () => {
  it("calculates the base price", () => {
    const price = calculateBookingPrice({
      hours: 2,
      isMember: false,
    });

    expect(price).toBe(100);
  });

  it("applies the member discount", () => {
    const price = calculateBookingPrice({
      hours: 2,
      isMember: true,
    });

    expect(price).toBe(90);
  });

  it("applies the promo discount", () => {
    const price = calculateBookingPrice({
      hours: 2,
      isMember: false,
      promoCode: "WELCOME10",
    });

    expect(price).toBe(90);
  });

  it("applies both discounts sequentially", () => {
    const price = calculateBookingPrice({
      hours: 2,
      isMember: true,
      promoCode: "WELCOME10",
    });

    expect(price).toBe(81);
  });

  it("accepts a one-hour booking", () => {
    const price = calculateBookingPrice({
      hours: 1,
      isMember: false,
    });

    expect(price).toBe(50);
  });

  it("rejects durations shorter than one hour", () => {
    expect(() =>
      calculateBookingPrice({
        hours: 0.5,
        isMember: false,
      }),
    ).toThrow("Booking duration must be at least 1 hour.");
  });

  it("rejects non-finite durations", () => {
    for (const hours of [NaN, Infinity, -Infinity]) {
      expect(() =>
        calculateBookingPrice({
          hours,
          isMember: false,
        }),
      ).toThrow("Booking duration must be at least 1 hour.");
    }
  });

  it("rejects unknown promo codes", () => {
    expect(() =>
      calculateBookingPrice({
        hours: 2,
        isMember: false,
        promoCode: "SALE20",
      }),
    ).toThrow("Invalid promo code.");
  });
});
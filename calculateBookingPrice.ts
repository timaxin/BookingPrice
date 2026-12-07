export interface CalculateBookingPriceInput {
  hours: number;
  isMember: boolean;
  promoCode?: string;
}

const BASE_HOURLY_RATE = 50;
const MEMBER_DISCOUNT = 0.1;
const PROMO_DISCOUNT = 0.1;

export function calculateBookingPrice({
  hours,
  isMember,
  promoCode,
}: CalculateBookingPriceInput): number {
  if (!Number.isFinite(hours) || hours < 1) {
    throw new Error("Booking duration must be at least 1 hour.");
  }

  if (promoCode !== undefined && promoCode !== "WELCOME10") {
    throw new Error("Invalid promo code.");
  }

  let price = hours * BASE_HOURLY_RATE;

  if (isMember) {
    price *= 1 - MEMBER_DISCOUNT;
  }

  if (promoCode === "WELCOME10") {
    price *= 1 - PROMO_DISCOUNT;
  }

  return Math.round(price * 100) / 100;
}
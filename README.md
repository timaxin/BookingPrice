# Gym Booking Price Calculator

A TypeScript function for calculating the price of renting a gym court.

## Requirements

- Node.js and npm.

## Setup

```bash
npm install --save-dev typescript vitest
```

## Pricing rules

- Base rate: 50 PLN per hour.
- Minimum booking duration: 1 hour.
- Fractional hours are allowed, for example 1.5 hours.
- Members receive a 10% discount.
- Promo code WELCOME10 gives an additional 10% discount.
- Discounts are applied sequentially, not added together.
- Promo codes are case-sensitive.
- Invalid durations and unknown promo codes throw an error.
- The final price is rounded to two decimal places.

## Usage

```ts
import { calculateBookingPrice } from "./calculateBookingPrice";

const price = calculateBookingPrice({
  hours: 2,
  isMember: true,
  promoCode: "WELCOME10",
});

console.log(price); // 81
```

Calculation: 2 hours × 50 PLN × 0.9 × 0.9 = 81 PLN.

## Run tests

```bash
npx vitest run
```

## Test coverage

Eight tests cover:

- Base price.
- Member discount.
- Promo discount.
- Combined discounts.
- Minimum booking duration.
- Duration below the minimum.
- Non-finite durations.
- Unknown promo codes.
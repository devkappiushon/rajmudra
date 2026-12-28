import "server-only";

// Premium is off sale (28 Dec 2026). `price` is null everywhere, so no page shows
// a buy button and /api/members/premium/order refuses. People who already paid
// keep their access until it ends, and admins can still grant it in /admin/members.

export const PREMIUM_SOURCE = "premium-membership";
export function premiumOffer(): { price: number | null; days: number; period: string } {
  return { price: null, days: 365, period: "1 year" };
}

export function premiumPurpose(period: string) {
  return `Rajmudra Premium membership (${period})`;
}

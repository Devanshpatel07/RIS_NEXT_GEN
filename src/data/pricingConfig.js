// Central pricing & discount configuration for RIS NextGen
// All course discounts, cart summaries, and server-side Razorpay totals derive from here.

export const DISCOUNT_PERCENT = 33;

/**
 * Compute discounted price in INR from an original price using DISCOUNT_PERCENT.
 * @param {number} originalPrice
 * @returns {number}
 */
export function getDiscountedPrice(originalPrice) {
  const base = Number(originalPrice) || 0;
  return Math.round(base * (1 - DISCOUNT_PERCENT / 100));
}

/**
 * Compute the rupee savings from an original price.
 * @param {number} originalPrice
 * @returns {number}
 */
export function getDiscountAmount(originalPrice) {
  const base = Number(originalPrice) || 0;
  return Math.max(0, base - getDiscountedPrice(base));
}

/**
 * Format an INR rupee integer/number cleanly for UI display.
 * @param {number} amount
 * @returns {string}
 */
export function formatINR(amount) {
  return `₹${Math.round(Number(amount) || 0).toLocaleString('en-IN')}`;
}

/**
 * Compute cumulative cart totals from a list of course objects.
 * Never trusts client-modified prices; uses each course's canonical originalPrice.
 * @param {Array<{ id: string, title: string, originalPrice: number }>} courseItems
 */
export function computeCartTotals(courseItems = []) {
  const items = courseItems.map((course) => {
    const originalPrice = Number(course.originalPrice) || 0;
    const discountedPrice = getDiscountedPrice(originalPrice);
    const discountAmount = originalPrice - discountedPrice;

    return {
      ...course,
      originalPrice,
      discountedPrice,
      discountAmount,
      discountPercent: DISCOUNT_PERCENT,
    };
  });

  const subtotal = items.reduce((sum, item) => sum + item.originalPrice, 0);
  const totalDiscount = items.reduce((sum, item) => sum + item.discountAmount, 0);
  const grandTotal = items.reduce((sum, item) => sum + item.discountedPrice, 0);

  return {
    items,
    subtotal,
    totalDiscount,
    grandTotal,
    discountPercent: DISCOUNT_PERCENT,
  };
}

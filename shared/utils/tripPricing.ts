export function hasConfiguredGuestPrice(price: number | null | undefined) {
  const numericPrice = Number(price);
  return Number.isFinite(numericPrice) && numericPrice > 0;
}

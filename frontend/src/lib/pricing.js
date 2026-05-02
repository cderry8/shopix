/** Customer-facing sale price (what they pay). */
export function getSalePrice(product) {
  if (!product) return 0;
  const n = Number(product.discountedPrice ?? product.price);
  return Number.isFinite(n) ? n : 0;
}

/**
 * “Was” / compare price for badges and strike-through.
 * Uses compareAtPrice when set, otherwise price if higher than sale.
 */
export function getListPrice(product) {
  if (!product) return null;
  const sell = getSalePrice(product);
  const compare = Number(product.compareAtPrice);
  if (Number.isFinite(compare) && compare > sell) {
    return compare;
  }
  const list = Number(product.price);
  if (Number.isFinite(list) && list > sell) {
    return list;
  }
  return null;
}

export function hasPublicDiscount(product) {
  const list = getListPrice(product);
  return list != null && list > getSalePrice(product);
}

export function savingsPercent(product) {
  const sell = getSalePrice(product);
  const list = getListPrice(product);
  if (!list || list <= sell) return 0;
  return Math.round(((list - sell) / list) * 100);
}

export function isOnDeal(product) {
  return hasPublicDiscount(product) || Boolean(product.promoBadge?.trim());
}

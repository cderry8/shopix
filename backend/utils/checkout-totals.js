function computeShipping(subtotal) {
  if (subtotal <= 0) return 0;
  return subtotal > 200 ? 0 : 12;
}

function normalizeCountryCode(country) {
  const raw = String(country || "").trim();
  if (!raw) return "";
  const lower = raw.toLowerCase().replace(/\./g, "");
  if (lower === "us" || lower === "usa" || lower === "united states" || lower === "united states of america")
    return "US";
  if (raw.length === 2) return raw.toUpperCase();
  return raw.slice(0, 2).toUpperCase();
}

function computeCheckoutTotals(subtotal) {
  const shipping = computeShipping(subtotal);
  const total = Math.round((subtotal + shipping) * 100) / 100;
  return {
    subtotal,
    shipping,
    total,
  };
}

module.exports = {
  computeShipping,
  normalizeCountryCode,
  computeCheckoutTotals,
};

export function formatBDT(value) {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return "৳0";
  const hasDecimals = Math.abs(num % 1) > 0.001;
  return `৳${num.toLocaleString("en-BD", {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}

export function formatNumber(value) {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return "0";
  return num.toLocaleString("en-US");
}

export function formatDate(value) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(d);
}

export function formatDateTime(value) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function getProductId(product) {
  return String(product?._id || product?.id || "");
}

export function hasProductDiscount(product) {
  return (
    typeof product?.discountPrice === "number" &&
    product.discountPrice > 0 &&
    product.discountPrice < Number(product?.price || 0)
  );
}

export function getEffectivePrice(product) {
  if (typeof product?.effectivePrice === "number") {
    return product.effectivePrice;
  }
  return hasProductDiscount(product)
    ? product.discountPrice
    : Number(product?.price || 0);
}

export function getDiscountPercent(product) {
  if (typeof product?.discountPercent === "number" && product.discountPercent > 0) {
    return Math.round(product.discountPercent);
  }
  if (!hasProductDiscount(product)) return 0;
  const pct = ((product.price - product.discountPrice) / product.price) * 100;
  return Math.max(1, Math.round(pct));
}

export function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "M";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

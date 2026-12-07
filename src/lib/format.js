import { CURRENCY_CONFIG } from "./config.js";

export function formatCurrency(amount, config = CURRENCY_CONFIG) {
  if (!Number.isFinite(amount)) {
    return "—";
  }

  return new Intl.NumberFormat(config.locale, {
    style: "currency",
    currency: config.currency,
    minimumFractionDigits: config.minimumFractionDigits,
    maximumFractionDigits: config.maximumFractionDigits,
  }).format(amount);
}

export function getCurrencySymbol(config = CURRENCY_CONFIG) {
  const parts = new Intl.NumberFormat(config.locale, {
    style: "currency",
    currency: config.currency,
  }).formatToParts(0);

  return parts.find((part) => part.type === "currency")?.value ?? config.currency;
}

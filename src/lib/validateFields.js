import { EMI_LIMITS } from "./config.js";
import { formatCurrency } from "./format.js";

export function parseNumericInput(rawValue) {
  const trimmed = String(rawValue).trim();
  if (trimmed === "") {
    return null;
  }

  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(trimmed)) {
    return NaN;
  }

  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : NaN;
}

export function validatePrincipal(rawValue, currencyConfig) {
  const value = parseNumericInput(rawValue);
  const { min, max } = EMI_LIMITS.principal;

  if (value === null) {
    return { value, error: "Enter a loan amount." };
  }
  if (Number.isNaN(value)) {
    return { value, error: "Loan amount must be a valid number." };
  }
  if (value <= 0) {
    return { value, error: "Loan amount must be greater than 0." };
  }
  if (value < min || value > max) {
    const minText = formatCurrency(min, currencyConfig);
    const maxText = formatCurrency(max, currencyConfig);
    return { value, error: `Enter an amount between ${minText} and ${maxText}.` };
  }

  return { value, error: "" };
}

export function validateAnnualRate(rawValue) {
  const value = parseNumericInput(rawValue);
  const { min, max } = EMI_LIMITS.annualRate;

  if (value === null) {
    return { value, error: "Enter an annual interest rate." };
  }
  if (Number.isNaN(value)) {
    return { value, error: "Interest rate must be a valid number." };
  }
  if (value < min) {
    return { value, error: "Interest rate cannot be negative." };
  }
  if (value > max) {
    return { value, error: `Interest rate cannot exceed ${max}%.` };
  }

  return { value, error: "" };
}

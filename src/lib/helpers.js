import { EMI_DEFAULTS, EMI_LIMITS } from "./config.js";

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function convertTenureValue(tenureInput, nextUnit) {
  const numericTenure = Number(tenureInput.trim());
  if (
    tenureInput.trim() === "" ||
    !Number.isFinite(numericTenure) ||
    numericTenure <= 0
  ) {
    return tenureInput;
  }

  const targetLimits =
    nextUnit === "months" ? EMI_LIMITS.tenure.months : EMI_LIMITS.tenure.years;
  const converted =
    nextUnit === "months"
      ? Math.round(numericTenure * 12)
      : Math.round(numericTenure / 12);

  return String(clamp(converted, targetLimits.min, targetLimits.max));
}

export function getSliderValues({
  principalInput,
  annualRateInput,
  tenureInput,
  tenureUnit,
  errors,
}) {
  const tenureLimits =
    tenureUnit === "months" ? EMI_LIMITS.tenure.months : EMI_LIMITS.tenure.years;

  const principal = errors.principal
    ? EMI_DEFAULTS.principal
    : clamp(
        Number(principalInput),
        EMI_LIMITS.principal.min,
        EMI_LIMITS.principal.max
      );

  const annualRate = errors.annualRate
    ? EMI_DEFAULTS.annualRate
    : clamp(
        Number(annualRateInput),
        EMI_LIMITS.annualRate.min,
        EMI_LIMITS.annualRate.max
      );

  const tenure = errors.tenure
    ? tenureUnit === "months"
      ? EMI_DEFAULTS.tenure * 12
      : EMI_DEFAULTS.tenure
    : clamp(Number(tenureInput), tenureLimits.min, tenureLimits.max);

  return { principal, annualRate, tenure };
}

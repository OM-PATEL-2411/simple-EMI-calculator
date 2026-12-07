import { CURRENCY_CONFIG } from "./config.js";
import { validateAnnualRate, validatePrincipal } from "./validateFields.js";
import { validateTenure } from "./validateTenure.js";

/**
 * Validates raw calculator inputs and returns parsed values alongside field errors.
 */
export function validateEmiInputs({
  principalInput,
  annualRateInput,
  tenureInput,
  tenureUnit,
  currencyConfig = CURRENCY_CONFIG,
}) {
  const principalResult = validatePrincipal(principalInput, currencyConfig);
  const rateResult = validateAnnualRate(annualRateInput);
  const tenureResult = validateTenure(tenureInput, tenureUnit);

  const errors = {
    principal: principalResult.error,
    annualRate: rateResult.error,
    tenure: tenureResult.error,
  };

  const isValid = !errors.principal && !errors.annualRate && !errors.tenure;
  const tenureMonths = isValid
    ? tenureUnit === "years"
      ? tenureResult.value * 12
      : tenureResult.value
    : null;

  return {
    isValid,
    errors,
    parsed: isValid
      ? {
          principal: principalResult.value,
          annualRate: rateResult.value,
          tenure: tenureResult.value,
          tenureMonths,
        }
      : null,
  };
}

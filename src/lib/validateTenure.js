import { EMI_LIMITS } from "./config.js";
import { parseNumericInput } from "./validateFields.js";

export function validateTenure(rawValue, tenureUnit) {
  const limits =
    tenureUnit === "months" ? EMI_LIMITS.tenure.months : EMI_LIMITS.tenure.years;
  const label = tenureUnit === "months" ? "months" : "years";
  const value = parseNumericInput(rawValue);

  if (value === null) {
    return { value, error: `Enter a loan tenure in ${label}.` };
  }
  if (Number.isNaN(value)) {
    return { value, error: "Loan tenure must be a valid number." };
  }
  if (value <= 0) {
    return { value, error: "Loan tenure must be greater than 0." };
  }
  if (!Number.isInteger(value)) {
    return { value, error: `Enter a whole number of ${label}.` };
  }
  if (value < limits.min || value > limits.max) {
    return {
      value,
      error: `Tenure must be between ${limits.min} and ${limits.max} ${label}.`,
    };
  }

  return { value, error: "" };
}

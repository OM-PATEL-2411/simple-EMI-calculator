export const CURRENCY_CONFIG = {
  locale: "en-IN",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
};

export const EMI_DEFAULTS = {
  principal: 500000,
  annualRate: 8.5,
  tenure: 5,
  tenureUnit: "years",
};

export const INITIAL_EMI_FORM = {
  principal: String(EMI_DEFAULTS.principal),
  annualRate: String(EMI_DEFAULTS.annualRate),
  tenure: String(EMI_DEFAULTS.tenure),
  tenureUnit: EMI_DEFAULTS.tenureUnit,
};

export function isDefaultEmiForm(form) {
  return (
    form.principal === INITIAL_EMI_FORM.principal &&
    form.annualRate === INITIAL_EMI_FORM.annualRate &&
    form.tenure === INITIAL_EMI_FORM.tenure &&
    form.tenureUnit === INITIAL_EMI_FORM.tenureUnit
  );
}

export const EMI_LIMITS = {
  principal: { min: 1000, max: 100000000, step: 1000 },
  annualRate: { min: 0, max: 50, step: 0.1 },
  tenure: {
    years: { min: 1, max: 40, step: 1 },
    months: { min: 1, max: 480, step: 1 },
  },
};

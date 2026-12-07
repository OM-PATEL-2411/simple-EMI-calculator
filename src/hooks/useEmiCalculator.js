"use client";

import { useState } from "react";
import {
  CURRENCY_CONFIG,
  INITIAL_EMI_FORM,
  calculateEmi,
  convertTenureValue,
  getSliderValues,
  isDefaultEmiForm,
  validateEmiInputs,
} from "@/lib";

export function useEmiCalculator() {
  const [form, setForm] = useState(INITIAL_EMI_FORM);

  const validation = validateEmiInputs({
    principalInput: form.principal,
    annualRateInput: form.annualRate,
    tenureInput: form.tenure,
    tenureUnit: form.tenureUnit,
    currencyConfig: CURRENCY_CONFIG,
  });

  const result = validation.isValid ? calculateEmi(validation.parsed) : null;
  const isDefault = isDefaultEmiForm(form);

  const sliderValues = getSliderValues({
    principalInput: form.principal,
    annualRateInput: form.annualRate,
    tenureInput: form.tenure,
    tenureUnit: form.tenureUnit,
    errors: validation.errors,
  });

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleTenureUnitChange(nextUnit) {
    setForm((prev) => {
      if (nextUnit === prev.tenureUnit) return prev;
      return {
        ...prev,
        tenure: convertTenureValue(prev.tenure, nextUnit),
        tenureUnit: nextUnit,
      };
    });
  }

  function handleReset() {
    setForm(INITIAL_EMI_FORM);
  }

  return {
    form,
    updateField,
    handleTenureUnitChange,
    handleReset,
    isDefault,
    validation,
    result,
    sliderValues,
  };
}

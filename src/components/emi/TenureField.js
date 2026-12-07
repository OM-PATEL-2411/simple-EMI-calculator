import { EMI_LIMITS } from "@/lib";
import LoanField from "./LoanField";
import TenureUnitToggle from "./TenureUnitToggle";

export default function TenureField({
  value,
  sliderValue,
  tenureUnit,
  error,
  onChange,
  onUnitChange,
}) {
  const { min, max, step } =
    tenureUnit === "months" ? EMI_LIMITS.tenure.months : EMI_LIMITS.tenure.years;

  return (
    <LoanField
      id="loan-tenure"
      label="Loan Tenure"
      headerRight={
        <TenureUnitToggle tenureUnit={tenureUnit} onChange={onUnitChange} />
      }
      error={error}
      errorId="loan-tenure-error"
      inputProps={{
        value,
        onChange,
        inputMode: "numeric",
        suffix: tenureUnit,
        paddingClass: "pr-16 pl-3.5",
        placeholder: tenureUnit === "years" ? "e.g. 5" : "e.g. 60",
      }}
      sliderProps={{
        ariaLabel: `Loan tenure in ${tenureUnit} slider`,
        min,
        max,
        step,
        value: sliderValue,
        onChange,
        minLabel: `${min} ${tenureUnit === "years" ? "yr" : "mo"}`,
        maxLabel: `${max} ${tenureUnit}`,
      }}
    />
  );
}

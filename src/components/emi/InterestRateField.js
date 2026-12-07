import { EMI_LIMITS } from "@/lib";
import LoanField from "./LoanField";

export default function InterestRateField({
  value,
  sliderValue,
  error,
  onChange,
}) {
  const { min, max, step } = EMI_LIMITS.annualRate;
  const headerRight = (
    <span className="text-xs tabular-nums text-slate-500">
      {min}% – {max}%
    </span>
  );

  return (
    <LoanField
      id="interest-rate"
      label="Annual Interest Rate"
      headerRight={headerRight}
      error={error}
      errorId="interest-rate-error"
      inputProps={{
        value,
        onChange,
        inputMode: "decimal",
        suffix: "%",
        paddingClass: "pr-9 pl-3.5",
        placeholder: "e.g. 8.5",
      }}
      sliderProps={{
        ariaLabel: "Annual interest rate slider",
        min,
        max,
        step,
        value: sliderValue,
        onChange,
        minLabel: `${min}%`,
        maxLabel: `${max}%`,
      }}
    />
  );
}

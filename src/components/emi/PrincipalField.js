import {
  CURRENCY_CONFIG,
  EMI_LIMITS,
  formatCurrency,
  getCurrencySymbol,
} from "@/lib";
import LoanField from "./LoanField";

const currencySymbol = getCurrencySymbol(CURRENCY_CONFIG);

export default function PrincipalField({
  value,
  sliderValue,
  parsedPrincipal,
  error,
  onChange,
}) {
  const { min, max, step } = EMI_LIMITS.principal;
  const headerRight = (
    <span className="text-xs font-medium tabular-nums text-slate-500">
      {!error && parsedPrincipal
        ? formatCurrency(parsedPrincipal)
        : "Enter valid amount"}
    </span>
  );

  return (
    <LoanField
      id="loan-amount"
      label="Loan Amount"
      headerRight={headerRight}
      error={error}
      errorId="loan-amount-error"
      inputProps={{
        value,
        onChange,
        inputMode: "decimal",
        prefix: currencySymbol,
        paddingClass: "pr-3.5 pl-8",
        placeholder: "e.g. 500000",
      }}
      sliderProps={{
        ariaLabel: "Loan amount slider",
        min,
        max,
        step,
        value: sliderValue,
        onChange,
        minLabel: formatCurrency(min),
        maxLabel: formatCurrency(max),
      }}
    />
  );
}

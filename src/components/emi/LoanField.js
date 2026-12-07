import NumericInput from "./NumericInput";
import RangeSlider from "./RangeSlider";

export default function LoanField({
  id,
  label,
  headerRight,
  error,
  errorId,
  inputProps,
  sliderProps,
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium text-slate-700">
          {label}
        </label>
        {headerRight}
      </div>

      <NumericInput
        id={id}
        error={error}
        errorId={errorId}
        {...inputProps}
      />

      <RangeSlider {...sliderProps} />

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 text-xs font-medium text-red-600"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

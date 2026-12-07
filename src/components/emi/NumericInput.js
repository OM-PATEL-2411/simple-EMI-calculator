export default function NumericInput({
  id,
  value,
  onChange,
  inputMode = "decimal",
  placeholder,
  prefix,
  suffix,
  error,
  errorId,
  paddingClass = "px-3.5",
}) {
  const borderClass = error
    ? "border-red-400 focus-visible:outline-red-600"
    : "border-slate-300 hover:border-slate-400 focus-visible:border-slate-900 focus-visible:outline-slate-900";

  return (
    <div className="relative mt-2">
      {prefix ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-sm font-medium text-slate-500"
        >
          {prefix}
        </span>
      ) : null}

      <input
        id={id}
        type="text"
        inputMode={inputMode}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-xl border bg-white py-2.5 text-sm font-medium tabular-nums text-slate-900 transition focus-visible:outline-2 focus-visible:outline-offset-0 ${paddingClass} ${borderClass}`}
        placeholder={placeholder}
      />

      {suffix ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-sm font-medium text-slate-500"
        >
          {suffix}
        </span>
      ) : null}
    </div>
  );
}

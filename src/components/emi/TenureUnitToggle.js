export default function TenureUnitToggle({ tenureUnit, onChange }) {
  const baseClass =
    "rounded-md px-2.5 py-1 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-slate-900";
  const activeClass = "bg-white text-slate-900 shadow-xs";
  const inactiveClass = "text-slate-600 hover:text-slate-900";

  return (
    <div
      role="group"
      aria-label="Loan tenure unit"
      className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5"
    >
      <button
        type="button"
        aria-pressed={tenureUnit === "years"}
        onClick={() => onChange("years")}
        className={`${baseClass} ${
          tenureUnit === "years" ? activeClass : inactiveClass
        }`}
      >
        Years
      </button>
      <button
        type="button"
        aria-pressed={tenureUnit === "months"}
        onClick={() => onChange("months")}
        className={`${baseClass} ${
          tenureUnit === "months" ? activeClass : inactiveClass
        }`}
      >
        Months
      </button>
    </div>
  );
}

import InterestRateField from "./InterestRateField";
import PrincipalField from "./PrincipalField";
import TenureField from "./TenureField";

export default function LoanDetailsCard({ calculator }) {
  const {
    form,
    updateField,
    handleTenureUnitChange,
    handleReset,
    isDefault,
    validation,
    sliderValues,
  } = calculator;

  return (
    <section
      aria-labelledby="loan-details-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7 lg:col-span-7"
    >
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <h2
          id="loan-details-heading"
          className="text-base font-semibold text-slate-900"
        >
          Loan Details
        </h2>
        <button
          type="button"
          onClick={handleReset}
          disabled={isDefault}
          className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Reset defaults
        </button>
      </div>

      <div className="space-y-6">
        <PrincipalField
          value={form.principal}
          sliderValue={sliderValues.principal}
          parsedPrincipal={validation.parsed?.principal}
          error={validation.errors.principal}
          onChange={(val) => updateField("principal", val)}
        />
        <InterestRateField
          value={form.annualRate}
          sliderValue={sliderValues.annualRate}
          error={validation.errors.annualRate}
          onChange={(val) => updateField("annualRate", val)}
        />
        <TenureField
          value={form.tenure}
          sliderValue={sliderValues.tenure}
          tenureUnit={form.tenureUnit}
          error={validation.errors.tenure}
          onChange={(val) => updateField("tenure", val)}
          onUnitChange={handleTenureUnitChange}
        />
      </div>
    </section>
  );
}

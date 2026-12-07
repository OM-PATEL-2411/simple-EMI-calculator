import EmiSummaryHero from "./EmiSummaryHero";
import RepaymentBreakdown from "./RepaymentBreakdown";

export default function RepaymentSummaryCard({ result, annualRate }) {
  return (
    <section
      aria-labelledby="repayment-summary-heading"
      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7 lg:col-span-5"
    >
      <div>
        <h2
          id="repayment-summary-heading"
          className="text-base font-semibold text-slate-900"
        >
          Repayment Summary
        </h2>
        <EmiSummaryHero result={result} annualRate={annualRate} />
        <RepaymentBreakdown result={result} />
      </div>

      <p className="mt-6 border-t border-slate-100 pt-4 text-xs leading-5 text-slate-500">
        Calculated using the standard reducing-balance EMI formula based on
        monthly compounding.
      </p>
    </section>
  );
}

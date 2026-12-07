import { formatCurrency } from "@/lib";

export default function EmiSummaryHero({ result, annualRate }) {
  let subtitle = "Resolve the highlighted input error(s) to view your EMI.";
  if (result) {
    subtitle =
      annualRate === 0
        ? `Over ${result.tenureMonths} monthly payments at 0% interest`
        : `Over ${result.tenureMonths} monthly payments at ${annualRate}% p.a.`;
  }

  return (
    <div
      aria-live="polite"
      className="mt-5 rounded-xl border border-slate-200 bg-slate-900 p-5 text-white"
    >
      <p className="text-xs font-medium uppercase tracking-wider text-slate-300">
        Monthly EMI
      </p>
      <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
        {result ? formatCurrency(result.monthlyEmi) : "—"}
      </p>
      <p className="mt-2 text-xs text-slate-300">{subtitle}</p>
    </div>
  );
}

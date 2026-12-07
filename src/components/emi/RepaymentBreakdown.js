import { formatCurrency } from "@/lib";

export default function RepaymentBreakdown({ result }) {
  return (
    <dl className="mt-6 space-y-4 text-sm">
      <div className="flex items-center justify-between gap-4">
        <dt className="text-slate-600">Principal Amount</dt>
        <dd className="font-medium tabular-nums text-slate-900">
          {result ? formatCurrency(result.principal) : "—"}
        </dd>
      </div>

      <div className="flex items-center justify-between gap-4">
        <dt className="text-slate-600">Total Interest Payable</dt>
        <dd className="font-medium tabular-nums text-slate-900">
          {result ? formatCurrency(result.totalInterest) : "—"}
        </dd>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-slate-200 pt-4">
        <dt className="font-semibold text-slate-900">Total Repayment Amount</dt>
        <dd className="text-base font-semibold tabular-nums text-slate-900">
          {result ? formatCurrency(result.totalPayment) : "—"}
        </dd>
      </div>
    </dl>
  );
}

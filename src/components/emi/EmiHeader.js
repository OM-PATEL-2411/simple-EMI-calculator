export default function EmiHeader() {
  return (
    <header className="mb-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
        Loan Repayment Estimator
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
        EMI Calculator
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
        Calculate your estimated Equated Monthly Installment (EMI), total
        interest payable, and overall repayment amount as you adjust your loan
        details.
      </p>
    </header>
  );
}

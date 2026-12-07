"use client";

import { useEmiCalculator } from "@/hooks/useEmiCalculator";
import EmiHeader from "./emi/EmiHeader";
import LoanDetailsCard from "./emi/LoanDetailsCard";
import RepaymentSummaryCard from "./emi/RepaymentSummaryCard";

export default function EmiCalculator() {
  const calculator = useEmiCalculator();

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-4xl">
        <EmiHeader />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <LoanDetailsCard calculator={calculator} />
          <RepaymentSummaryCard
            result={calculator.result}
            annualRate={calculator.validation.parsed?.annualRate}
          />
        </div>
      </div>
    </main>
  );
}

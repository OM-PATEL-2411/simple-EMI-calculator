export function calculateEmi({ principal, annualRate, tenureMonths }) {
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(tenureMonths) ||
    principal <= 0 ||
    annualRate < 0 ||
    tenureMonths <= 0
  ) {
    return null;
  }

  if (annualRate === 0) {
    const monthlyEmi = principal / tenureMonths;
    return {
      monthlyEmi,
      principal,
      totalInterest: 0,
      totalPayment: principal,
      tenureMonths,
    };
  }

  const monthlyRate = annualRate / 12 / 100;
  const growthFactor = (1 + monthlyRate) ** tenureMonths;
  const monthlyEmi = (principal * monthlyRate * growthFactor) / (growthFactor - 1);
  const totalPayment = monthlyEmi * tenureMonths;
  const totalInterest = Math.max(0, totalPayment - principal);

  return {
    monthlyEmi,
    principal,
    totalInterest,
    totalPayment,
    tenureMonths,
  };
}

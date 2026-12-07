import EmiCalculator from "@/components/EmiCalculator";

export const metadata = {
  title: "EMI Calculator",
  description:
    "Calculate your monthly EMI, total interest payable, and total loan repayment amount.",
};

export default function HomePage() {
  return <EmiCalculator />;
}

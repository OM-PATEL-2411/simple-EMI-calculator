import "./globals.css";

export const metadata = {
  title: "EMI Calculator",
  description:
    "Simple, responsive EMI calculator for estimating monthly loan repayments.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}

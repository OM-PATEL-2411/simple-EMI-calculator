# Simple EMI Calculator

A simple and responsive EMI (Equated Monthly Instalment) Calculator built with Next.js. It helps users calculate their monthly loan payments, total interest, and total repayment amount based on the loan amount, interest rate, and loan tenure.

## Features

- Calculate monthly EMI instantly.
- Calculate total interest payable.
- Calculate total loan repayment amount.
- Responsive and user-friendly interface.
- Real-time financial calculations.

## Tech Stack

- Next.js
- React.js
- JavaScript
- CSS / Tailwind CSS

## EMI Calculation Formula

The EMI is calculated using the following formula:

\[
EMI = \frac{P \times R \times (1+R)^N}{(1+R)^N-1}
\]

Where:

- **P** = Principal Loan Amount
- **R** = Monthly Interest Rate (Annual Interest Rate / 12 / 100)
- **N** = Loan Tenure in Months

## Getting Started

### Prerequisites

- Node.js (version 18 or later)
- npm, yarn, pnpm, or bun

### 1. Clone the repository

```bash
git clone https://github.com/OM-PATEL-2411/simple-EMI-calculator.git
```

### 2. Navigate to the project directory

```bash
cd simple-EMI-calculator
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the application for production |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs the configured linting checks |

## Author

**Om Patel**

- GitHub: [OM-PATEL-2411](https://github.com/OM-PATEL-2411)

---

*Built as a practical project to demonstrate Next.js, React, and financial calculation concepts.*
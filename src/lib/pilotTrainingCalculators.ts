export interface LoanRepaymentEstimate {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
}

export function sumTrainingCosts(amounts: readonly (number | null)[]): number | null {
  const enteredAmounts = amounts.filter((amount): amount is number => amount !== null);
  if (
    enteredAmounts.length === 0 ||
    enteredAmounts.some((amount) => !Number.isFinite(amount) || amount < 0)
  ) {
    return null;
  }

  const total = enteredAmounts.reduce((sum, amount) => sum + amount, 0);
  return Number.isFinite(total) ? total : null;
}

export function calculateLoanEmi(
  principal: number,
  annualRatePercent: number,
  termMonths: number,
): LoanRepaymentEstimate | null {
  if (
    !Number.isFinite(principal) ||
    principal <= 0 ||
    !Number.isFinite(annualRatePercent) ||
    annualRatePercent < 0 ||
    !Number.isSafeInteger(termMonths) ||
    termMonths <= 0
  ) {
    return null;
  }

  const monthlyRate = annualRatePercent / 100 / 12;
  const monthlyPayment =
    monthlyRate === 0
      ? principal / termMonths
      : (principal * monthlyRate) / (1 - (1 + monthlyRate) ** -termMonths);
  const totalPayment = monthlyPayment * termMonths;

  if (!Number.isFinite(monthlyPayment) || !Number.isFinite(totalPayment)) {
    return null;
  }

  return {
    monthlyPayment,
    totalPayment,
    totalInterest: Math.max(0, totalPayment - principal),
  };
}

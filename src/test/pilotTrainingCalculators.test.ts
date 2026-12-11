import { describe, expect, it } from "vitest";

import { calculateLoanEmi, sumTrainingCosts } from "@/lib/pilotTrainingCalculators";

describe("pilot training calculators", () => {
  it("adds only entered training-cost categories and rejects invalid totals", () => {
    expect(sumTrainingCosts([125000, null, 250000, 0])).toBe(375000);
    expect(sumTrainingCosts([null, null])).toBeNull();
    expect(sumTrainingCosts([Number.MAX_VALUE, Number.MAX_VALUE])).toBeNull();
    expect(sumTrainingCosts([-1])).toBeNull();
  });

  it("calculates equal monthly payments at zero and non-zero rates", () => {
    expect(calculateLoanEmi(120000, 0, 12)).toEqual({
      monthlyPayment: 10000,
      totalPayment: 120000,
      totalInterest: 0,
    });

    const estimate = calculateLoanEmi(1000000, 10, 120);
    expect(estimate).not.toBeNull();
    expect(estimate?.monthlyPayment).toBeCloseTo(13215.07, 2);
    expect(estimate?.totalPayment).toBeCloseTo(1585808.8, 1);
    expect(estimate?.totalInterest).toBeCloseTo(585808.8, 1);
  });

  it("rejects invalid principal, rate, or repayment term", () => {
    expect(calculateLoanEmi(0, 10, 12)).toBeNull();
    expect(calculateLoanEmi(100000, -1, 12)).toBeNull();
    expect(calculateLoanEmi(100000, 10, 0)).toBeNull();
    expect(calculateLoanEmi(100000, 10, 12.5)).toBeNull();
  });
});

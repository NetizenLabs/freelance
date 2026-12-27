export type FilingStatus =
  | "single"
  | "married_jointly"
  | "married_separately"
  | "head_of_household";

// 2026 federal figures, verified 2026-12-27 against IRS primary sources:
// - Standard deduction and income-tax brackets: Rev. Proc. 2025-32
//   (https://www.irs.gov/pub/irs-drop/rp-25-32.pdf).
// - Social Security wage base $184,500: 2026 Schedule SE, line 7.
// Do not substitute the 2027 figures ($16,600 / $33,200 / $24,925,
// Rev. Proc. 2026-35) for 2026.

export const STANDARD_DEDUCTION: Record<FilingStatus, number> = {
  single: 16100,
  married_jointly: 32200,
  married_separately: 16100,
  head_of_household: 24150,
};

export const FEDERAL_BRACKETS: Record<
  FilingStatus,
  { rate: number; upTo: number }[]
> = {
  single: [
    { rate: 0.1, upTo: 12400 },
    { rate: 0.12, upTo: 50400 },
    { rate: 0.22, upTo: 105700 },
    { rate: 0.24, upTo: 201775 },
    { rate: 0.32, upTo: 256225 },
    { rate: 0.35, upTo: 640600 },
    { rate: 0.37, upTo: Infinity },
  ],
  // Married filing jointly: double the single thresholds, except the
  // 35% bracket, which ends at $768,700 (not double $640,600).
  married_jointly: [
    { rate: 0.1, upTo: 24800 },
    { rate: 0.12, upTo: 100800 },
    { rate: 0.22, upTo: 211400 },
    { rate: 0.24, upTo: 403550 },
    { rate: 0.32, upTo: 512450 },
    { rate: 0.35, upTo: 768700 },
    { rate: 0.37, upTo: Infinity },
  ],
  // Married filing separately: same thresholds as single, except the
  // 35% bracket, which ends at $384,350 (half the joint threshold).
  married_separately: [
    { rate: 0.1, upTo: 12400 },
    { rate: 0.12, upTo: 50400 },
    { rate: 0.22, upTo: 105700 },
    { rate: 0.24, upTo: 201775 },
    { rate: 0.32, upTo: 256225 },
    { rate: 0.35, upTo: 384350 },
    { rate: 0.37, upTo: Infinity },
  ],
  head_of_household: [
    { rate: 0.1, upTo: 17700 },
    { rate: 0.12, upTo: 67450 },
    { rate: 0.22, upTo: 105700 },
    { rate: 0.24, upTo: 201750 },
    { rate: 0.32, upTo: 256200 },
    { rate: 0.35, upTo: 640600 },
    { rate: 0.37, upTo: Infinity },
  ],
};

// 2026 Social Security wage base (Schedule SE, line 7).
export const SS_WAGE_BASE_2026 = 184500;

// Additional Medicare Tax: 0.9% on wages plus self-employment earnings
// (the 92.35% base) above these filing-status thresholds.
export const ADDITIONAL_MEDICARE_THRESHOLDS: Record<FilingStatus, number> = {
  single: 200000,
  married_jointly: 250000,
  married_separately: 125000,
  head_of_household: 200000,
};

export function calculateFederalIncomeTax(
  taxableIncome: number,
  status: FilingStatus
): number {
  if (taxableIncome <= 0) return 0;

  const brackets = FEDERAL_BRACKETS[status];
  let tax = 0;
  let previousLimit = 0;

  for (const bracket of brackets) {
    if (taxableIncome <= previousLimit) break;
    const taxableAmountInBracket =
      Math.min(taxableIncome, bracket.upTo) - previousLimit;
    tax += taxableAmountInBracket * bracket.rate;
    previousLimit = bracket.upTo;
  }

  return tax;
}

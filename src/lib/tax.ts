import {
  ADDITIONAL_MEDICARE_THRESHOLDS,
  FEDERAL_BRACKETS,
  SS_WAGE_BASE_2026,
  STANDARD_DEDUCTION,
  type FilingStatus as BracketFilingStatus,
} from "@/lib/tax-brackets";

// Short filing-status names used by QuarterlyPlanner. All figures come
// from tax-brackets.ts (2026, Rev. Proc. 2025-32) so every calculator
// on the site runs on one set of numbers.
export type FilingStatus = "single" | "mfj" | "mfs" | "hoh";

export interface TaxBracket {
  rate: number;
  upTo: number;
}

const STATUS_MAP: Record<FilingStatus, BracketFilingStatus> = {
  single: "single",
  mfj: "married_jointly",
  mfs: "married_separately",
  hoh: "head_of_household",
};

export function getBrackets(status: FilingStatus): TaxBracket[] {
  return FEDERAL_BRACKETS[STATUS_MAP[status]];
}

export function getStandardDeduction(status: FilingStatus): number {
  return STANDARD_DEDUCTION[STATUS_MAP[status]];
}

export function computeTaxFromBrackets(
  taxableIncome: number,
  brackets: TaxBracket[]
): number {
  if (taxableIncome <= 0) return 0;

  let tax = 0;
  let previousBound = 0;

  for (const bracket of brackets) {
    if (taxableIncome <= previousBound) break;
    const taxableInThisBracket =
      Math.min(taxableIncome, bracket.upTo) - previousBound;
    tax += taxableInThisBracket * bracket.rate;
    previousBound = bracket.upTo;
  }

  return tax;
}

/**
 * Self-employment tax on annual net profit (Schedule C profit, after
 * business expenses and platform fees).
 *
 * - Taxable base is 92.35% of net profit (Schedule SE, line 4c).
 * - No SE tax when that base is under $400 (Schedule SE stops there).
 * - Social Security: 12.4% on the base, but only up to the 2026 wage
 *   base of $184,500 combined with W-2 wages (`wages`).
 * - Medicare: 2.9% on the full base, no cap.
 * - Additional Medicare Tax: 0.9% on the part of wages + base above
 *   $200,000 single/head of household, $250,000 married filing
 *   jointly, or $125,000 married filing separately.
 * - The deductible half (Schedule 1, line 15) is half of the Social
 *   Security + Medicare parts only; the Additional Medicare Tax part
 *   is not deductible.
 */
export function computeSETax(
  annualSEIncome: number,
  status: FilingStatus,
  wages: number = 0
) {
  const profit = Math.max(0, annualSEIncome);
  const wageAmount = Math.max(0, wages);
  const taxableSEBase = profit * 0.9235;

  if (taxableSEBase < 400) {
    return {
      taxableSEBase,
      ssTax: 0,
      medicareTax: 0,
      additionalMedicareTax: 0,
      totalSETax: 0,
      deductibleSETax: 0,
    };
  }

  const ssTaxable = Math.min(
    taxableSEBase,
    Math.max(0, SS_WAGE_BASE_2026 - wageAmount)
  );
  const ssTax = ssTaxable * 0.124;
  const medicareTax = taxableSEBase * 0.029;

  const threshold = ADDITIONAL_MEDICARE_THRESHOLDS[STATUS_MAP[status]];
  const additionalBase = Math.min(
    taxableSEBase,
    Math.max(0, wageAmount + taxableSEBase - threshold)
  );
  const additionalMedicareTax = additionalBase * 0.009;

  const totalSETax = ssTax + medicareTax + additionalMedicareTax;
  const deductibleSETax = (ssTax + medicareTax) / 2;

  return {
    taxableSEBase,
    ssTax,
    medicareTax,
    additionalMedicareTax,
    totalSETax,
    deductibleSETax,
  };
}

export type Verdict = 'repair' | 'weigh' | 'replace';

export interface EstimatorInput {
  age: number;
  repairCost: number;
}

export interface EstimatorResult {
  verdict: Verdict;
  score: number;
  headline: string;
  detail: string;
  usesR22Risk: boolean;
  /** Age pushed this to replace, even though the score alone would not. */
  ageDecided: boolean;
}

const REPAIR_BELOW = 3000;
const REPLACE_AT = 5000;
const END_OF_LIFE_AGE = 15;
const R22_RISK_AGE = 16;

/** The common "age times repair cost" rule of thumb, adjusted for systems near end of life. */
export const REPAIR_BELOW_SCORE = REPAIR_BELOW;
export const REPLACE_AT_SCORE = REPLACE_AT;

export function estimate({ age, repairCost }: EstimatorInput): EstimatorResult {
  const score = Math.round(age * repairCost);
  const usesR22Risk = age >= R22_RISK_AGE;

  if (score >= REPLACE_AT || (age >= END_OF_LIFE_AGE && score >= REPAIR_BELOW)) {
    return {
      verdict: 'replace',
      score,
      usesR22Risk,
      ageDecided: score < REPLACE_AT,
      headline: 'Replacement is worth pricing',
      detail:
        'At this age and cost, a repair may not pay for itself. Compare it with a replacement quote first.',
    };
  }
  if (score >= REPAIR_BELOW) {
    return {
      verdict: 'weigh',
      score,
      usesR22Risk,
      ageDecided: false,
      headline: 'This one could go either way',
      detail:
        'Recent breakdowns and comfort problems should decide it. A technician can give you both prices.',
    };
  }
  return {
    verdict: 'repair',
    score,
    usesR22Risk,
    ageDecided: false,
    headline: 'Repair looks like the better value',
    detail: 'The numbers favor fixing it, as long as this has not become a repeat problem.',
  };
}

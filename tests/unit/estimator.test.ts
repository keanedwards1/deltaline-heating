import { describe, expect, it } from 'vitest';
import { estimate } from '@/lib/estimator';

describe('estimate', () => {
  it('multiplies age by repair cost', () => {
    expect(estimate({ age: 10, repairCost: 250 }).score).toBe(2500);
  });

  it.each([
    [5, 400, 'repair'],
    [10, 299, 'repair'],
    [10, 300, 'weigh'],
    [10, 499, 'weigh'],
    [10, 500, 'replace'],
  ])('age %i at $%i gives %s', (age, repairCost, verdict) => {
    expect(estimate({ age, repairCost }).verdict).toBe(verdict);
  });

  it('leans replace for end-of-life systems with a mid-range score', () => {
    expect(estimate({ age: 15, repairCost: 220 }).verdict).toBe('replace');
    expect(estimate({ age: 14, repairCost: 220 }).verdict).toBe('weigh');
  });

  it('keeps a cheap fix on an old system as a repair', () => {
    expect(estimate({ age: 20, repairCost: 100 }).verdict).toBe('repair');
  });

  it('records when age, not the score, decided on replacing', () => {
    expect(estimate({ age: 15, repairCost: 220 }).ageDecided).toBe(true);
    expect(estimate({ age: 15, repairCost: 500 }).ageDecided).toBe(false);
    expect(estimate({ age: 5, repairCost: 2000 }).ageDecided).toBe(false);
  });

  it('flags R-22 risk only on older systems', () => {
    expect(estimate({ age: 16, repairCost: 100 }).usesR22Risk).toBe(true);
    expect(estimate({ age: 15, repairCost: 100 }).usesR22Risk).toBe(false);
  });
});

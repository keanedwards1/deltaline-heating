/** Standard amortized monthly payment. Rounded to whole dollars because it is only an example. */
export function monthlyPayment(principal: number, apr: number, months: number): number {
  if (principal <= 0 || months <= 0) return 0;
  const rate = apr / 100 / 12;
  if (rate === 0) return Math.round(principal / months);
  return Math.round((principal * rate) / (1 - (1 + rate) ** -months));
}

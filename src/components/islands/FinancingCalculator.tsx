import { useEffect, useState } from 'react';
import { financingPlans, formatMoney } from '@/data/pricing';
import { track } from '@/lib/analytics';
import { monthlyPayment } from '@/lib/financing';

export default function FinancingCalculator() {
  const [cost, setCost] = useState(12000);
  const [down, setDown] = useState(1000);
  const [planId, setPlanId] = useState(financingPlans[1]!.id);
  const plan = financingPlans.find((item) => item.id === planId) ?? financingPlans[0]!;
  const principal = Math.max(cost - down, 0);
  const payment = monthlyPayment(principal, plan.apr, plan.months);

  useEffect(() => {
    const timer = setTimeout(() => track({ name: 'financing_estimate', plan: plan.id }), 800);
    return () => clearTimeout(timer);
  }, [plan.id, cost, down]);

  return (
    <div className="ticket grid gap-8 p-5 pt-8 sm:p-8 sm:pt-10 lg:grid-cols-2 lg:gap-14">
      <div className="space-y-6">
        <div>
          <label htmlFor="fin-cost" className="field-label flex justify-between">
            <span>Project cost</span>
            <output htmlFor="fin-cost" className="num font-bold text-blue-700">
              {formatMoney(cost)}
            </output>
          </label>
          <input
            id="fin-cost"
            type="range"
            min={2000}
            max={30000}
            step={500}
            value={cost}
            onChange={(event) => setCost(Number(event.target.value))}
            className="h-11 w-full accent-blue-700"
          />
        </div>
        <div>
          <label htmlFor="fin-down" className="field-label flex justify-between">
            <span>Down payment</span>
            <output htmlFor="fin-down" className="num font-bold text-blue-700">
              {formatMoney(down)}
            </output>
          </label>
          <input
            id="fin-down"
            type="range"
            min={0}
            max={5000}
            step={100}
            value={down}
            onChange={(event) => setDown(Number(event.target.value))}
            className="h-11 w-full accent-blue-700"
          />
        </div>
        <fieldset>
          <legend className="field-label">Term</legend>
          <div className="grid grid-cols-3 gap-2">
            {financingPlans.map((item) => (
              <label
                key={item.id}
                className={`flex min-h-12 items-center justify-center rounded-md border-[1.5px] px-2 text-center text-sm font-bold ${
                  item.id === planId ? 'border-blue-700 bg-blue-50' : 'border-line bg-white'
                }`}
              >
                <input
                  type="radio"
                  name="plan"
                  value={item.id}
                  checked={item.id === planId}
                  onChange={() => setPlanId(item.id)}
                  className="sr-only"
                />
                {item.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div aria-live="polite">
        <p className="text-sm font-semibold text-ink-soft">Example monthly payment</p>
        <p className="num font-display text-6xl font-extrabold text-blue-800">
          {formatMoney(payment)}
          <span className="font-sans text-xl font-semibold text-ink-soft">/mo</span>
        </p>
        <p className="mt-2 text-sm text-ink-soft">
          Example only: {formatMoney(principal)} financed over {plan.months} months at {plan.apr}%
          APR. This is not a loan offer. Actual rates, terms and approval depend on the lender and
          your credit.
        </p>
        <a href="/book?service=ac-installation" className="btn btn-primary mt-5">
          Get a real quote
        </a>
      </div>
    </div>
  );
}

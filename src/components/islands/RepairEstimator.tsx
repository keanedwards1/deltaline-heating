import { useEffect, useState } from 'react';
import { track } from '@/lib/analytics';
import { estimate, REPAIR_BELOW_SCORE, REPLACE_AT_SCORE, type Verdict } from '@/lib/estimator';

const verdicts: { key: Verdict; label: string; active: string; href: string; cta: string }[] = [
  {
    key: 'repair',
    label: 'Repair it',
    active: 'bg-success text-white',
    href: '/book?service=ac-repair',
    cta: 'Book a repair visit',
  },
  {
    key: 'weigh',
    label: 'Either way',
    active: 'bg-amber-400 text-ink',
    href: '/book?service=ac-repair',
    cta: 'Get both prices',
  },
  {
    key: 'replace',
    label: 'Replace it',
    active: 'bg-blue-700 text-white',
    href: '/book?service=ac-installation',
    cta: 'Get a replacement quote',
  },
];

const number = (value: number) => value.toLocaleString('en-US');

export default function RepairEstimator() {
  const [age, setAge] = useState(11);
  const [repairCost, setRepairCost] = useState(400);
  const result = estimate({ age, repairCost });
  const verdict = verdicts.find((item) => item.key === result.verdict)!;

  useEffect(() => {
    const timer = setTimeout(
      () => track({ name: 'estimator_result', verdict: result.verdict }),
      800,
    );
    return () => clearTimeout(timer);
  }, [result.verdict]);

  return (
    <div className="ticket grid gap-8 p-5 pt-8 sm:p-8 sm:pt-10 lg:grid-cols-2 lg:gap-14">
      <div className="space-y-7">
        <div>
          <label htmlFor="est-age" className="field-label flex justify-between">
            <span>How old is your system?</span>
            <output htmlFor="est-age" className="num font-bold text-blue-700">
              {age} years
            </output>
          </label>
          <input
            id="est-age"
            type="range"
            min={1}
            max={30}
            value={age}
            onChange={(event) => setAge(Number(event.target.value))}
            className="h-11 w-full accent-blue-700"
          />
        </div>
        <div>
          <label htmlFor="est-cost" className="field-label flex justify-between">
            <span>What’s the repair quote?</span>
            <output htmlFor="est-cost" className="num font-bold text-blue-700">
              ${number(repairCost)}
            </output>
          </label>
          <input
            id="est-cost"
            type="range"
            min={100}
            max={3000}
            step={50}
            value={repairCost}
            onChange={(event) => setRepairCost(Number(event.target.value))}
            className="h-11 w-full accent-blue-700"
          />
        </div>
      </div>

      <div aria-live="polite">
        <ul className="grid grid-cols-3 gap-1" aria-label="Our suggestion">
          {verdicts.map((item) => {
            const active = item.key === result.verdict;
            return (
              <li
                key={item.key}
                aria-current={active ? 'true' : undefined}
                className={`rounded-sm px-2 py-2.5 text-center text-sm font-bold transition-colors duration-500 sm:text-base ${active ? item.active : 'bg-blue-50 text-ink-soft'}`}
              >
                {item.label}
              </li>
            );
          })}
        </ul>
        <h3 key={result.verdict} className="fade-in mt-4 text-2xl font-extrabold">
          {result.headline}
        </h3>
        <p className="mt-2 text-ink-soft">{result.detail}</p>
        <p className="mt-3 border-l-[3px] border-amber-400 pl-3 text-sm text-ink-soft">
          <strong className="text-ink">How we worked it out:</strong> a common rule of thumb
          multiplies age by repair cost. Yours is {age} × ${number(repairCost)} ={' '}
          {number(result.score)}. Under {number(REPAIR_BELOW_SCORE)} usually favors a repair, and{' '}
          {number(REPLACE_AT_SCORE)} or more usually favors replacing.
          {result.ageDecided && ' At 15 years or older, we lean toward replacing sooner.'}
          {result.usesR22Risk &&
            ' Systems this old may also use R-22 refrigerant, which is no longer produced.'}
        </p>
        <a href={`${verdict.href}&age=${age}&quote=${repairCost}`} className="btn btn-primary mt-5">
          {verdict.cta}
        </a>
      </div>
    </div>
  );
}

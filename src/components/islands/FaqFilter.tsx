import { useState } from 'react';
import type { Faq, FaqCategory } from '@/data/faqs';

const categories: FaqCategory[] = ['Pricing', 'Scheduling', 'Repairs', 'New systems', 'About us'];

export default function FaqFilter({ faqs }: { faqs: Faq[] }) {
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();
  const matches = faqs.filter((faq) => `${faq.q} ${faq.a}`.toLowerCase().includes(term));
  const groups = categories
    .map((category) => ({ category, items: matches.filter((faq) => faq.category === category) }))
    .filter((group) => group.items.length);

  return (
    <div>
      <label htmlFor="faq-search" className="field-label">
        Search our answers
      </label>
      <input
        id="faq-search"
        type="search"
        className="field max-w-xl"
        placeholder="e.g. warranty, permit, financing"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p role="status" className="mt-2 text-sm text-ink-soft">
        {term ? `${matches.length} ${matches.length === 1 ? 'answer' : 'answers'} found` : ''}
      </p>
      <div className="mt-6 space-y-9">
        {groups.map(({ category, items }) => (
          <section key={category}>
            <h2 className="t-eyebrow">{category}</h2>
            <div className="mt-3 grid gap-3 lg:grid-cols-2">
              {items.map((faq) => (
                <details key={faq.q} className="faq card self-start !rounded-md !shadow-none">
                  <summary className="flex min-h-14 cursor-pointer items-center px-5 py-3 font-bold">
                    {faq.q}
                  </summary>
                  <p className="px-5 pb-5 text-ink-soft">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
        {term && !groups.length && (
          <p>
            No matches yet.{' '}
            <a className="link" href="/contact">
              Ask us directly
            </a>{' '}
            and we’ll help.
          </p>
        )}
      </div>
    </div>
  );
}

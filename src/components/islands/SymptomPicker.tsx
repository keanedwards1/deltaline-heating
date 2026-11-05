import { useStore } from '@nanostores/react';
import { useState } from 'react';
import { regionMeta, telHref } from '@/data/regionMeta';
import { symptoms, urgencyLabel, type Urgency } from '@/data/symptoms';
import { track } from '@/lib/analytics';
import { $region } from '@/lib/region';

const urgencyStyle: Record<Urgency, string> = {
  urgent: 'text-urgent',
  soon: 'text-amber-800',
  routine: 'text-success',
};

export default function SymptomPicker() {
  const { phone } = regionMeta[useStore($region)];
  const [selectedId, setSelectedId] = useState(symptoms[0]!.id);
  const selected = symptoms.find((symptom) => symptom.id === selectedId) ?? symptoms[0]!;

  function select(id: string) {
    const symptom = symptoms.find((item) => item.id === id);
    setSelectedId(id);
    if (symptom) track({ name: 'symptom_select', symptom: id, urgency: symptom.urgency });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
      <div
        role="group"
        aria-label="Choose what your system is doing"
        className="flex flex-wrap content-start gap-2.5"
      >
        {symptoms.map((symptom) => {
          const active = symptom.id === selected.id;
          return (
            <button
              key={symptom.id}
              type="button"
              aria-pressed={active}
              onClick={() => select(symptom.id)}
              className={`min-h-12 rounded-md border-[1.5px] px-4 py-2 text-left font-bold transition-colors ${
                active
                  ? 'border-blue-700 bg-blue-700 text-white'
                  : 'border-line bg-white hover:border-blue-700 hover:text-blue-700'
              }`}
            >
              {symptom.label}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="ticket p-5 pt-7 sm:p-7 sm:pt-9">
        <p className="text-sm font-semibold text-ink-soft">Service ticket</p>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
          <h3 className="t-h3 text-2xl">{selected.label}</h3>
          <span key={selected.id} className={`stamp ${urgencyStyle[selected.urgency]}`}>
            {urgencyLabel[selected.urgency]}
          </span>
        </div>
        {selected.safety && (
          <p role="alert" className="mt-4 rounded-sm bg-urgent-soft p-3 font-bold text-urgent">
            {selected.safety}
          </p>
        )}
        <dl key={selected.id} className="fade-in mt-4 space-y-3">
          <div>
            <dt className="text-sm font-bold text-ink-soft">Likely cause</dt>
            <dd>{selected.cause}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold text-ink-soft">What to try first</dt>
            <dd>{selected.tryFirst}</dd>
          </div>
        </dl>
        {selected.urgency === 'urgent' ? (
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={telHref(phone)}
              data-phone-fixed
              className="btn btn-primary num w-full sm:w-auto"
              onClick={() => track({ name: 'urgent_path', action: 'call' })}
            >
              Call {phone}
            </a>
            <a className="link" href={`/book?service=${selected.service}&symptom=${selected.id}`}>
              Can’t call? Request a callback
            </a>
          </div>
        ) : (
          <a
            href={`/book?service=${selected.service}&symptom=${selected.id}`}
            className="btn btn-primary mt-5 w-full sm:w-auto"
          >
            Book a visit for this
          </a>
        )}
      </div>
    </div>
  );
}

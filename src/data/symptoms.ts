export type Urgency = 'urgent' | 'soon' | 'routine';

export interface Symptom {
  id: string;
  label: string;
  service: string;
  urgency: Urgency;
  cause: string;
  tryFirst: string;
  safety?: string;
}

export const symptoms: Symptom[] = [
  {
    id: 'warm-air',
    label: 'Blowing warm air',
    service: 'ac-repair',
    urgency: 'soon',
    cause: 'Often a failed capacitor, a dirty coil or low refrigerant from a leak.',
    tryFirst:
      'Check the thermostat is on Cool, replace a dirty filter and confirm the outdoor unit is running.',
  },
  {
    id: 'wont-turn-on',
    label: 'Won’t turn on',
    service: 'ac-repair',
    urgency: 'soon',
    cause:
      'Commonly a tripped breaker, a dead thermostat or a control board or safety switch fault.',
    tryFirst:
      'Check thermostat batteries and reset the breaker once. If it trips again, leave it off.',
  },
  {
    id: 'no-heat',
    label: 'No heat',
    service: 'heating-repair',
    urgency: 'soon',
    cause: 'Usually an ignition problem, a dirty flame sensor, or a safety switch doing its job.',
    tryFirst: 'Check the thermostat is on Heat and the furnace switch and door panel are in place.',
  },
  {
    id: 'strange-noise',
    label: 'Strange noises',
    service: 'ac-repair',
    urgency: 'soon',
    cause:
      'Rattles point to loose panels, squeals to a blower motor or belt, and grinding to worn bearings.',
    tryFirst: 'If it sounds like metal grinding, turn the system off to avoid further damage.',
  },
  {
    id: 'water-leak',
    label: 'Water leak',
    service: 'ac-repair',
    urgency: 'soon',
    cause: 'Most leaks come from a clogged condensate drain or a frozen coil that is thawing.',
    tryFirst:
      'Turn the system off, put down a bucket and towels, and keep water away from electrical parts.',
  },
  {
    id: 'high-bills',
    label: 'High energy bills',
    service: 'hvac-maintenance',
    urgency: 'routine',
    cause:
      'Dirty coils, leaky ducts, an aging system or poor thermostat settings are the usual reasons.',
    tryFirst:
      'Replace the filter and review your thermostat schedule. A tune-up is the next best step.',
  },
  {
    id: 'smell',
    label: 'Gas or burning smell',
    service: 'emergency-service',
    urgency: 'urgent',
    cause:
      'This could be a gas leak, an overheated motor or an electrical fault. Treat it as serious.',
    tryFirst: 'Turn the system off only if it is safe to do so, and do not try to fix it yourself.',
    safety:
      'If you smell gas or your carbon monoxide alarm sounds, leave your home now. Call 911 or your gas utility from outside.',
  },
];

export const urgencyLabel: Record<Urgency, string> = {
  urgent: 'Call now',
  soon: 'Book soon',
  routine: 'Book when convenient',
};

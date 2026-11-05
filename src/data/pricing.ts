/** Sample prices. Replace every figure with real numbers before launch. */
export const diagnosticFee = {
  amount: 99,
  afterHoursAmount: 149,
  note: 'Credited toward the repair if you go ahead.',
};

export interface PriceRange {
  label: string;
  from: number;
  to: number;
  note: string;
}

export const priceRanges: Record<string, PriceRange> = {
  'ac-repair': {
    label: 'Typical repair',
    from: 150,
    to: 1200,
    note: 'Most repairs are capacitors, motors, contactors or leaks.',
  },
  'ac-installation': {
    label: 'New central AC',
    from: 7500,
    to: 16000,
    note: 'Depends on size, efficiency and any duct work.',
  },
  'heat-pumps': {
    label: 'New heat pump system',
    from: 11000,
    to: 24000,
    note: 'Depends on size, ducts and electrical work.',
  },
  'ductless-mini-splits': {
    label: 'Ductless system',
    from: 4500,
    to: 14000,
    note: 'One zone at the low end, several zones at the high end.',
  },
  'heating-repair': {
    label: 'Typical repair',
    from: 150,
    to: 1000,
    note: 'Most repairs are ignition, sensors, motors or controls.',
  },
  'furnace-installation': {
    label: 'New furnace',
    from: 5000,
    to: 11000,
    note: 'Depends on size, efficiency and venting.',
  },
  'radiant-heating': {
    label: 'Typical repair',
    from: 250,
    to: 1500,
    note: 'Boiler or pump work. Slab leaks are quoted after testing.',
  },
  'hvac-maintenance': {
    label: 'Tune-up',
    from: 89,
    to: 149,
    note: 'Per system. Parts and repairs are extra.',
  },
  'emergency-service': {
    label: 'After-hours visit',
    from: 149,
    to: 149,
    note: 'Diagnostic fee outside office hours. Repairs are quoted first.',
  },
};

export const priceFactors = [
  {
    title: 'System size',
    body: 'Larger homes need more capacity, and we size from a load calculation rather than a guess.',
  },
  { title: 'Efficiency', body: 'Higher-efficiency equipment costs more up front and less to run.' },
  { title: 'Ducts and electrical', body: 'Leaky ducts or a full electrical panel can add work.' },
  { title: 'Access', body: 'Tight attics, rooftops and crawlspaces take more time and care.' },
];

export interface InstallTier {
  name: string;
  summary: string;
  features: string[];
  popular?: boolean;
}

export const installTiers: InstallTier[] = [
  {
    name: 'Good',
    summary: 'Reliable, single-speed comfort',
    features: ['Meets current efficiency rules', 'Standard thermostat', 'Manufacturer warranty'],
  },
  {
    name: 'Better',
    summary: 'Quieter, more even temperatures',
    features: [
      'Two-stage operation',
      'Smart thermostat',
      'Lower running costs',
      'Extended labor cover',
    ],
    popular: true,
  },
  {
    name: 'Best',
    summary: 'Top efficiency and quietest running',
    features: [
      'Variable-speed operation',
      'Best humidity control',
      'Lowest running costs',
      'Longest labor cover',
    ],
  },
];

export interface FinancingPlan {
  id: string;
  label: string;
  months: number;
  apr: number;
}

/** Placeholder terms. Replace with your lender's real plans and approved wording. */
export const financingPlans: FinancingPlan[] = [
  { id: 'm36', label: '36 months', months: 36, apr: 7.99 },
  { id: 'm60', label: '60 months', months: 60, apr: 8.99 },
  { id: 'm120', label: '120 months', months: 120, apr: 9.99 },
];

export const formatMoney = (value: number) => `$${Math.round(value).toLocaleString('en-US')}`;

export const formatRange = ({ from, to }: Pick<PriceRange, 'from' | 'to'>) =>
  from === to ? formatMoney(from) : `${formatMoney(from)} to ${formatMoney(to)}`;

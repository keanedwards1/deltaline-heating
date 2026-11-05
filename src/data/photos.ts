export interface Photo {
  /** Pexels photo id, kept so the source can be traced. */
  id: number;
  alt: string;
  position?: string;
  /** Crops in from the top, for cutting third-party branding out of the bottom edge. */
  zoom?: number;
}

/**
 * Stock photos from Pexels. Each key matches a file in src/assets/photos, and Astro generates the
 * web versions at build time. Sources are in src/assets/photos/CREDITS.md. They don't show your
 * team or work, so swap them for real job photos before launch.
 */
export const photos = {
  hydronicPipes: {
    id: 29226620,
    alt: 'Gloved hands fitting a hot-water heating connection',
  },
  technicianAtCondenser: {
    id: 32497161,
    zoom: 1.22,
    alt: 'Technician checking an outdoor air conditioning unit beside a white clapboard home',
  },
  technicianGauges: {
    id: 5463575,
    position: '30% center',
    alt: 'Technician testing an outdoor air conditioner with a digital meter',
  },
  meterCloseUp: {
    id: 5463580,
    position: 'center 65%',
    alt: 'Close-up of hands testing an air conditioner connection with a meter',
  },
  heatingService: {
    id: 7859953,
    alt: 'Gloved hands adjusting the controls on a home heating system',
  },
  gasFlame: { id: 6126281, alt: 'Clean blue gas flame' },
  heatPump: {
    id: 20046694,
    alt: 'Outdoor heat pump unit on a tidy home patio',
  },
  ductless: {
    id: 38788452,
    alt: 'White ductless mini-split unit mounted high on an interior wall',
  },
  thermostat: {
    id: 36818203,
    alt: 'Hand adjusting a modern wall thermostat',
  },
  thermostatVisit: {
    id: 34558045,
    position: '80% center',
    alt: 'Technician checking a wall thermostat in a bright home',
  },
  familyAtHome: {
    id: 8054853,
    alt: 'Family relaxing together in a comfortable living room',
  },
  bayArea: {
    id: 1141853,
    alt: 'Golden Gate Bridge at dusk with fog rolling behind the hills',
  },
  valleyHome: {
    id: 5785100,
    alt: 'Single-story home under a clear blue sky in Elk Grove, California',
  },
  valleyField: {
    id: 30358089,
    alt: 'Harvested farm field glowing gold under a hazy Valley sky',
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export const servicePhotos: Record<string, PhotoKey> = {
  'ac-repair': 'technicianGauges',
  'ac-installation': 'technicianAtCondenser',
  'heat-pumps': 'heatPump',
  'ductless-mini-splits': 'ductless',
  'heating-repair': 'heatingService',
  'radiant-heating': 'hydronicPipes',
  'furnace-installation': 'gasFlame',
  'hvac-maintenance': 'thermostat',
  'emergency-service': 'meterCloseUp',
};

export const regionPhotos: Record<string, PhotoKey> = {
  'bay-area': 'bayArea',
  'central-valley': 'valleyHome',
};

export const postPhotos: Record<string, PhotoKey> = {
  'repair-or-replace-your-ac': 'meterCloseUp',
  'heat-pump-in-california': 'heatPump',
  'prepare-for-valley-heat': 'valleyField',
  'radiant-heat-eichler-homes': 'hydronicPipes',
  'how-to-read-an-hvac-estimate': 'technicianAtCondenser',
  'why-your-furnace-smells-on-first-use': 'gasFlame',
  'lower-your-summer-cooling-bill': 'thermostat',
  'wildfire-smoke-and-your-hvac': 'familyAtHome',
};

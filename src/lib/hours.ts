import { site } from '@/data/site';

const TIME_ZONE = 'America/Los_Angeles';

export interface OpenStatus {
  open: boolean;
  label: string;
}

function pacificParts(now: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    weekday: 'short',
    hour: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now);
  return {
    day: parts.find((part) => part.type === 'weekday')?.value ?? '',
    hour: Number(parts.find((part) => part.type === 'hour')?.value),
  };
}

const twelveHour = (hour: number) => `${hour % 12 || 12}${hour < 12 ? 'am' : 'pm'}`;

/** Worked out in Pacific time, so it stays right for visitors in other time zones. */
export function openStatus(now: Date): OpenStatus {
  const { day, hour } = pacificParts(now);
  const { days, opensAt, closesAt } = site.hours.schedule;
  const open = (days as readonly string[]).includes(day) && hour >= opensAt && hour < closesAt;
  return open
    ? { open, label: `Office open until ${twelveHour(closesAt)}` }
    : { open, label: 'Office closed. Emergency line open.' };
}

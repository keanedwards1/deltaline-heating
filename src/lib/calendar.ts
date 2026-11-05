export interface CalendarVisit {
  date: string;
  startHour: number;
  endHour: number;
  title: string;
  description: string;
}

const stamp = (date: string, hour: number) =>
  `${date.replaceAll('-', '')}T${String(hour).padStart(2, '0')}0000`;

/** A small .ics file. Times stay in Pacific so they're right wherever the customer opens it. */
export const buildIcs = ({ date, startHour, endHour, title, description }: CalendarVisit) =>
  [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Deltaline//Booking//EN',
    'BEGIN:VEVENT',
    `UID:${date}-${startHour}@deltaline`,
    `DTSTAMP:${stamp(date, startHour)}Z`,
    `DTSTART;TZID=America/Los_Angeles:${stamp(date, startHour)}`,
    `DTEND;TZID=America/Los_Angeles:${stamp(date, endHour)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

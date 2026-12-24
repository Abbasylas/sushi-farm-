// Opening-hours logic, always worked out in the restaurant's timezone.
export type Hours = { opens: string; closes: string };

const toMinutes = (time: string) => {
  const [h = 0, m = 0] = time.split(':').map(Number);
  return h * 60 + m;
};

export function minutesNow(now: Date, timezone: string): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return get('hour') * 60 + get('minute');
}

export function isOpen(hours: Hours, now: Date, timezone: string): boolean {
  const t = minutesNow(now, timezone);
  const opens = toMinutes(hours.opens);
  const closes = toMinutes(hours.closes);
  // Closing after midnight wraps round to the next day.
  return closes > opens ? t >= opens && t < closes : t >= opens || t < closes;
}

export function formatTime(time: string): string {
  const [h = 0, m = 0] = time.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h % 24 < 12 ? 'AM' : 'PM'}`;
}

export const formatHours = (hours: Hours) => `${formatTime(hours.opens)} to ${formatTime(hours.closes)}`;

export type Status = { open: boolean; text: string };

/** One line for the whole restaurant. Names the branches if their hours ever differ. */
export function restaurantStatus(branches: readonly (Hours & { name: string })[], now: Date, timezone: string): Status {
  const first = branches[0];
  if (!first) return { open: false, text: '' };
  const same = branches.every((b) => b.opens === first.opens && b.closes === first.closes);
  if (same) {
    const open = isOpen(first, now, timezone);
    return {
      open,
      text: open ? `Open now, until ${formatTime(first.closes)}` : `Closed, opens at ${formatTime(first.opens)}`,
    };
  }
  const openNames = branches.filter((b) => isOpen(b, now, timezone)).map((b) => b.name);
  if (openNames.length === 0) return { open: false, text: 'Closed now, see each branch for hours' };
  if (openNames.length === branches.length) return { open: true, text: 'All branches open now' };
  return { open: true, text: `Open now in ${new Intl.ListFormat('en').format(openNames)}` };
}

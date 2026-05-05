export type DayHours = { day: string; open: [number, number][] };

export const hoursData: DayHours[] = [
  { day: 'Montag',     open: [[8.5, 12.5], [14, 18]] },
  { day: 'Dienstag',   open: [[8.5, 12.5], [14, 18]] },
  { day: 'Mittwoch',   open: [[8.5, 12.5], [14, 18]] },
  { day: 'Donnerstag', open: [[8.5, 12.5], [14, 18]] },
  { day: 'Freitag',    open: [[8.5, 12.5], [14, 18]] },
  { day: 'Samstag',    open: [[8.5, 12.5]] },
  { day: 'Sonntag',    open: [] },
];

export const fmt = (h: number) => {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
};

export type Status = { open: boolean; label: string; detail: string };

export function currentStatus(now = new Date()): Status {
  const idx = now.getDay() === 0 ? 6 : now.getDay() - 1;
  const h = now.getHours() + now.getMinutes() / 60;
  const slots = hoursData[idx].open;
  const cur = slots.find(([a, b]) => h >= a && h < b);
  const next = slots.find(([a]) => a > h);
  if (cur)  return { open: true,  label: 'Jetzt geöffnet', detail: `schließt um ${fmt(cur[1])}` };
  if (next) return { open: false, label: 'Derzeit geschlossen', detail: `öffnet um ${fmt(next[0])}` };
  return { open: false, label: 'Heute geschlossen', detail: 'morgen wieder für Sie da' };
}

export function todayIndex(now = new Date()) {
  return now.getDay() === 0 ? 6 : now.getDay() - 1;
}

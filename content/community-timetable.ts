
/*
 * The Community Centre timetable from Team Screen, the live feed behind the office screens
 * (GET https://team.toynbeehall.org.uk/screen/api/display/community-centre, `activities`).
 * Fetched on the server and cached for five minutes. Times are London times. A session stays listed until it
 * finishes, then the next one comes into view, so on a Friday the list already shows the following week.
 */

type FeedActivity = {
  id: string; name: string; location?: string; audience?: string; joining?: string;
  day: number; start: string; end: string; repeat?: string;
  startDate?: string; endDate?: string; anchorDate?: string; cancelledDates?: string[];
  enabled?: boolean; icon?: string; iconUrl?: string | null;
};

export type TimetableSession = {
  id: string; name: string; date: string; start: string; end: string;
  audience?: string; location?: string; joining?: string; icon?: string;
};
export type TimetableDay = { date: string; label: string; sessions: TimetableSession[] };

const cacheSeconds = 300;
/* How far ahead to look for sessions */
const lookAheadDays = 42;

/* Today's date and the time now in London, as "YYYY-MM-DD" and "HH:MM" */
function londonNow(now = new Date()) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(now).map(part => [part.type, part.value]));
  return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}` };
}

/* Calendar arithmetic on plain dates (no time zone involved) */
const toDay = (date: string) => Date.UTC(+date.slice(0, 4), +date.slice(5, 7) - 1, +date.slice(8, 10)) / 86_400_000;
const fromDay = (day: number) => new Date(day * 86_400_000).toISOString().slice(0, 10);
const weekday = (date: string) => new Date(toDay(date) * 86_400_000).getUTCDay();
const isDate = (value?: string): value is string => !!value && /^\d{4}-\d{2}-\d{2}$/.test(value);
const isTime = (value?: string): value is string => !!value && /^\d{2}:\d{2}$/.test(value);

function runsOn(activity: FeedActivity, date: string) {
  if (activity.enabled === false || !isTime(activity.start) || !isTime(activity.end)) return false;
  if (isDate(activity.startDate) && date < activity.startDate) return false;
  if (isDate(activity.endDate) && date > activity.endDate) return false;
  if (activity.cancelledDates?.includes(date)) return false;
  const anchor = isDate(activity.anchorDate) ? activity.anchorDate : isDate(activity.startDate) ? activity.startDate : undefined;
  const repeat = (activity.repeat ?? 'weekly').toLowerCase();
  if (repeat === 'once' || repeat === 'none' || repeat === 'one-off') return date === anchor;
  /* Day numbers as on the screen: 0 or 7 Sunday, 1 Monday … 6 Saturday */
  if (weekday(date) !== activity.day % 7) return false;
  if (repeat === 'fortnightly') {
    if (!anchor) return true;
    const weeks = Math.floor((toDay(date) - toDay(anchor)) / 7);
    return weeks % 2 === 0;
  }
  if (repeat === 'monthly') {
    /* The same week of the month as the anchor date, such as the second Tuesday */
    if (!anchor) return true;
    return Math.ceil(+date.slice(8, 10) / 7) === Math.ceil(+anchor.slice(8, 10) / 7);
  }
  return true;
}

/* The built-in icons are served as plain text, so they are fetched here and passed to the page as image data */
async function iconFor(activity: FeedActivity, feedUrl: string) {
  if (activity.iconUrl) {
    try { return new URL(activity.iconUrl, feedUrl).toString(); } catch { return undefined; }
  }
  if (!activity.icon || !/^[A-Za-z0-9_-]+$/.test(activity.icon)) return undefined;
  try {
    const response = await fetch(new URL(`/screen/community-icons/${activity.icon}.svg`, feedUrl), { next: { revalidate: 86_400 } });
    if (!response.ok) return undefined;
    const svg = (await response.text()).trim();
    if (!svg.startsWith('<svg') || /<script|on\w+\s*=|<foreignObject|href\s*=\s*["']?(?!#)/i.test(svg)) return undefined;
    return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
  } catch {
    return undefined;
  }
}

const dayLabel = (date: string) => new Date(toDay(date) * 86_400_000).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });

/** The next `count` sessions (including any running now), grouped by day; undefined if the feed can't be read */
export async function upcomingSessions(feedUrl: string, count = 3, now = new Date()): Promise<TimetableDay[] | undefined> {
  let activities: FeedActivity[];
  try {
    const response = await fetch(feedUrl, { next: { revalidate: cacheSeconds }, headers: { accept: 'application/json' } });
    if (!response.ok) return undefined;
    const data = await response.json();
    if (!Array.isArray(data?.activities)) return undefined;
    activities = data.activities;
  } catch {
    return undefined;
  }

  const today = londonNow(now);
  const found: Array<{ activity: FeedActivity; date: string }> = [];
  for (let offset = 0; offset < lookAheadDays && found.length < count; offset += 1) {
    const date = fromDay(toDay(today.date) + offset);
    activities
      .filter(activity => runsOn(activity, date) && (date > today.date || activity.end > today.time))
      .sort((a, b) => a.start.localeCompare(b.start) || a.end.localeCompare(b.end) || a.name.localeCompare(b.name))
      .forEach(activity => { if (found.length < count) found.push({ activity, date }); });
  }

  const sessions = await Promise.all(found.map(async ({ activity, date }) => ({
    id: `${activity.id}-${date}`, name: activity.name, date, start: activity.start, end: activity.end,
    audience: activity.audience || undefined, location: activity.location || undefined, joining: activity.joining || undefined,
    icon: await iconFor(activity, feedUrl),
  })));
  return sessions.reduce<TimetableDay[]>((days, session) => {
    const day = days.at(-1);
    if (day?.date === session.date) day.sessions.push(session);
    else days.push({ date: session.date, label: dayLabel(session.date), sessions: [session] });
    return days;
  }, []);
}

/* "14:00" → "2pm", "14:50" → "2.50pm", "12:00" → "12pm" */
export function formatTime(time: string) {
  const [hours, minutes] = time.split(':').map(Number);
  const hour = hours % 12 || 12;
  return `${hour}${minutes ? `.${String(minutes).padStart(2, '0')}` : ''}${hours < 12 ? 'am' : 'pm'}`;
}

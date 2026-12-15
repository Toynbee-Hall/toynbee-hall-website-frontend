import type { CentreClosure } from './types';
import localTimetable from './community-centre-activities.json';

/*
 * The Community Centre timetable from Team Screen, the live feed behind the office screens
 * (GET https://team.toynbeehall.org.uk/screen/api/display/community-centre, `activities`).
 * Fetched on the server and cached for five minutes. Times are London times. The dated sessions are worked out once
 * here (start and end dates, weekly, fortnightly or monthly repeats, and cancelled dates) and used by both the homepage
 * "What's on" list (`upcomingSessions`) and the two-week timetable on /whats-on/ (`fortnightTimetable`), so a change in
 * Team Screen shows in both. A session stays listed until it finishes. While content/community-centre-activities.json
 * lists any activities, they are shown instead of the feed's (with the feed's icons); empty it to use Team Screen again.
 */

type FeedActivity = {
  id: string; name: string; location?: string; audience?: string; joining?: string;
  day: number; start: string; end: string; repeat?: string;
  startDate?: string; endDate?: string; anchorDate?: string; cancelledDates?: string[];
  enabled?: boolean; icon?: string; iconUrl?: string | null;
};

export type TimetableSession = {
  id: string; name: string; date: string; start: string; end: string;
  audience?: string; location?: string; joining?: string; icon?: string; fortnightly?: boolean;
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

const closureOn = (closures: CentreClosure[] | undefined, date: string) =>
  closures?.find(closure => isDate(closure.from) && isDate(closure.to) && date >= closure.from && date <= closure.to);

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

/* Stand-in activities kept in content/community-centre-activities.json while Team Screen can't be updated */
const localActivities = localTimetable.activities as FeedActivity[];
const sameActivity = (a: string, b: string) => {
  const [x, y] = [a.toLowerCase(), b.toLowerCase()];
  return x.startsWith(y) || y.startsWith(x);
};

/**
 * The activities to show: the local list when it has any, with icons from the matching Team Screen activity by name,
 * otherwise the Team Screen feed. Undefined if neither can be read.
 */
async function loadActivities(feedUrl: string): Promise<FeedActivity[] | undefined> {
  const feed = await loadFeed(feedUrl);
  if (!localActivities.length) return feed;
  return localActivities.map(activity => {
    if (activity.icon || activity.iconUrl) return activity;
    const match = feed?.find(item => sameActivity(item.name, activity.name));
    return match ? { ...activity, icon: match.icon, iconUrl: match.iconUrl } : activity;
  });
}

/** The activities in the Team Screen feed; undefined if it can't be read */
async function loadFeed(feedUrl: string): Promise<FeedActivity[] | undefined> {
  try {
    const response = await fetch(feedUrl, { next: { revalidate: cacheSeconds }, headers: { accept: 'application/json' } });
    if (!response.ok) return undefined;
    const data = await response.json();
    return Array.isArray(data?.activities) ? data.activities : undefined;
  } catch {
    return undefined;
  }
}

/* The activities that run on a date, in time order; none while the centre is closed */
const runningOn = (activities: FeedActivity[], date: string, closures?: CentreClosure[]) => closureOn(closures, date) ? [] : activities
  .filter(activity => runsOn(activity, date))
  .sort((a, b) => a.start.localeCompare(b.start) || a.end.localeCompare(b.end) || a.name.localeCompare(b.name));

/* The screen adds the place to some names, such as "Community Saunas — Hackney"; the location is shown separately */
const cleanName = (name: string, location?: string) =>
  location ? name.replace(new RegExp(`\\s*[—–-]\\s*${location.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i'), '') : name;

async function toSession(activity: FeedActivity, date: string, feedUrl: string): Promise<TimetableSession> {
  return {
    id: `${activity.id}-${date}`, name: cleanName(activity.name, activity.location), date, start: activity.start, end: activity.end,
    audience: activity.audience || undefined, location: activity.location || undefined, joining: activity.joining || undefined,
    icon: await iconFor(activity, feedUrl), fortnightly: (activity.repeat ?? '').toLowerCase() === 'fortnightly' || undefined,
  };
}

const notFinished = (date: string, end: string, today: { date: string; time: string }) => date > today.date || (date === today.date && end > today.time);

/** The next `count` sessions (including any running now), grouped by day; undefined if the feed can't be read */
export async function upcomingSessions(feedUrl: string, count = 3, closures?: CentreClosure[], now = new Date()): Promise<TimetableDay[] | undefined> {
  const activities = await loadActivities(feedUrl);
  if (!activities) return undefined;

  const today = londonNow(now);
  const found: Array<{ activity: FeedActivity; date: string }> = [];
  for (let offset = 0; offset < lookAheadDays && found.length < count; offset += 1) {
    const date = fromDay(toDay(today.date) + offset);
    runningOn(activities, date, closures)
      .filter(activity => notFinished(date, activity.end, today))
      .forEach(activity => { if (found.length < count) found.push({ activity, date }); });
  }

  const sessions = await Promise.all(found.map(({ activity, date }) => toSession(activity, date, feedUrl)));
  return sessions.reduce<TimetableDay[]>((days, session) => {
    const day = days.at(-1);
    if (day?.date === session.date) day.sessions.push(session);
    else days.push({ date: session.date, label: dayLabel(session.date), sessions: [session] });
    return days;
  }, []);
}

/** past: before today, or today once every session has finished; next: the first day with a session still to come (`today` if that is today) */
export type DayStatus = 'past' | 'today' | 'next' | 'upcoming';
export type FortnightDay = { date: string; weekday: string; dayOfMonth: number; month: string; isToday: boolean; status: DayStatus; sessions: TimetableSession[] };
/** `closed`: the notice of a closure that covers the whole working week (Monday to Friday) */
export type FortnightWeek = { label: string; range: string; days: FortnightDay[]; closed?: string };

const monthName = (date: string, style: 'long' | 'short') => new Date(toDay(date) * 86_400_000).toLocaleDateString('en-GB', { month: style, timeZone: 'UTC' });
/* "7 to 13 December", or "28 December to 3 January" across months */
const weekRange = (first: string, last: string) => first.slice(5, 7) === last.slice(5, 7)
  ? `${+first.slice(8, 10)} to ${+last.slice(8, 10)} ${monthName(last, 'long')}`
  : `${+first.slice(8, 10)} ${monthName(first, 'long')} to ${+last.slice(8, 10)} ${monthName(last, 'long')}`;

/**
 * Two weeks of sessions, Monday to Sunday, with only the days that have sessions. It starts with this week, or with
 * next week once this week's last session has finished, so people are always led to the next open day.
 * Undefined if the feed can't be read.
 */
export async function fortnightTimetable(feedUrl: string, closures?: CentreClosure[], now = new Date()): Promise<FortnightWeek[] | undefined> {
  const activities = await loadActivities(feedUrl);
  if (!activities) return undefined;

  const today = londonNow(now);
  const thisMonday = toDay(today.date) - ((weekday(today.date) + 6) % 7);
  const datesFrom = (monday: number) => Array.from({ length: 7 }, (_, i) => fromDay(monday + i));
  const stillToCome = datesFrom(thisMonday).some(date => runningOn(activities, date, closures).some(activity => notFinished(date, activity.end, today)));
  const firstMonday = stillToCome ? thisMonday : thisMonday + 7;
  const labels = stillToCome ? ['This week', 'Next week'] : ['Next week', 'The week after'];

  let nextOpen: string | undefined;
  return Promise.all([firstMonday, firstMonday + 7].map(async (monday, index) => {
    const dates = datesFrom(monday);
    const days = await Promise.all(dates.map(async date => {
      const running = runningOn(activities, date, closures);
      if (!running.length) return undefined;
      const open = running.some(activity => notFinished(date, activity.end, today));
      let status: DayStatus = open ? 'upcoming' : 'past';
      if (open && !nextOpen) { nextOpen = date; status = date === today.date ? 'today' : 'next'; }
      return {
        date, weekday: new Date(toDay(date) * 86_400_000).toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' }),
        dayOfMonth: +date.slice(8, 10), month: monthName(date, 'short'), isToday: date === today.date, status,
        sessions: await Promise.all(running.map(activity => toSession(activity, date, feedUrl))),
      };
    }));
    const weekClosure = closureOn(closures, dates[0]);
    const closed = weekClosure && dates.slice(0, 5).every(date => closureOn(closures, date) === weekClosure) ? weekClosure.notice : undefined;
    return { label: labels[index], range: weekRange(dates[0], dates[6]), days: days.filter((day): day is FortnightDay => !!day), closed };
  }));
}

/** The notices of closures that haven't ended yet, in London time */
export const closureNotices = (closures: CentreClosure[] | undefined, now = new Date()) => {
  const today = londonNow(now).date;
  return (closures ?? []).filter(closure => isDate(closure.to) && closure.to >= today).map(closure => closure.notice);
};

export { formatTime, formatTimeRange } from './format-time';

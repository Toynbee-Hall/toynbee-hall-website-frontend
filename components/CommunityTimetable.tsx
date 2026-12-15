import type { CommunityTimetableBlock } from '../content/types';
import { closureNotices, fortnightTimetable, type FortnightWeek } from '../content/community-timetable';
import TimetableWeeks from './TimetableWeeks';

/*
 * The two-week Community Centre timetable on /whats-on/, from the same Team Screen feed and the same dated sessions as
 * the homepage "What's on" list (content/community-timetable.ts). Worked out on the server in London time and cached for
 * five minutes; the week tabs, folding days and printing are in TimetableWeeks. Styles: `.bi-timetable` in
 * app/brand-inventory.css.
 */
/* "Mondays, Wednesdays and Thursdays" */
const listDays = (days: string[]) => days.length > 1 ? `${days.slice(0, -1).join(', ')} and ${days.at(-1)}` : days[0] ?? '';

/*
 * The intro with `{days}` replaced by the weekdays that have sessions in the fortnight, and `{fortnightly}` by
 * `fortnightlyNote` when any session runs every other week. Without the feed, or with no sessions, the
 * sentence holding `{days}` is left out.
 */
function introFor(block: CommunityTimetableBlock, weeks: FortnightWeek[] | undefined) {
  if (!block.intro) return undefined;
  const days = weeks?.flatMap(week => week.days) ?? [];
  const weekdays = [...new Map(days.map(day => [(new Date(`${day.date}T12:00:00Z`).getUTCDay() + 6) % 7, `${day.weekday}s`])).entries()]
    .sort(([a], [b]) => a - b).map(([, name]) => name);
  const fortnightly = days.some(day => day.sessions.some(session => session.fortnightly));
  let intro = block.intro.replace('{fortnightly}', fortnightly ? block.fortnightlyNote ?? '' : '');
  intro = weeks && weekdays.length
    ? intro.replace('{days}', listDays(weekdays))
    : intro.split(/(?<=[.!?])\s+/).filter(sentence => !sentence.includes('{days}')).join(' ');
  return intro.replace(/\s{2,}/g, ' ').trim() || undefined;
}

export default async function CommunityTimetable({ block }: { block: CommunityTimetableBlock }) {
  const weeks = await fortnightTimetable(block.feed, block.closures);
  const notices = closureNotices(block.closures);
  const headingId = `${block.id ?? 'timetable'}-heading`;
  const intro = introFor(block, weeks);

  return <section className="bi-block bi-timetable" id={block.id} aria-labelledby={headingId}>
    <div className="bi-block-head">
      <h2 className="bi-heading" id={headingId}>{block.heading}</h2>
      {intro && <p className="bi-lead">{intro}</p>}
    </div>
    {notices.map(notice => <p className="bi-timetable-notice" role="note" key={notice}>{notice}</p>)}
    {weeks
      ? <TimetableWeeks weeks={weeks} onSite={block.onSiteLocations ?? []} help={block.help} printLabel={block.printLabel ?? 'Print this fortnight'}/>
      : <div className="bi-timetable-unavailable">
          <p>{block.unavailable}</p>
          {block.fallbackLink && <a className="bi-text-link" href={block.fallbackLink.href}>{block.fallbackLink.label}</a>}
        </div>}
  </section>;
}

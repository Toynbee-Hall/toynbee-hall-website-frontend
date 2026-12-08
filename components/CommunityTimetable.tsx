import type { CommunityTimetableBlock } from '../content/types';
import { fortnightTimetable } from '../content/community-timetable';
import TimetableWeeks from './TimetableWeeks';

/*
 * The two-week Community Centre timetable on /whats-on/, from the same Team Screen feed and the same dated sessions as
 * the homepage "What's on" list (content/community-timetable.ts). Worked out on the server in London time and cached for
 * five minutes; the week tabs, folding days and printing are in TimetableWeeks. Styles: `.bi-timetable` in
 * app/brand-inventory.css.
 */
export default async function CommunityTimetable({ block }: { block: CommunityTimetableBlock }) {
  const weeks = await fortnightTimetable(block.feed);
  const headingId = `${block.id ?? 'timetable'}-heading`;

  return <section className="bi-block bi-timetable" id={block.id} aria-labelledby={headingId}>
    <div className="bi-block-head">
      <h2 className="bi-heading" id={headingId}>{block.heading}</h2>
      {block.intro && <p className="bi-lead">{block.intro}</p>}
    </div>
    {weeks
      ? <TimetableWeeks weeks={weeks} onSite={block.onSiteLocations ?? []} help={block.help} printLabel={block.printLabel ?? 'Print this fortnight'}/>
      : <div className="bi-timetable-unavailable">
          <p>{block.unavailable}</p>
          {block.fallbackLink && <a className="bi-text-link" href={block.fallbackLink.href}>{block.fallbackLink.label}</a>}
        </div>}
  </section>;
}

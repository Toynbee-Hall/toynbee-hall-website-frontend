import type { WhatsOnBlock } from '../content/types';
import { closureNotices, formatTime, formatTimeRange, upcomingSessions } from '../content/community-timetable';

/*
 * Homepage "What's on at Toynbee Hall": the next Community Centre sessions from the live Team Screen feed, grouped
 * by day with the screen's orange icon tiles; beside it, the advice topics above a venue hire card. The panels use the
 * site's card style (cell lines, orange top rule) and text links. Rendered on the server; the feed is cached for five
 * minutes. Styles: `.bi-whats-on` in app/brand-inventory.css.
 */

export default async function WhatsOn({ block }: { block: WhatsOnBlock }) {
  const { community, advice, hire } = block;
  const days = await upcomingSessions(community.feed, community.count ?? 3, community.closures);
  const notices = closureNotices(community.closures);
  const headingId = `${block.id ?? 'whats-on'}-heading`;

  return <section className="bi-block bi-whats-on" id={block.id} aria-labelledby={headingId}>
    <div className="bi-block-head"><h2 className="bi-heading" id={headingId}>{block.heading}</h2></div>
    <div className="bi-whats-on-grid">
      <div className="bi-whats-on-panel bi-whats-on-community">
        <h3>{community.heading}</h3>
        {notices.map(notice => <p className="bi-timetable-notice" role="note" key={notice}>{notice}</p>)}
        {days?.length
          ? days.map(day => <div className="bi-whats-on-day" key={day.date}>
            <h4 className="bi-label"><time dateTime={day.date}>{day.label}</time></h4>
            <ul>{day.sessions.map(session => <li key={session.id}>
              <span className="bi-whats-on-tile" aria-hidden="true">{session.icon && <img src={session.icon} alt="" width="28" height="28"/>}</span>
              <div className="bi-whats-on-session">
                <p className="bi-whats-on-name">{session.name}</p>
                {(session.audience || session.location) && <p>{[session.audience, session.location].filter(Boolean).join(' · ')}</p>}
                {session.joining && <p>{session.joining}</p>}
              </div>
              <p className="bi-whats-on-time"><time dateTime={`${session.date}T${session.start}`}>{formatTimeRange(session.start, session.end).split(' to ')[0]}</time> to <time dateTime={`${session.date}T${session.end}`}>{formatTime(session.end)}</time></p>
            </li>)}</ul>
          </div>)
          : <p className="bi-whats-on-unavailable">{community.unavailable ?? 'See the timetable for this term’s sessions.'}</p>}
        <a className="bi-text-link" href={community.link.href}>{community.link.label}</a>
      </div>

      <div className="bi-whats-on-side">
      <div className="bi-whats-on-panel bi-whats-on-advice">
        <h3>{advice.heading}</h3>
        <ul>{advice.items.map(item => <li key={item.href}>
          <a href={item.href}><img src={item.icon} alt="" width="40" height="40"/><span>{item.label}</span></a>
        </li>)}</ul>
        <a className="bi-text-link" href={advice.link.href}>{advice.link.label}</a>
      </div>

      <div className="bi-whats-on-panel bi-whats-on-hire">
        <img src={hire.image.src} alt={hire.image.alt} loading="lazy" style={hire.image.focalPoint ? { objectPosition: hire.image.focalPoint } : undefined}/>
        <div className="bi-whats-on-hire-copy">
          <h3>{hire.heading}</h3>
          <p>{hire.text}</p>
          <a className="bi-text-link" href={hire.link.href}>{hire.link.label}</a>
        </div>
      </div>
      </div>
    </div>
  </section>;
}

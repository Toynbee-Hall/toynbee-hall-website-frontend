'use client';

import { Fragment, useEffect, useId, useState, type KeyboardEvent, type ReactNode } from 'react';
import { formatTimeRange } from '../content/format-time';
import type { FortnightWeek, FortnightDay } from '../content/community-timetable';

/* Phone numbers in the feed and help text become call links, such as "To book please call 07943 277 512" */
const phonePattern = /((?:\+44\s?|0)\d(?:[\d ]{8,11})\d)/g;
function withPhoneLinks(text: string): ReactNode {
  return text.split(phonePattern).map((part, i) => i % 2
    ? <a key={i} className="bi-phone" href={`tel:${part.replace(/\s/g, '')}`}>{part}</a>
    : <Fragment key={i}>{part}</Fragment>);
}

const statusText = (day: FortnightDay) => ({
  past: day.isToday ? 'Finished for today' : 'Earlier this week',
  today: 'Today',
  next: 'Next open day',
  upcoming: `${day.sessions.length} ${day.sessions.length === 1 ? 'activity' : 'activities'}`,
})[day.status];

/*
 * The week tabs and days of the Community Centre timetable. Days that have passed fold away on phones; every day can be
 * folded or opened with its heading button. "Print this fortnight" prints both weeks, with every day open, and nothing
 * else from the page. Without JavaScript, this week shows with every day open.
 */
export default function TimetableWeeks({ weeks, onSite, help, printLabel }: { weeks: FortnightWeek[]; onSite: string[]; help?: string; printLabel: string }) {
  const id = useId();
  const [week, setWeek] = useState(0);
  const [folded, setFolded] = useState<Set<string>>(new Set());

  /* On a phone, fold the days that have already passed */
  useEffect(() => {
    if (window.matchMedia('(max-width: 700px)').matches) setFolded(new Set(weeks.flatMap(w => w.days).filter(day => day.status === 'past').map(day => day.date)));
  }, [weeks]);

  const toggle = (date: string) => setFolded(current => {
    const next = new Set(current);
    if (next.has(date)) next.delete(date); else next.add(date);
    return next;
  });

  /* Arrow keys move between the week tabs */
  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    const next = (week + (event.key === 'ArrowRight' ? 1 : weeks.length - 1)) % weeks.length;
    setWeek(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  const print = () => {
    const root = document.documentElement;
    root.classList.add('bi-printing-timetable');
    window.addEventListener('afterprint', () => root.classList.remove('bi-printing-timetable'), { once: true });
    window.print();
  };

  return <div className="bi-timetable-body">
    <div className="bi-timetable-tabs" role="tablist" aria-label="Choose a week">
      {weeks.map((w, i) => <button key={w.label} id={`${id}-tab-${i}`} type="button" role="tab" aria-selected={week === i} aria-controls={`${id}-week-${i}`} tabIndex={week === i ? 0 : -1} onClick={() => setWeek(i)} onKeyDown={onTabKey}>
        <span className="bi-timetable-tab-label">{w.label}</span>
        <span className="bi-timetable-tab-range">{w.range}</span>
      </button>)}
    </div>

    {weeks.map((w, i) => <div key={w.label} id={`${id}-week-${i}`} className={`bi-timetable-week${week === i ? '' : ' is-hidden'}`} role="tabpanel" aria-labelledby={`${id}-tab-${i}`} tabIndex={0}>
      <h3 className="bi-timetable-print-title">{w.label}: {w.range}</h3>
      {w.days.length
        ? <ol className="bi-timetable-days">{w.days.map(day => {
            const open = !folded.has(day.date);
            const bodyId = `${id}-day-${day.date}`;
            return <li key={day.date} className={`bi-timetable-day is-${day.status}`}>
              <h4>
                <button type="button" aria-expanded={open} aria-controls={bodyId} onClick={() => toggle(day.date)}>
                  <span className="bi-timetable-date" aria-hidden="true"><span>{day.dayOfMonth}</span><span>{day.month}</span></span>
                  <span className="bi-timetable-day-name">
                    <span>{day.weekday}<span className="bi-visually-hidden"> {day.dayOfMonth} {day.month}</span></span>
                    <span className="bi-timetable-status">{statusText(day)}</span>
                  </span>
                  <span className="bi-timetable-chevron" aria-hidden="true"/>
                </button>
              </h4>
              <ul id={bodyId} className={`bi-timetable-sessions${open ? '' : ' is-folded'}`}>
                {day.sessions.map(session => {
                  const offSite = session.location && !onSite.includes(session.location);
                  const place = offSite ? `Off-site in ${session.location}` : session.location && session.location !== onSite[0] ? session.location : undefined;
                  const meta = [session.audience, session.fortnightly && 'Fortnightly', place].filter(Boolean).join(' · ');
                  return <li key={session.id}>
                    <span className="bi-timetable-icon" aria-hidden="true">{session.icon && <span style={{ maskImage: `url("${session.icon}")`, WebkitMaskImage: `url("${session.icon}")` }}/>}</span>
                    <div>
                      <p className="bi-timetable-time"><time dateTime={`${day.date}T${session.start}`}>{formatTimeRange(session.start, session.end)}</time></p>
                      <p className="bi-timetable-name">{session.name}</p>
                      {meta && <p className="bi-timetable-meta">{meta}</p>}
                      {session.joining && <p className="bi-timetable-joining">{withPhoneLinks(session.joining)}</p>}
                    </div>
                  </li>;
                })}
              </ul>
            </li>;
          })}</ol>
        : <p className="bi-timetable-empty">{w.closed ?? 'There are no sessions this week.'}</p>}
    </div>)}

    <div className="bi-timetable-foot">
      {help && <p>{withPhoneLinks(help)}</p>}
      <button type="button" className="bi-timetable-print" onClick={print}>{printLabel}</button>
    </div>
  </div>;
}

'use client';

import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import navigation from '../content/navigation.json';
import site from '../content/site.json';
import donatePage from '../content/pages/donate.json';
import { logo } from '../content/design-tokens.json';
import type { DonationFormBlock } from '../content/types';
import DonationForm from './DonationForm';
import Modal from './Modal';
import ReciteMeButton, { useReciteMe } from './ReciteMe';
import '../app/brand-inventory.css';

/* Line icons for the quick links, drawn to match the search icon */
const shortcutIcons: Record<string, ReactNode> = {
  careers: <><rect x="3.5" y="7.5" width="17" height="12" rx="1.5"/><path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2M3.5 12.5h17"/></>,
  impact: <path d="M4 20h16M7 20v-6M12 20V8M17 20v-9"/>,
  contact: <path d="M4.5 5.5h15a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H10l-4.5 3.5v-3.5h-1a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z"/>
};

function ShortcutIcon({ link, className }: { link: { icon?: string }; className?: string }) {
  if (!link.icon || !shortcutIcons[link.icon]) return null;
  return <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shortcutIcons[link.icon]}</svg>;
}

const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* The quick donation form from the Donate page, reused in the header pop-up (without its photo, and with its own id) */
const donateForm = (donatePage.blocks as Array<{ type: string }>).find(block => block.type === 'donationForm') as DonationFormBlock | undefined;
const quickDonateForm: DonationFormBlock | undefined = donateForm && { ...donateForm, id: 'quick-donate', image: undefined };

/*
 * Shared site header. On desktop each section opens its links on hover or keyboard focus.
 * On smaller screens the menu button opens a panel where each section expands on its own,
 * and the secondary quick links move into the panel.
 *
 * `overlay` (homepage): the header is fixed over the full-screen hero with white links on a
 * fade from deep slate to transparent, so the video runs up behind it. Once the hero has
 * scrolled under the header, or the menu panel is open, it fades to a white header that compacts
 * into a single row (no quick links, Donate and search beside the navigation) with a smaller badge.
 *
 * Every other page: the header sticks to the top of the window on white from the start, and
 * compacts into the same single row once the page has scrolled past its full height.
 */
export default function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [compact, setCompact] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [donateOpen, setDonateOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  useReciteMe();
  const primaryLinks = site.headerLinks.filter(link => link.primary);
  const secondaryLinks = site.headerLinks.filter(link => !link.primary);

  /* The Donate button opens the quick donation form over the page. Without JavaScript, or with a
     modifier key (new tab or window), it stays an ordinary link to the Donate page */
  const openDonate = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!quickDonateForm || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    setMenuOpen(false);
    setDonateOpen(true);
  };

  /* The search button opens a search box over the page; without JavaScript it goes to the search page */
  const openSearch = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    setMenuOpen(false);
    setSearchOpen(true);
  };
  /* Focus the search box once the pop-up is open */
  useEffect(() => {
    if (searchOpen) requestAnimationFrame(() => document.getElementById('header-search-query')?.focus());
  }, [searchOpen]);

  /* Escape closes the menu panel */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  /* Overlay header: turn solid once the first section on the page has scrolled under it */
  useEffect(() => {
    if (!overlay) return;
    /* Measured against the full header height, so the compact solid header does not flip it back */
    let fullHeight = 0;
    const update = () => {
      const hero = document.getElementById('main')?.firstElementChild;
      const bar = document.querySelector('.header-bar');
      if (bar && !bar.classList.contains('header-bar-solid')) fullHeight = bar.getBoundingClientRect().height;
      setSolid((hero?.getBoundingClientRect().bottom ?? 0) - fullHeight <= 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [overlay]);

  /* Sticky header: compact once scrolled. The gap between the two thresholds stops it flipping back
     when the shorter header pulls the page up */
  useEffect(() => {
    if (overlay) return;
    const update = () => setCompact(was => (was ? window.scrollY > 40 : window.scrollY > 160));
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [overlay]);

  const header = <header className="header wrap">
      <a className="brand" href="/" aria-label={`${site.name} home`}>
        <img className="brand-logo" src={logo.approvedAsset} width={logo.width} height={logo.height} alt=""/>
        <span className="brand-mark"><img src={logo.approvedAsset} width={logo.width} height={logo.height} alt=""/></span>
      </a>
      <div className="header-links">
        <div className="header-controls">
          <nav className="header-shortcuts" aria-label="Quick links">
            <ReciteMeButton className="header-shortcut header-recite" iconClassName="header-shortcut-icon"/>
            {secondaryLinks.map(link => <a className="header-shortcut" href={link.href} key={link.href}>
              <ShortcutIcon link={link} className="header-shortcut-icon"/>
              {link.label}
            </a>)}
            {primaryLinks.map(link => <a className="header-donate" href={link.href} key={link.href} aria-haspopup={quickDonateForm ? 'dialog' : undefined} onClick={openDonate}>{link.label}</a>)}
          </nav>
          <a className="search" href="/search/" aria-label={site.shared.searchLabel} aria-haspopup="dialog" onClick={openSearch}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>
            </svg>
          </a>
          <button type="button" className="mobile-menu" aria-controls="main-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6 6 18"/> : <path d="M4 7h16M4 12h16M4 17h16"/>}
            </svg>
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
        <nav id="main-navigation" className={menuOpen ? 'navigation navigation-open' : 'navigation'} aria-label="Main navigation">
          {navigation.map(group => {
            const panelId = `nav-${slugify(group.title)}`;
            const expanded = openGroup === group.title;
            return <div className={`navgroup${expanded ? ' navgroup-open' : ''}`} key={group.title}>
              <div className="navgroup-head">
                <a href={group.href}>{group.title}{group.links.length > 0 && <span className="nav-chevron" aria-hidden="true"/>}</a>
                {group.links.length > 0 && <button type="button" className="navgroup-toggle" aria-expanded={expanded} aria-controls={panelId} aria-label={`${group.title} pages`} onClick={() => setOpenGroup(expanded ? null : group.title)}>
                  <span className="nav-chevron" aria-hidden="true"/>
                </button>}
              </div>
              {group.links.length > 0 && <div className="dropdown" id={panelId}>{group.links.map(link => <a href={link.href} key={link.href}>{link.label}</a>)}</div>}
            </div>;
          })}
          <div className="navigation-extras">{secondaryLinks.map(link => <a href={link.href} key={link.href}><ShortcutIcon link={link}/>{link.label}</a>)}<ReciteMeButton className="header-recite"/></div>
        </nav>
      </div>
    </header>;

  return <>
    <a className="skip-link" href="#main">{site.shared.skipLink}</a>
    {overlay
      ? <div className={`header-bar header-bar-overlay${solid || menuOpen ? ' header-bar-solid header-bar-compact' : ''}`}>{header}</div>
      : <div className={`header-bar header-bar-sticky header-bar-solid${compact ? ' header-bar-compact' : ''}`}>{header}</div>}
    <Modal open={searchOpen} onClose={() => setSearchOpen(false)} labelledBy="header-search-heading" className="bi-dialog-search">
      <h2 id="header-search-heading">Search our website</h2>
      <form className="bi-search-form" action="/search/" method="get" role="search">
        <label className="bi-visually-hidden" htmlFor="header-search-query">Search the Toynbee Hall website</label>
        <input id="header-search-query" type="search" name="q" placeholder="Search for advice, activities, research…" autoComplete="off" enterKeyHint="search" required/>
        <button type="submit">Search</button>
      </form>
    </Modal>
    {quickDonateForm && <Modal open={donateOpen} onClose={() => setDonateOpen(false)} labelledBy="quick-donate-heading" className="bi-dialog-donate">
      <DonationForm block={quickDonateForm}/>
      <p className="bi-dialog-donate-more">Find more ways to give on our <a href="/donate/">Donate page</a>.</p>
    </Modal>}
  </>;
}

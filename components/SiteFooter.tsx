import site from '../content/site.json';
import { logo } from '../content/design-tokens.json';

/*
 * Site footer on the deep slate surface: a large sign-off with the support call to action, then the
 * badge (on its own white tile, as the brand requires), three link columns and social links, then
 * the charity and legal line. All wording and links live in content/site.json.
 */
export default function SiteFooter() {
  const { footer } = site;
  const { signoff } = footer;
  return <footer className="site-footer">
    <div className="wrap footer-signoff">
      <h2>{signoff.heading}</h2>
      <div className="footer-signoff-copy">
        <p>{signoff.body}</p>
        <div className="footer-actions">
          <a className="button footer-button" href={signoff.primaryLink.href}>{signoff.primaryLink.label} <span aria-hidden="true">→</span></a>
          <a className="footer-text-link" href={signoff.secondaryLink.href}>{signoff.secondaryLink.label}</a>
        </div>
      </div>
    </div>
    <div className="wrap footer-main">
      <div className="footer-brand">
        <a className="footer-badge" href="/" aria-label={`${site.name} home`}><img src={logo.approvedAsset} width={logo.width} height={logo.height} alt=""/></a>
        <p>{footer.summary}</p>
        <address>{footer.address[0]}<br/>{footer.address[1]}</address>
      </div>
      {footer.columns.map(column => <nav className="footer-column" key={column.heading} aria-label={column.heading}>
        <h3>{column.heading}</h3>
        <ul>{column.links.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>
      </nav>)}
      <div className="footer-social">
        <h3>{footer.socialHeading}</h3>
        <ul>{footer.socialLinks.map(link => <li key={link.href}><a href={link.href} rel="noopener">{link.label}</a></li>)}</ul>
      </div>
    </div>
    <div className="wrap footer-bottom">
      <span>{footer.charityNumber}</span>
      <ul aria-label="Legal and site information">{footer.legalLinks.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>
      <span>{footer.copyright}</span>
    </div>
  </footer>;
}

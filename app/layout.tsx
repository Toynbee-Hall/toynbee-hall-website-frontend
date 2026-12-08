import type { Metadata } from 'next';
import site from '../content/site.json';
import { siteMetadata } from '../content/seo';
import CookieConsent from '../components/CookieConsent';
import { brandFont } from './brand-font';
import './styles.css';

export const metadata: Metadata = siteMetadata;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang={site.language} className={brandFont.variable}><body>{children}<CookieConsent/></body></html>;
}

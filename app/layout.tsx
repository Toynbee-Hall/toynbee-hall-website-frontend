import type { Metadata } from 'next';
import site from '../content/site.json';
import { brandFont } from './brand-font';
import './styles.css';

export const metadata: Metadata = site.metadata;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang={site.language} className={brandFont.variable}><body>{children}</body></html>;
}

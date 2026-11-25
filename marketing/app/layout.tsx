import type { Metadata } from 'next';
import '@fontsource/dm-serif-display/latin-400.css';
import '@fontsource/atkinson-hyperlegible/latin-400.css';
import '@fontsource/atkinson-hyperlegible/latin-400-italic.css';
import '@fontsource/meddon/latin-400.css';
import './site.css';
import { Footer } from '../components/site';

export const metadata: Metadata = {
  metadataBase: new URL('https://reminising.com'),
  title: { default: 'Reminising', template: '%s | Reminising' },
  description: 'Discover Reminising, a project about gathering photographs and memories to tell a loved one’s life story.',
  icons: { icon: '/icon.svg' },
};

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body>
    <a href="#main" className="skip-link">Skip to content</a>
    {children}
    <Footer />
  </body></html>;
}

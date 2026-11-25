import { FloatingHeader } from './floating-header';

export const email = 'hello@alwaysremember.me';
export function inquiry(subject: string) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

function Logo({ home }: { home: boolean }) {
  return <a className="logo" href="/" aria-label="Reminising home">
    {home && <img className="logo-tagline" src="/media/logo-tagline-dark.webp" alt="" width="840" height="225" />}
    <img className="logo-wordmark" src="/media/logo-dark.webp" alt="" width="840" height="169" />
  </a>;
}

const navigation = [
  ['Home', '/'], ['How it works', '/#how-it-works'], ['About Us', '/about/'],
  ['FAQ', '/#faq'], ['Contact', inquiry('Reminising inquiry')],
];

export function Header({ home = false }: { home?: boolean }) {
  return <FloatingHeader home={home}><header className="site-header wrap">
    <Logo home={home} />
    <nav aria-label="Main navigation">
      {navigation.map(([label, url]) => <a key={label} href={url}>{label}</a>)}
    </nav>
  </header></FloatingHeader>;
}

const footerGroups = [
  { label: 'Explore', links: [['Home', '/'], ['How it works', '/#how-it-works'], ['Sample life story', '/sample-life-story/'], ['Phoenix services', '/#phoenix']] },
  { label: 'Company', links: [
    ['About Us', '/about/'], ['Participate in research', inquiry('Research participation')],
    ['Partnership inquiries', inquiry('Partnership inquiry')], ['Investment inquiries', inquiry('Investment inquiry')],
    ['Development collaboration', inquiry('Development collaboration')],
  ] },
  { label: 'Support', links: [['FAQ', '/#faq'], ['Contact', inquiry('Reminising inquiry')]] },
];

export function Footer() {
  return <footer className="footer">
    <div className="wrap footer-grid">
      <div>
        <a className="footer-brand" href="/" aria-label="Reminising home">
          <img src="/media/logo-tagline-white.webp" alt="" width="840" height="225" loading="lazy" />
        </a>
        <p className="footer-entity">Reminising LLC<br />An Arizona limited liability company</p>
      </div>
      {footerGroups.map(({label, links}) => <nav key={label} aria-label={label}>
        <h2>{label}</h2>
        <ul>{links.map(([name, url]) => <li key={name}><a href={url}>{name}</a></li>)}</ul>
      </nav>)}
    </div>
  </footer>;
}

export function ArrowLink({href, children}: {href: string; children: React.ReactNode}) {
  return <a className="arrow-link" href={href}>
    <img src="/media/landing-ArrowInCircleVector.webp" alt="" width="44" height="44" />
    {children}
  </a>;
}

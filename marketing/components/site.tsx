export const email = 'hello@alwaysremember.me';
export function inquiry(subject: string) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

export function Logo() {
  return <a className="logo" href="/" aria-label="Reminising home">
    <img src="/media/landing-Group52.svg" alt="" width="421" height="85" />
    <span aria-hidden="true">Us</span>
  </a>;
}

const navigation = [
  ['Home', '/'], ['How it works', '/#how-it-works'], ['About Us', '/about/'],
  ['FAQ', '/#faq'], ['Contact', inquiry('Reminising inquiry')],
];

export function Header() {
  return <header className="site-header wrap">
    <Logo />
    <nav aria-label="Main navigation">
      {navigation.map(([label, url]) => <a key={label} href={url}>{label}</a>)}
    </nav>
  </header>;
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
        <a className="footer-brand" href="/">Reminising</a>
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

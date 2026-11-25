'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

export function FloatingHeader({ children, home }: { children: ReactNode; home: boolean }) {
  const content = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const header = content.current;
    if (!header) return;

    const root = document.documentElement;
    const measure = () => root.style.setProperty('--site-header-height', `${header.offsetHeight}px`);
    const update = () => setScrolled(window.scrollY > 8);
    const observer = new ResizeObserver(measure);

    observer.observe(header);
    measure();
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      root.style.removeProperty('--site-header-height');
    };
  }, []);

  return <div className={home ? 'header-shell home-header' : 'header-shell'} data-scrolled={scrolled}>
    <div ref={content} className="header-surface">{children}</div>
  </div>;
}

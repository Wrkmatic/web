import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

import { pauseScroll } from '../scroll';
import Logo from './Logo';

const Header = () => {
  const [open, setOpen] = useState(false);
  const home = useLocation().pathname === '/';
  const links = [
    { label: 'Services', to: home ? '#services' : '/services' },
    { label: 'How we work', to: home ? '#how' : '/#how' },
    { label: 'Reviews', to: home ? '#reviews' : '/#reviews' },
    { label: 'Questions', to: home ? '#questions' : '/#questions' },
  ];

  useEffect(() => {
    pauseScroll(open);
    if (!open) return undefined;
    const key = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [open]);

  return (
    <>
      <a className="skip" href="#content">Skip to the page</a>
      <header className="top">
        <div className="bar-top glass">
          <Logo define />
          <nav aria-label="Main">
            {links.map(({ label, to }) => <a key={label} href={to}>{label}</a>)}
          </nav>
          <a className="btn" href="/contact">Book a call</a>
          <button type="button" className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>
      <div id="menu" className={open ? 'open' : undefined}>
        {links.map(({ label, to }) => <a key={label} href={to} onClick={() => setOpen(false)}>{label}</a>)}
        <a href="/contact">Book a call</a>
      </div>
    </>
  );
};

export default Header;

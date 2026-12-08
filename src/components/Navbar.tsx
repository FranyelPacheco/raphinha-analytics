import { useEffect, useRef, useState } from 'react';
import { Globe2, Menu, X } from 'lucide-react';
import { TRANSLATIONS, type Lang } from '../i18n/translations';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const es = lang === 'es';
  const t = TRANSLATIONS[lang].nav;
  const [active, setActive] = useState(() => window.location.hash || '#top');
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = document.querySelectorAll('main > section[id]');
    const update = () => {
      let current = '#top';
      for (const section of sections) {
        if (section.getBoundingClientRect().top > window.innerHeight * .35) break;
        current = '#' + section.id;
      }
      setActive(current);
    };
    const close = () => setOpen(false);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('hashchange', close);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('hashchange', close);
    };
  }, []);

  const links = [
    ['#top', es ? 'Inicio' : 'Home'],
    ['#matches', t.matches],
    ['#stats', t.stats],
    ['#career', t.career],
    ['#trophies', es ? 'Palmarés' : 'Honours'],
    ['#records', es ? 'Récords' : 'Records'],
    ['#facts', es ? 'Datos curiosos' : 'Fun facts'],
  ];

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <div className="shell nav-layout">
        <a href="#top" className="wordmark" onClick={() => setOpen(false)} aria-label={es ? 'Raphinha 11, inicio' : 'Raphinha 11, home'}>
          <span className="brand-mark" aria-hidden="true">11</span>
          <span>RAPHINHA<span className="brand-dot">.</span></span>
        </a>
        <nav id="site-nav" className="site-nav" data-open={open} aria-label={es ? 'Navegación principal' : 'Main navigation'}>
          {links.map(([href, label]) => (
            <a key={href} href={href} aria-current={active === href ? 'location' : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button type="button" className="language-button" onClick={onToggleLang} aria-label={es ? 'Cambiar a inglés' : 'Switch to Spanish'}>
            <Globe2 size={16} aria-hidden="true" /> {es ? 'EN' : 'ES'}
          </button>
          <button type="button" className="menu-button" ref={menuButton} onClick={() => setOpen(!open)}
            aria-expanded={open} aria-controls="site-nav" aria-label={es ? 'Menú' : 'Menu'}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}

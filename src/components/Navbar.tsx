import { Globe } from 'lucide-react';
import type { Lang } from '../i18n/translations';
import { TRANSLATIONS } from '../i18n/translations';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const t = TRANSLATIONS[lang].nav;

  const links = [
    { href: '#stats', label: t.stats },
    { href: '#matches', label: t.matches },
    { href: '#career', label: t.career },
    { href: '#fanzone', label: t.fanzone },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#1E294A] bg-[#070913]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 group">
          <div className="w-9 h-9 bg-gradient-to-br from-[#A50044] to-[#004D98] border border-[#EDBB00]/60 rounded-xs flex items-center justify-center font-display font-extrabold text-sm text-[#EDBB00] tracking-tighter">
            11
          </div>
          <div className="leading-none">
            <span className="block font-display font-extrabold text-sm sm:text-base tracking-wide text-[#F4F6FB] group-hover:text-[#EDBB00] transition-colors">
              RAPHINHA
            </span>
            <span className="block font-mono-tech text-[10px] text-[#94A3B8] tracking-widest">
              FCB // ANALYTICS
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-mono-tech uppercase tracking-widest text-[#94A3B8] hover:text-[#F4F6FB] transition-colors py-1 border-b-2 border-transparent hover:border-[#A50044]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onToggleLang}
          aria-label="Toggle language"
          className="flex items-center gap-2 px-3 py-1.5 bg-[#0D1224] border border-[#1E294A] hover:border-[#EDBB00]/70 rounded-xs text-xs font-mono-tech uppercase tracking-wider text-[#F4F6FB] transition-colors cursor-pointer"
        >
          <Globe className="w-3.5 h-3.5 text-[#EDBB00]" />
          <span>{lang === 'es' ? 'ES / EN' : 'EN / ES'}</span>
        </button>
      </div>
    </header>
  );
}

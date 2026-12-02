import { Award } from 'lucide-react';
import { CAREER_CLUBS, TROPHIES } from '../data/raphinha';
import type { Lang } from '../i18n/translations';
import { TRANSLATIONS } from '../i18n/translations';

interface CareerTimelineProps {
  lang: Lang;
}

export function CareerTimeline({ lang }: CareerTimelineProps) {
  const t = TRANSLATIONS[lang].career;

  return (
    <section id="career" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-b border-[#1E294A]">
      <div className="mb-10">
        <div className="border-l-2 border-[#EDBB00] pl-3 mb-2">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#EDBB00]">
            {t.eyebrow}
          </span>
        </div>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#F4F6FB]">
          {t.title}
        </h2>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-4">
          {CAREER_CLUBS.map((c) => (
            <div
              key={c.id}
              className="bg-[#0D1224] border border-[#1E294A] hover:border-[#004D98] p-4 sm:p-5 rounded-xs transition-colors"
              style={{ borderLeftWidth: '3px', borderLeftColor: c.accent }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div>
                  <span className="font-mono-tech text-xs text-[#94A3B8]">{c.period}</span>
                  <h3 className="font-display font-bold text-lg text-[#F4F6FB]">
                    {c.club} <span className="text-xs font-mono-tech text-[#94A3B8]">({c.country})</span>
                  </h3>
                </div>
                <div className="flex items-center gap-4 font-mono-tech text-xs">
                  <span className="text-[#94A3B8]">
                    <strong className="text-[#F4F6FB]">{c.matches}</strong> {t.matchesUnit}
                  </span>
                  <span className="text-[#94A3B8]">
                    <strong className="text-[#A50044]">{c.goals}</strong> {t.goalsUnit}
                  </span>
                  <span className="text-[#94A3B8]">
                    <strong className="text-[#1D7AFC]">{c.assists}</strong> {t.assistsUnit}
                  </span>
                </div>
              </div>
              <p className="text-sm text-[#CBD5E1]">
                {lang === 'es' ? c.highlightEs : c.highlightEn}
              </p>
            </div>
          ))}
        </div>

        <aside className="lg:col-span-4 bg-[#0D1224] border border-[#1E294A] p-5 rounded-xs h-fit">
          <div className="flex items-center gap-2 pb-3 mb-4 border-b border-[#1E294A]">
            <Award className="w-5 h-5 text-[#EDBB00]" />
            <h3 className="font-display font-bold text-lg text-[#F4F6FB]">{t.trophiesTitle}</h3>
          </div>

          <ul className="space-y-3">
            {TROPHIES.map((tr) => (
              <li
                key={tr.id}
                className="flex items-center justify-between gap-3 py-2 border-b border-[#1E294A]/60 last:border-none"
              >
                <div>
                  <p className="text-sm font-medium text-[#F4F6FB]">
                    {lang === 'es' ? tr.titleEs : tr.titleEn}
                  </p>
                  <p className="font-mono-tech text-[11px] text-[#94A3B8]">{tr.club}</p>
                </div>
                <span className="font-mono-tech text-xs text-[#EDBB00] bg-[#131B33] px-2 py-1 rounded-xs border border-[#1E294A]">
                  {tr.year}
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

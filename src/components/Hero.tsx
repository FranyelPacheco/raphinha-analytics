import { useState } from 'react';
import { ArrowDownRight, Flame, ShieldCheck } from 'lucide-react';
import { DATA_SOURCE, PLAYER_INFO, SEASONS } from '../data/raphinha';
import type { Lang } from '../i18n/translations';
import { TRANSLATIONS } from '../i18n/translations';

interface HeroProps {
  lang: Lang;
}

export function Hero({ lang }: HeroProps) {
  const t = TRANSLATIONS[lang].hero;
  const [imgError, setImgError] = useState(false);

  const barcaTotals = SEASONS.reduce(
    (acc, s) => ({
      goals: acc.goals + s.goals,
      assists: acc.assists + s.assists,
      matches: acc.matches + s.matches,
    }),
    { goals: 0, assists: 0, matches: 0 },
  );

  return (
    <section
      id="top"
      className="relative border-b border-[#1E294A] bg-[radial-gradient(ellipse_at_top_right,_rgba(165,0,68,0.22),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(0,77,152,0.2),_transparent_55%)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2.5 border-l-2 border-[#EDBB00] pl-3 py-0.5">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#EDBB00]">
              {t.eyebrow}
            </span>
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.95] text-[#F4F6FB]">
            {t.titleLine1}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#A50044] via-[#D91B5C] to-[#EDBB00]">
              {t.titleLine2}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#94A3B8] max-w-xl leading-relaxed">
            {t.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#stats"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#A50044] hover:bg-[#D91B5C] text-white font-semibold text-sm rounded-xs transition-colors"
            >
              <span>{t.ctaStats}</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <a
              href="#fanzone"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#0D1224] border border-[#1E294A] hover:border-[#004D98] text-[#F4F6FB] font-semibold text-sm rounded-xs transition-colors"
            >
              <Flame className="w-4 h-4 text-[#EDBB00]" />
              <span>{t.ctaFans}</span>
            </a>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-[#1E294A]/80">
            <div className="bg-[#0D1224]/90 border border-[#1E294A] p-3.5 rounded-xs">
              <span className="block font-display font-extrabold text-2xl sm:text-3xl text-[#F4F6FB]">
                {barcaTotals.goals}
              </span>
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#94A3B8]">
                {t.goalsLabel}
              </span>
            </div>
            <div className="bg-[#0D1224]/90 border border-[#1E294A] p-3.5 rounded-xs">
              <span className="block font-display font-extrabold text-2xl sm:text-3xl text-[#EDBB00]">
                {barcaTotals.assists}
              </span>
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#94A3B8]">
                {t.assistsLabel}
              </span>
            </div>
            <div className="bg-[#0D1224]/90 border border-[#1E294A] p-3.5 rounded-xs">
              <span className="block font-display font-extrabold text-2xl sm:text-3xl text-[#1D7AFC]">
                {barcaTotals.matches}
              </span>
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#94A3B8]">
                {t.matchesLabel}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative bg-[#0D1224] border border-[#1E294A] p-4 rounded-xs">
            <div className="flex items-center justify-between border-b border-[#1E294A] pb-3 mb-4">
              <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#94A3B8]">
                [{t.sourceTag}] · {DATA_SOURCE}
              </span>
              <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[#10B981]">
                <ShieldCheck className="w-3.5 h-3.5" />
                #11 FCB
              </span>
            </div>

            <div className="relative aspect-[4/4.6] bg-[#070913] border border-[#1E294A] rounded-xs overflow-hidden flex items-center justify-center">
              {!imgError ? (
                <img
                  src={PLAYER_INFO.imageUrl}
                  alt={PLAYER_INFO.name}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top contrast-110 saturate-110"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#004D98]/25 via-[#070913] to-[#A50044]/30">
                  <span className="font-display font-extrabold text-8xl text-[#EDBB00]/90 tracking-tighter">
                    11
                  </span>
                  <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-[#F4F6FB] mt-2">
                    {PLAYER_INFO.name}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#94A3B8] mt-1">
                    {PLAYER_INFO.birthPlace}
                  </span>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070913] via-[#070913]/85 to-transparent p-4">
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <p className="font-display font-bold text-lg text-[#F4F6FB]">
                      {PLAYER_INFO.name}
                    </p>
                    <p className="font-mono-tech text-xs text-[#94A3B8]">
                      {PLAYER_INFO.position} · {PLAYER_INFO.foot} · {PLAYER_INFO.height}
                    </p>
                  </div>
                  <span className="font-display font-extrabold text-3xl text-[#EDBB00]">
                    #11
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

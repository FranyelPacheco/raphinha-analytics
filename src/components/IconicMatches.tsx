import { Trophy, ThumbsUp } from 'lucide-react';
import { ICONIC_MATCHES } from '../data/raphinha';
import type { Lang } from '../i18n/translations';
import { TRANSLATIONS } from '../i18n/translations';

interface IconicMatchesProps {
  lang: Lang;
  votes: Record<string, number>;
  votedId: string | null;
  onVote: (matchId: string) => void;
}

export function IconicMatches({ lang, votes, votedId, onVote }: IconicMatchesProps) {
  const t = TRANSLATIONS[lang].matches;
  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0) || 1;

  return (
    <section id="matches" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-b border-[#1E294A]">
      <div className="mb-10">
        <div className="border-l-2 border-[#004D98] pl-3 mb-2">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#EDBB00]">
            {t.eyebrow}
          </span>
        </div>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#F4F6FB]">
          {t.title}
        </h2>
        <p className="text-sm sm:text-base text-[#94A3B8] mt-2 max-w-2xl">{t.subtitle}</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {ICONIC_MATCHES.map((m) => {
          const count = votes[m.id] ?? 0;
          const pct = Math.round((count / totalVotes) * 100);
          const isVoted = votedId === m.id;

          return (
            <article
              key={m.id}
              className={`bg-[#0D1224] border p-5 rounded-xs flex flex-col justify-between transition-all duration-200 ${
                isVoted ? 'border-[#EDBB00]' : 'border-[#1E294A] hover:border-[#A50044]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="border-l-2 border-[#A50044] pl-2 font-mono-tech text-[11px] uppercase tracking-wider text-[#EDBB00]">
                    {lang === 'es' ? m.badgeEs : m.badgeEn}
                  </span>
                  <span className="font-mono-tech text-xs text-[#94A3B8]">{m.date}</span>
                </div>

                <div className="flex items-baseline justify-between gap-2 mb-1">
                  <h3 className="font-display font-bold text-xl text-[#F4F6FB]">
                    vs {m.opponent}
                  </h3>
                  <span className="font-display font-extrabold text-xl text-[#EDBB00]">
                    {m.score}
                  </span>
                </div>

                <p className="font-mono-tech text-[11px] text-[#94A3B8] mb-3">
                  {m.competition} · {m.venue}
                </p>

                <p className="text-sm text-[#CBD5E1] leading-relaxed mb-4">
                  {lang === 'es' ? m.summaryEs : m.summaryEn}
                </p>
              </div>

              <div className="pt-4 border-t border-[#1E294A] space-y-3">
                <div className="flex items-center justify-between font-mono-tech text-xs">
                  <span className="text-[#F4F6FB]">
                    {m.goals}G · {m.assists}A
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#EDBB00]">
                    <Trophy className="w-3.5 h-3.5" /> {m.rating}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="h-1.5 w-full bg-[#070913] rounded-xs overflow-hidden">
                    <div
                      style={{ width: `${pct}%` }}
                      className="h-full bg-gradient-to-r from-[#004D98] to-[#A50044] transition-all duration-500"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] text-[#94A3B8]">
                      {count} {t.votesUnit} ({pct}%)
                    </span>
                    <button
                      type="button"
                      disabled={isVoted}
                      onClick={() => onVote(m.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono-tech uppercase tracking-wider rounded-xs transition-colors cursor-pointer ${
                        isVoted
                          ? 'bg-[#EDBB00]/15 text-[#EDBB00] border border-[#EDBB00]/50 cursor-default'
                          : 'bg-[#131B33] hover:bg-[#A50044] text-[#F4F6FB] border border-[#1E294A]'
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{isVoted ? t.votedBtn : t.voteBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

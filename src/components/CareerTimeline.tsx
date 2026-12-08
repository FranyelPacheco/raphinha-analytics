import { useState } from 'react';
import { CAREER_CLUBS, CLUB_HONOURS_SOURCE, TROPHIES, type CareerClub } from '../data/raphinha';
import type { Lang } from '../i18n/translations';
import { ClubBadge, TrophyArtwork } from './VisualAssets';

const honours = new Map<string, typeof TROPHIES>();
for (const title of TROPHIES) {
  const name = title.titleEs.startsWith('LaLiga') ? 'LaLiga' : title.titleEs;
  const entries = honours.get(name) ?? [];
  entries.push(title);
  honours.set(name, entries);
}

export function CareerTimeline({ lang }: { lang: Lang }) {
  const es = lang === 'es';
  const [team, setTeam] = useState(() => CAREER_CLUBS.find(club => club.id === 'barca') ?? CAREER_CLUBS[0]);

  return (
    <section id="career" className="section" aria-labelledby="career-heading">
      <div className="shell">
        <div className="section-heading">
          <h2 id="career-heading">{es ? 'Trayectoria' : 'Career'}<span>.</span></h2>
        </div>
        <ol className="career-timeline" aria-label={es ? 'Clubes y selección' : 'Clubs and national team'}>
          {CAREER_CLUBS.map(club => (
            <li key={club.id}>
              <button type="button" className="career-row" aria-pressed={team === club} aria-controls="career-detail" onClick={() => setTeam(club)}>
                <ClubBadge club={club.club} />
                <strong>{clubName(club, lang)}</strong>
                <span>{es ? club.period : club.period.replace('Presente', 'Present')}</span>
              </button>
            </li>
          ))}
        </ol>
        <div id="career-detail" aria-live="polite" aria-atomic="true">
          <CareerDetail key={team.id} team={team} lang={lang} />
        </div>
      </div>
    </section>
  );
}

const careerSources: Record<string, { href: string; label: Record<Lang, string>; coverage: Record<Lang, string> }> = {
  barca: {
    href: '#stats',
    label: { es: 'Ver por temporada', en: 'View by season' },
    coverage: { es: '2022/23 — 2025/26', en: '2022/23 — 2025/26' },
  },
  brasil: {
    href: 'https://en.wikipedia.org/wiki/Raphinha#International_2',
    label: { es: 'Registro internacional', en: 'International record' },
    coverage: { es: 'Hasta el 14 nov 2026', en: 'Through 14 Nov 2026' },
  },
};

function clubName(club: CareerClub, lang: Lang) {
  if (club.id === 'brasil') return lang === 'es' ? 'Brasil' : 'Brazil';
  return club.club;
}

function CareerDetail({ team, lang }: { team: CareerClub; lang: Lang }) {
  const es = lang === 'es';
  const source = careerSources[team.id];

  return (
    <div className="career-card">
      <div>
        <p className="meta">{source?.coverage[lang] ?? team.period}</p>
        <h3>{clubName(team, lang)}</h3>
        <p>{es ? team.highlightEs : team.highlightEn}</p>
        <a className="text-link" href={source?.href ?? 'https://www.transfermarkt.com/raphinha/leistungsdatenverein/spieler/411295'}>
          {source?.label[lang] ?? 'Transfermarkt'}
        </a>
      </div>
      <dl data-team={team.id}>
        <div><dt>{es ? 'Partidos' : 'Matches'}</dt><dd>{team.matches}</dd></div>
        <div><dt>{es ? 'Goles' : 'Goals'}</dt><dd>{team.goals}</dd></div>
      </dl>
    </div>
  );
}

export function Honours({ lang }: { lang: Lang }) {
  const es = lang === 'es';
  return (
    <section id="trophies" className="section honours" aria-labelledby="honours-heading">
      <div className="shell">
        <div className="section-heading">
          <h2 id="honours-heading">{es ? 'Palmarés' : 'Honours'}<span>.</span></h2>
          <p>{TROPHIES.length} {es ? 'títulos con dos clubes' : 'titles with two clubs'}</p>
        </div>
        <ul>
          {Array.from(honours, ([name, titles]) => {
            const first = titles[0];
            return (
              <li key={name}>
                <a href={first.source ?? CLUB_HONOURS_SOURCE}>
                  <TrophyArtwork name={name} />
                  <strong>{name === 'LaLiga' || es ? name : first.titleEn}</strong>
                  <span>{first.club}</span>
                  <span className="meta">{titles.map(title => title.year).sort().join(' · ')}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

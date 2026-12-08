import { CalendarDays, Crosshair, Footprints, Timer } from 'lucide-react';
import { CompetitionIcon } from './VisualAssets';
import { useState } from 'react';
import { LAST_UPDATED, SEASONS, type SeasonStats } from '../data/raphinha';
import { TRANSLATIONS, type Lang } from '../i18n/translations';
import { CustomSelect } from './CustomSelect';

const preferredSeason = SEASONS.find((season) => season.id === '2024-25') ?? SEASONS[0];
const countFormat = { es: new Intl.NumberFormat('es'), en: new Intl.NumberFormat('en') };
const rateOptions = { maximumFractionDigits: 2, minimumFractionDigits: 2 };
const rateFormat = { es: new Intl.NumberFormat('es', rateOptions), en: new Intl.NumberFormat('en', rateOptions) };

function competitionName(name: string, es: boolean) {
  return name === 'Copas nacionales' && !es ? 'Domestic cups' : name;
}

export function StatsDashboard({ lang }: { lang: Lang }) {
  const es = lang === 'es';
  const t = TRANSLATIONS[lang].stats;
  const [seasonId, setSeasonId] = useState(preferredSeason?.id ?? '');
  const season = SEASONS.find((entry) => entry.id === seasonId);

  return (
    <section id="stats" className="section stats-section" aria-labelledby="stats-heading">
      <div className="shell">
        <div className="section-heading">
          <div><h2 id="stats-heading">{es ? 'Estadísticas' : 'Statistics'}<span>.</span></h2>
            <p>{es ? 'FC Barcelona · Temporadas completas de 2022/23 a 2025/26.' : 'FC Barcelona · Completed seasons from 2022/23 to 2025/26.'}</p></div>
          {SEASONS.length > 0 && (
            <CustomSelect label={t.seasonFilter} value={seasonId} onChange={setSeasonId} className="season-control"
              options={SEASONS.map((entry) => ({ value: entry.id, label: entry.label }))} />
          )}
        </div>
        {season ? (
          <SeasonDetails lang={lang} season={season} />
        ) : <p className="empty-state">{es ? 'Aún no hay una temporada disponible.' : 'No seasons are available yet.'}</p>}
        {SEASONS.length > 0 && <SeasonComparison lang={lang} seasonId={seasonId} onSelect={setSeasonId} />}
      </div>
    </section>
  );
}

function SeasonComparison({ lang, seasonId, onSelect }: { lang: Lang; seasonId: string; onSelect: (id: string) => void }) {
  const es = lang === 'es';
  const t = TRANSLATIONS[lang].stats;
  return (
    <div className="stats-comparison">
      <h3 className="subheading">{es ? 'Comparar temporadas' : 'Compare seasons'}</h3>
      <table className="stats-table">
        <caption className="sr-only">{es ? 'Resumen de temporadas completas con el FC Barcelona' : 'Completed FC Barcelona seasons at a glance'}</caption>
        <thead><tr><th scope="col">{t.seasonFilter}</th>
          <th scope="col"><abbr title={es ? 'Partidos' : 'Appearances'}>{es ? 'PJ' : 'MP'}</abbr></th>
          <th scope="col">{t.goals}</th><th scope="col">{t.assists}</th></tr></thead>
        <tbody>
          {SEASONS.map((entry) => (
            <tr key={entry.id} data-selected={entry.id === seasonId}>
              <th scope="row"><button type="button" className="text-link" aria-pressed={entry.id === seasonId}
                onClick={() => onSelect(entry.id)}>{entry.label}</button></th>
              <td>{entry.matches}</td><td>{entry.goals}</td><td>{entry.assists}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <details className="methodology">
        <summary>{es ? 'Cobertura y metodología' : 'Coverage and methodology'}</summary>
        <p>{es ? 'Partidos oficiales de club. Las copas nacionales se agrupan y se excluyen amistosos y partidos de selecciones. Las asistencias y los minutos pueden variar según el criterio del proveedor. G+A por 90 divide las contribuciones entre los minutos jugados y multiplica el resultado por 90.' : 'Official club matches. Domestic cups are grouped. Friendlies and international matches are excluded. Assists and minutes can vary by provider definition. G+A per 90 divides contributions by minutes played and multiplies by 90.'}</p>
        <p>{es ? 'En 2024/25, FBref registra 8 asistencias en Champions y UEFA registra 9. Los récords de la competición siguen el recuento de UEFA.' : 'In 2024/25, FBref records 8 Champions League assists and UEFA records 9. Competition records follow UEFA’s count.'}</p>
        <p>{es ? 'xG, xA, pases clave y regates requieren cobertura comparable de todas las competiciones.' : 'xG, xA, key passes and dribbles require comparable coverage across competitions.'}</p>
        <p>{es ? 'Revisión del archivo' : 'Archive reviewed'} <time dateTime={LAST_UPDATED}>{LAST_UPDATED}</time></p>
      </details>
    </div>
  );
}

function SeasonDetails({ lang, season }: { lang: Lang; season: SeasonStats }) {
  const es = lang === 'es';
  const t = TRANSLATIONS[lang].stats;
  const number = countFormat[lang];
  const per90 = season.minutes > 0 ? rateFormat[lang].format((season.goals + season.assists) * 90 / season.minutes) : '—';
  const mainMetrics = [
    [es ? 'Partidos' : 'Appearances', season.matches, CalendarDays],
    [t.goals, season.goals, Crosshair],
    [t.assists, season.assists, Footprints],
    [t.minutes, season.minutes, Timer],
  ] as const;

  return (
    <>
      <div className="stat-season">
        <div className="stat-lead">
          <h3 className="subheading">{season.label}</h3>
          <strong>{season.goals + season.assists}</strong>
          <span>{es ? 'Contribuciones de gol' : 'Goal contributions'}</span>
          <p>{per90} {t.per90}</p>
        </div>
        <dl className="stat-metrics" aria-label={season.label}>
          {mainMetrics.map(([label, value, Icon]) => (
            <div key={label}><dt><Icon size={19} aria-hidden="true" />{label}</dt><dd>{number.format(value)}</dd></div>
          ))}
        </dl>
      </div>
      <CompetitionBreakdown lang={lang} season={season} />
    </>
  );
}

function CompetitionBreakdown({ lang, season }: { lang: Lang; season: SeasonStats }) {
  const es = lang === 'es';
  const t = TRANSLATIONS[lang].stats;
  const number = countFormat[lang];
  const maxContribution = Math.max(1, ...season.competitions.map((entry) => entry.goals + entry.assists));

  return (
    <div className="stats-layout">
      <div>
        <h3 className="subheading">{es ? 'Producción por competición' : 'Output by competition'}</h3>
        <div className="chart-key" aria-hidden="true">
          <span><i className="bar-goals" />{t.goals}</span>
          <span><i className="bar-assists" />{t.assists}</span>
        </div>
        <div className="stat-chart" aria-hidden="true" key={season.id}>
          {season.competitions.map((entry) => (
            <div key={entry.name} className="chart-row">
              <span className="competition-label"><CompetitionIcon name={entry.name} />{competitionName(entry.name, es)}</span>
              <svg className="chart-track" viewBox="0 0 100 12" preserveAspectRatio="none">
                <rect className="bar-goals" width={entry.goals / maxContribution * 100} height="12" />
                <rect className="bar-assists" x={entry.goals / maxContribution * 100} width={entry.assists / maxContribution * 100} height="12" />
              </svg>
            </div>
          ))}
        </div>
        <a href={season.source} className="text-link stat-source">{es ? 'Fuente de la temporada' : 'Season source'} · {season.publisher}</a>
      </div>
      <table className="stats-table">
        <caption className="sr-only">{es ? 'Cifras por competición' : 'Numbers by competition'} · {season.label}</caption>
        <thead><tr>
          <th scope="col">{es ? 'Competición' : 'Competition'}</th>
          <th scope="col"><abbr title={es ? 'Partidos' : 'Appearances'}>{es ? 'PJ' : 'MP'}</abbr></th>
          <th scope="col"><abbr title={t.goals}>G</abbr></th>
          <th scope="col"><abbr title={t.assists}>A</abbr></th>
          <th scope="col"><abbr title={t.minutes}>Min</abbr></th>
        </tr></thead>
        <tbody>
          {season.competitions.map((entry) => (
            <tr key={entry.name}>
              <th scope="row">{competitionName(entry.name, es)}</th>
              <td>{entry.matches}</td><td>{entry.goals}</td><td>{entry.assists}</td><td>{number.format(entry.minutes)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

import { ClubBadge, CompetitionIcon } from './VisualAssets';
import { useRef, useState, type Ref } from 'react';
import { ChevronRight, Film, MapPin, Search, Vote } from 'lucide-react';
import { ICONIC_MATCHES, MATCH_SOURCES, type IconicMatch } from '../data/raphinha';
import { TRANSLATIONS, type Lang } from '../i18n/translations';

interface IconicMatchesProps {
  lang: Lang;
  votes: Record<string, number>;
  voteStatus: 'loading' | 'local' | 'shared' | 'offline';
  votedId: string | null;
  voting: boolean;
  voteError: boolean;
  onVote: (id: string) => void;
  onRetry: () => void;
}

const dateOptions = { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' } as const;
const dateFormat = { es: new Intl.DateTimeFormat('es', dateOptions), en: new Intl.DateTimeFormat('en', dateOptions) };

function teams(match: IconicMatch) {
  return match.home ? ['FC Barcelona', match.opponent] : [match.opponent, 'FC Barcelona'];
}

const teamNames: Record<string, string> = {
  'FC Barcelona': 'Barça',
  'Bayern München': 'Bayern',
  'Paris Saint-Germain': 'PSG',
};

function searchText(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
}

export function IconicMatches({ lang, ...voteProps }: IconicMatchesProps) {
  const es = lang === 'es';
  const [competition, setCompetition] = useState('');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(ICONIC_MATCHES[0].id);
  const detail = useRef<HTMLElement>(null);
  const search = searchText(query);
  const formatDate = (date: string) => dateFormat[lang].format(new Date(date));
  const competitions = [['', es ? 'Todos' : 'All'], ['UEFA Champions League', 'Champions League'], ['LaLiga EA Sports', 'LaLiga']];
  const filtered = ICONIC_MATCHES.filter((match) =>
    (!competition || match.competition === competition) &&
    searchText(`${match.opponent} ${match.competition} ${match.venue} ${match.date} ${formatDate(match.date)} ${match.badgeEs} ${match.badgeEn}`).includes(search),
  );
  const selected = filtered.find((match) => match.id === selectedId) ?? filtered[0];

  function showMatch(id: string) {
    setSelectedId(id);
    if (window.matchMedia('(max-width: 680px)').matches) {
      detail.current?.focus({ preventScroll: true });
      detail.current?.scrollIntoView({ block: 'start' });
    }
  }

  return (
    <section id="matches" className="section matches-section" aria-labelledby="matches-heading">
      <div className="shell">
        <div className="section-heading match-heading">
          <div>
            <h2 id="matches-heading">{es ? 'Archivo de partidos' : 'Match archive'}<span>.</span></h2>
            <p>{es ? 'Las grandes actuaciones del 11 con el Barça.' : 'The number 11’s standout performances for Barça.'}</p>
          </div>
          <span className="archive-range">FC Barcelona <span aria-hidden="true">/</span> 2024–2025</span>
        </div>
        <div className="match-toolbar">
          <div className="segmented" role="group" aria-label={es ? 'Filtrar por competición' : 'Filter by competition'}>
            {competitions.map(([value, label]) => (
              <button key={value} type="button" aria-pressed={competition === value} onClick={() => setCompetition(value)}>{label}</button>
            ))}
          </div>
          <label className="search-field">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">{es ? 'Buscar partido' : 'Search matches'}</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
              placeholder={es ? 'Rival, estadio o fecha' : 'Opponent, stadium or date'} />
          </label>
        </div>
        {selected ? (
          <div className="match-desk">
            <div className="match-main">
              <MatchDetail lang={lang} selected={selected} detailRef={detail} />
              <MatchVoting lang={lang} selectedId={selected.id} {...voteProps} />
            </div>
            <div className="match-index">
              <div className="index-heading">
                <h3>{es ? 'Selección de partidos' : 'Selected matches'}</h3>
                <span role="status">{String(filtered.length).padStart(2, '0')}</span>
              </div>
              <ul>
                {filtered.map((match) => (
                  <li key={match.id}>
                    <button type="button" aria-pressed={selected.id === match.id} aria-controls="match-detail"
                      onClick={() => showMatch(match.id)} className="index-match">
                      <ClubBadge club={match.opponent} size="sm" />
                      <span className="index-match-info">
                        <span className="index-date">{formatDate(match.date)}</span>
                        <strong>{match.opponent}</strong>
                        <span>{match.competition === 'UEFA Champions League' ? 'Champions League' : 'LaLiga'}</span>
                      </span>
                      <span className="index-score">{match.score.replace(' - ', ':')}</span>
                      <ChevronRight size={16} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="empty-state" role="status">
            <p>{es ? 'No hay partidos que coincidan con la búsqueda.' : 'No matches fit your search.'}</p>
            <button type="button" className="text-link" onClick={() => { setQuery(''); setCompetition(''); }}>
              {es ? 'Limpiar filtros' : 'Clear filters'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function MatchDetail({ lang, selected, detailRef }: { lang: Lang; selected: IconicMatch; detailRef: Ref<HTMLElement> }) {
  const es = lang === 'es';
  const [home, away] = teams(selected);
  const source = MATCH_SOURCES[selected.id];

  return (
    <article id="match-detail" ref={detailRef} tabIndex={-1} className="match-detail" aria-label={es ? 'Ficha del partido seleccionado' : 'Selected match details'}>
      <div key={selected.id} className="match-cover">
        <div className="pitch-lines" aria-hidden="true"><span /><i /></div>
        <div className="match-meta">
          <span className="competition-label"><CompetitionIcon name={selected.competition} />{selected.competition}</span><time dateTime={selected.date}>{dateFormat[lang].format(new Date(selected.date))}</time>
        </div>
        <div className="match-cover-body" aria-live="polite">
          <span className="match-story-label">{es ? selected.badgeEs : selected.badgeEn}</span>
          <h3>{teamNames[home] ?? home} – {teamNames[away] ?? away}</h3>
          <p className="match-score" aria-label={`${home} ${selected.score} ${away}`}><ClubBadge club={home} />{selected.score.replace(' - ', ' : ')}<ClubBadge club={away} /></p>
          <p className="match-venue"><MapPin size={15} aria-hidden="true" /> {selected.venue}</p>
        </div>
      </div>
      <div className="match-report">
        <div className="match-report-copy">
          <p>{es ? selected.summaryEs : selected.summaryEn}</p>
          <a href={source.source} className="text-link">{es ? 'Crónica oficial' : 'Official report'}</a>
          {source.video && <a className="text-link" href={source.video}><Film size={15} aria-hidden="true" />{es ? 'Vídeo oficial' : 'Official video'}</a>}
        </div>
        <dl className="match-contributions">
          <div><dt>{es ? 'Goles' : 'Goals'}</dt><dd>{selected.goals}</dd></div>
          <div><dt>{es ? 'Asistencias' : 'Assists'}</dt><dd>{selected.assists ?? '—'}</dd></div>
        </dl>
      </div>
    </article>
  );
}

function MatchVoting({ lang, selectedId, votes, voteStatus, votedId, voting, voteError, onVote, onRetry }:
  IconicMatchesProps & { selectedId: string }) {
  const es = lang === 'es';
  const t = TRANSLATIONS[lang].matches;
  const canVote = voteStatus === 'local' || voteStatus === 'shared';
  const recorded = es ? 'Voto registrado' : 'Vote recorded';
  const label = votedId === selectedId ? t.votedBtn : (votedId ? recorded : t.voteBtn);

  return (
    <div className="match-voting">
      <button className="button button-outline" type="button"
        disabled={Boolean(votedId) || voting || !canVote}
        onClick={() => onVote(selectedId)}>
        <Vote size={17} aria-hidden="true" />
        {label}
      </button>
      <div aria-live="polite">
        <VoteFeedback lang={lang} status={voteStatus} count={votes[selectedId] ?? 0} onRetry={onRetry} />
        {voteError && <p role="alert">{es ? 'No se confirmó el voto. Inténtalo de nuevo.' : 'Vote not confirmed. Try again.'}</p>}
      </div>
    </div>
  );
}

function VoteFeedback({ lang, status, count, onRetry }:
  Pick<IconicMatchesProps, 'lang' | 'onRetry'> & { status: IconicMatchesProps['voteStatus']; count: number }) {
  const es = lang === 'es';
  const t = TRANSLATIONS[lang].matches;
  if (status === 'loading') return es ? 'Cargando votos…' : 'Loading votes…';
  if (status === 'offline') {
    return <button className="text-link" type="button" onClick={onRetry}>{es ? 'Votación no disponible. Reintentar' : 'Voting unavailable. Retry'}</button>;
  }
  return `${count} ${count === 1 ? t.voteUnit : t.votesUnit}${status === 'local' ? t.localSuffix : ''}`;
}

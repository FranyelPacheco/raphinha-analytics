import { useEffect, useLayoutEffect, useState } from 'react';
import { CareerTimeline, Honours } from './components/CareerTimeline';
import { Hero } from './components/Hero';
import { IconicMatches } from './components/IconicMatches';
import { Navbar } from './components/Navbar';
import { StatsDashboard } from './components/StatsDashboard';
import { EditorialArchive } from './components/EditorialArchive';
import { type Lang } from './i18n/translations';
import {
  fetchMatchVotes, isSupabaseConfigured, localVotes, readLocal, voteMatch, type CommunityStatus,
} from './lib/supabase';

const VOTED_KEY = isSupabaseConfigured ? 'raphinha_11_voted_shared' : 'raphinha_11_voted_match';
const LANG_KEY = 'raphinha_11_lang';

function readVote() {
  try {
    return localStorage.getItem(VOTED_KEY);
  } catch {
    return null;
  }
}

export function App() {
  const [lang, setLang] = useState<Lang>(() => readLocal<Lang>(LANG_KEY, 'es') === 'en' ? 'en' : 'es');
  const [votes, setVotes] = useState<Record<string, number>>(() => isSupabaseConfigured ? {} : localVotes());
  const [votedId, setVotedId] = useState(readVote);
  const [voteStatus, setVoteStatus] = useState<CommunityStatus>(isSupabaseConfigured ? 'loading' : 'local');
  const [readAttempts, setReadAttempts] = useState(0);
  const [voting, setVoting] = useState(false);
  const [voteError, setVoteError] = useState(false);
  const [prioritizePortrait] = useState(() => !location.hash || location.hash === '#top');
  const es = lang === 'es';

  useLayoutEffect(() => {
    const hash = location.hash;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    target.scrollIntoView({ behavior: 'instant' });
    const interaction = new AbortController();
    const cancel = () => interaction.abort();
    for (const event of ['pointerdown', 'wheel', 'keydown']) {
      window.addEventListener(event, cancel, { passive: true, signal: interaction.signal });
    }
    void document.fonts.ready.then(() => {
      if (!interaction.signal.aborted && location.hash === hash) target.scrollIntoView({ behavior: 'instant' });
      cancel();
    });
    return cancel;
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === 'es' ? 'Raphinha 11 | Partidos, estadísticas y trayectoria' : 'Raphinha 11 | Matches, stats and career';
    try { localStorage.setItem(LANG_KEY, JSON.stringify(lang)); } catch { /* La sesión conserva el idioma. */ }
  }, [lang]);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let current = true;
    void fetchMatchVotes().then((data) => {
      if (!current) return;
      setVotes(data);
      setVoteStatus('shared');
    }, () => { if (current) setVoteStatus('offline'); });
    return () => { current = false; };
  }, [readAttempts]);

  async function handleVote(matchId: string) {
    if (votedId || voting) return;
    setVoting(true);
    setVoteError(false);
    try {
      const count = await voteMatch(matchId);
      setVotes((previous) => ({ ...previous, [matchId]: count }));
      setVotedId(matchId);
      try { localStorage.setItem(VOTED_KEY, matchId); } catch { /* El voto remoto ya fue confirmado. */ }
    } catch {
      setVoteError(true);
    } finally {
      setVoting(false);
    }
  }

  return (
    <>
      <a className="skip-link" href="#main">{es ? 'Saltar al contenido' : 'Skip to content'}</a>
      <Navbar lang={lang} onToggleLang={() => setLang((value) => value === 'es' ? 'en' : 'es')} />
      <main id="main" tabIndex={-1}>
        <Hero lang={lang} prioritizePortrait={prioritizePortrait} />
        <IconicMatches lang={lang} votes={votes} voteStatus={voteStatus} votedId={votedId}
          voting={voting} voteError={voteError} onVote={(id) => void handleVote(id)}
          onRetry={() => { setVoteStatus('loading'); setReadAttempts((attempts) => attempts + 1); }} />
        <StatsDashboard lang={lang} />
        <CareerTimeline lang={lang} />
        <Honours lang={lang} />
        <EditorialArchive lang={lang} />
      </main>
      <footer className="site-footer" id="credits">
        <div className="shell footer-layout">
          <div><a className="wordmark" href="#top">RAPHINHA<span className="brand-dot">.</span></a>
            <p>{es ? 'Archivo independiente de aficionados.' : 'Independent supporter archive.'}</p></div>
          <div>
            <p>{es ? 'Fotografías del FC Barcelona' : 'FC Barcelona photography'} · <a className="text-link" href="https://www.fcbarcelona.com/en/football/first-team/squad/24156/raphinha">{es ? 'Retrato' : 'Portrait'}</a> · <a className="text-link" href="https://www.fcbarcelona.com/en/football/first-team/news/4619471/raphinha-reaches-100-goals-for-barca">{es ? 'Celebración' : 'Celebration'}</a> · <a className="text-link" href="https://www.fcbarcelona.com/en/football/first-team/news/4180620/the-best-raphinha">{es ? 'Escudo' : 'Badge'}</a></p>
            <p><a className="text-link" href="https://www.transfermarkt.com/raphinha/erfolge/spieler/411295">{es ? 'Imágenes de trofeos' : 'Trophy images'} · Transfermarkt</a></p>
            <p>{es ? 'Escudos' : 'Crests'} · API-Sports</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;

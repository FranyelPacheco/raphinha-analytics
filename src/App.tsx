import { useEffect, useState } from 'react';
import { CareerTimeline } from './components/CareerTimeline';
import { FanZone } from './components/FanZone';
import { Hero } from './components/Hero';
import { IconicMatches } from './components/IconicMatches';
import { Navbar } from './components/Navbar';
import { StatsDashboard } from './components/StatsDashboard';
import { LAST_UPDATED } from './data/raphinha';
import { TRANSLATIONS, type Lang } from './i18n/translations';
import {
  fetchFanMessages,
  fetchMatchVotes,
  likeFanMessage,
  postFanMessage,
  voteMatch,
  type FanMessage,
} from './lib/supabase';

const VOTED_MATCH_KEY = 'raphinha_11_voted_match';

export function App() {
  const [lang, setLang] = useState<Lang>('es');
  const [messages, setMessages] = useState<FanMessage[]>([]);
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [votedId, setVotedId] = useState<string | null>(() =>
    localStorage.getItem(VOTED_MATCH_KEY),
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    void fetchFanMessages().then(setMessages);
    void fetchMatchVotes().then(setVotes);
  }, []);

  async function handleVote(matchId: string) {
    if (votedId) return;
    const updated = await voteMatch(matchId, votes);
    setVotes(updated);
    setVotedId(matchId);
    localStorage.setItem(VOTED_MATCH_KEY, matchId);
  }

  async function handlePostMessage(input: Omit<FanMessage, 'id' | 'likes' | 'created_at'>) {
    const created = await postFanMessage(input);
    setMessages((prev) => [created, ...prev]);
  }

  async function handleLikeMessage(id: string, currentLikes: number) {
    const nextLikes = await likeFanMessage(id, currentLikes);
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, likes: nextLikes } : m)));
  }

  return (
    <div className="min-h-screen bg-[#070913] text-[#F4F6FB]">
      <Navbar lang={lang} onToggleLang={() => setLang((l) => (l === 'es' ? 'en' : 'es'))} />

      <main>
        <Hero lang={lang} />
        <StatsDashboard lang={lang} />
        <IconicMatches lang={lang} votes={votes} votedId={votedId} onVote={handleVote} />
        <CareerTimeline lang={lang} />
        <FanZone
          lang={lang}
          messages={messages}
          onPostMessage={handlePostMessage}
          onLikeMessage={handleLikeMessage}
        />
      </main>

      <footer className="border-t border-[#1E294A] bg-[#070913] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono-tech text-[#94A3B8]">
          <span>{TRANSLATIONS[lang].footer.note}</span>
          <span>SYNC: {LAST_UPDATED.slice(0, 10)}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;

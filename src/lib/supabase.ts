const url = import.meta.env.VITE_SUPABASE_URL;
const publicKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && publicKey);

const client = url && publicKey
  ? import('@supabase/supabase-js').then(({ createClient }) => createClient(url, publicKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      db: { retry: false, timeout: 7000 },
    }))
  : null;

export type CommunityStatus = 'loading' | 'local' | 'shared' | 'offline';

const VOTES_KEY = 'raphinha_11_match_votes_v2';
const LEGACY_VOTES_KEY = 'raphinha_11_match_votes_v1';
const sampleVotes: Record<string, number> = {
  'barca-bayern-4-1': 142,
  'barca-valladolid-7-0': 98,
  'benfica-barca-4-5': 115,
  'real-madrid-barca-0-4': 164,
  'psg-barca-2-3': 89,
};

export function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function localVotes() {
  const stored = readLocal<Record<string, number> | null>(VOTES_KEY, null);
  if (stored && typeof stored === 'object' && !Array.isArray(stored)) return stored;
  const legacy = readLocal<Record<string, number>>(LEGACY_VOTES_KEY, {});
  return Object.fromEntries(Object.entries(sampleVotes).map(([id, sample]) =>
    [id, Math.max(0, (Number(legacy?.[id]) || 0) - sample)],
  ));
}

export async function fetchMatchVotes(): Promise<Record<string, number>> {
  if (!client) return localVotes();
  const { data, error } = await (await client).from('match_votes').select('match_id, votes');
  if (error) throw error;
  return Object.fromEntries(data.map((row) => [row.match_id, row.votes]));
}

export async function voteMatch(matchId: string): Promise<number> {
  if (client) {
    const { data, error } = await (await client).rpc('increment_match_vote', { target_match_id: matchId });
    if (error || typeof data !== 'number') throw error ?? new Error('Vote was not recorded');
    return data;
  }

  const votes = localVotes();
  const next = (votes[matchId] ?? 0) + 1;
  localStorage.setItem(VOTES_KEY, JSON.stringify({ ...votes, [matchId]: next }));
  return next;
}

import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

export interface FanMessage {
  id: string;
  author: string;
  country: string;
  message: string;
  tag: 'culer' | 'brasil' | 'capitan' | 'hattrick';
  likes: number;
  created_at: string;
}

const LOCAL_MESSAGES_KEY = 'raphinha_11_fan_messages_v1';
const LOCAL_VOTES_KEY = 'raphinha_11_match_votes_v1';

const SEED_MESSAGES: FanMessage[] = [
  {
    id: 'seed-1',
    author: 'Marc_FCB',
    country: 'CAT',
    message: 'Desde el hat-trick al Bayern quedó claro: el #11 lleva el brazalete con puro carácter blaugrana.',
    tag: 'capitan',
    likes: 42,
    created_at: '2026-11-28T18:30:00Z',
  },
  {
    id: 'seed-2',
    author: 'ThiagoBR',
    country: 'BRA',
    message: 'Orgulho de Porto Alegre! Da Restinga direto para o topo da Europa.',
    tag: 'brasil',
    likes: 31,
    created_at: '2026-11-29T14:10:00Z',
  },
  {
    id: 'seed-3',
    author: 'ElenaCuler11',
    country: 'ESP',
    message: 'Esa presión al minuto 88 y el gol al 96 en Da Luz no se olvidan nunca.',
    tag: 'hattrick',
    likes: 27,
    created_at: '2026-12-01T20:05:00Z',
  },
];

const SEED_VOTES: Record<string, number> = {
  'barca-bayern-4-1': 142,
  'barca-valladolid-7-0': 98,
  'benfica-barca-4-5': 115,
  'real-madrid-barca-0-4': 164,
  'psg-barca-2-3': 89,
};

export async function fetchFanMessages(): Promise<FanMessage[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('fan_messages')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(30);
    if (!error && data) return data as FanMessage[];
  }

  const raw = localStorage.getItem(LOCAL_MESSAGES_KEY);
  if (!raw) {
    localStorage.setItem(LOCAL_MESSAGES_KEY, JSON.stringify(SEED_MESSAGES));
    return SEED_MESSAGES;
  }
  try {
    return JSON.parse(raw) as FanMessage[];
  } catch {
    return SEED_MESSAGES;
  }
}

export async function postFanMessage(
  input: Omit<FanMessage, 'id' | 'likes' | 'created_at'>,
): Promise<FanMessage> {
  if (supabase) {
    const { data, error } = await supabase
      .from('fan_messages')
      .insert([{ ...input, likes: 0 }])
      .select()
      .single();
    if (!error && data) return data as FanMessage;
  }

  const existing = await fetchFanMessages();
  const created: FanMessage = {
    ...input,
    id: `local-${Date.now()}`,
    likes: 0,
    created_at: new Date().toISOString(),
  };
  const updated = [created, ...existing].slice(0, 40);
  localStorage.setItem(LOCAL_MESSAGES_KEY, JSON.stringify(updated));
  return created;
}

export async function likeFanMessage(id: string, currentLikes: number): Promise<number> {
  let nextLikes = currentLikes + 1;
  if (supabase && !id.startsWith('seed-') && !id.startsWith('local-')) {
    const { data, error } = await supabase.rpc('increment_fan_like', { target_id: id });
    if (!error && typeof data === 'number') {
      nextLikes = data;
    }
  }
  const existing = await fetchFanMessages();
  const updated = existing.map((m) => (m.id === id ? { ...m, likes: nextLikes } : m));
  localStorage.setItem(LOCAL_MESSAGES_KEY, JSON.stringify(updated));
  return nextLikes;
}

export async function fetchMatchVotes(): Promise<Record<string, number>> {
  if (supabase) {
    const { data, error } = await supabase.from('match_votes').select('match_id, votes');
    if (!error && data && data.length > 0) {
      return Object.fromEntries(data.map((r) => [r.match_id as string, r.votes as number]));
    }
  }
  const raw = localStorage.getItem(LOCAL_VOTES_KEY);
  if (!raw) {
    localStorage.setItem(LOCAL_VOTES_KEY, JSON.stringify(SEED_VOTES));
    return SEED_VOTES;
  }
  try {
    return JSON.parse(raw) as Record<string, number>;
  } catch {
    return SEED_VOTES;
  }
}

export async function voteMatch(matchId: string, currentVotes: Record<string, number>): Promise<Record<string, number>> {
  let nextCount = (currentVotes[matchId] ?? 0) + 1;

  if (supabase) {
    const { data, error } = await supabase.rpc('increment_match_vote', { target_match_id: matchId });
    if (!error && typeof data === 'number') {
      nextCount = data;
    }
  }
  const updated = { ...currentVotes, [matchId]: nextCount };
  localStorage.setItem(LOCAL_VOTES_KEY, JSON.stringify(updated));
  return updated;
}

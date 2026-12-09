import { Award, Crown, Medal, Shield, Star, Trophy } from 'lucide-react';

const TEAM_IDS: Record<string, number> = {
  'FC Barcelona': 529, 'Bayern München': 157, 'SL Benfica': 211,
  'Real Madrid': 541, 'Real Valladolid': 720, 'Paris Saint-Germain': 85,
  'Vitória SC': 224, 'Sporting CP': 228, 'Stade Rennais': 94,
  'Leeds United': 63, 'Seleção Brasileira': 6,
};

export function ClubBadge({ club, size = 'md' }: { club: string; size?: 'sm' | 'md' }) {
  const id = TEAM_IDS[club];
  return id ? <img className={`club-badge ${size}`} src={`${import.meta.env.BASE_URL}media/teams/${id}.png`}
    alt="" width="40" height="40" loading="lazy" /> : <Shield size={24} aria-hidden="true" />;
}

export function CompetitionIcon({ name, size = 18 }: { name: string; size?: number }) {
  const title = name.toLowerCase();
  const Icon = title.includes('champions') ? Star : title.includes('super') ? Award
    : title.includes('laliga') ? Crown : title.includes('taça da liga') ? Medal : Trophy;
  return <Icon className="competition-icon" size={size} aria-hidden="true" />;
}

export function TrophyArtwork({ name }: { name: string }) {
  const id = name.startsWith('LaLiga') ? 11 : name === 'Copa del Rey' ? 94
    : name === 'Supercopa de España' ? 93 : name === 'Taça de Portugal' ? 100 : 246;
  return <img className="trophy-photo" alt="" width="100" height="100" loading="lazy" src={`${import.meta.env.BASE_URL}media/cup-${id}.png`} />;
}

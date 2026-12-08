import snapshot from './stats-snapshot.json';

export interface CompetitionBreakdown {
  name: string;
  matches: number;
  goals: number;
  assists: number;
  minutes: number;
}

export interface SeasonStats {
  id: string;
  label: string;
  publisher: string;
  source: string;
  matches: number;
  minutes: number;
  goals: number;
  assists: number;
  competitions: CompetitionBreakdown[];
}

export interface IconicMatch {
  id: string;
  date: string;
  competition: string;
  opponent: string;
  home: boolean;
  score: string;
  venue: string;
  goals: number;
  assists: number;
  badgeEs: string;
  badgeEn: string;
  summaryEs: string;
  summaryEn: string;
}

export interface CareerClub {
  id: string;
  period: string;
  club: string;
  matches: number;
  goals: number;
  highlightEs: string;
  highlightEn: string;
}

export interface TrophyItem {
  id: string;
  year: string;
  titleEs: string;
  titleEn: string;
  club: string;
  source?: string;
}

export const PLAYER_INFO = snapshot.player;
export const LAST_UPDATED = snapshot.lastUpdated;
export const SEASONS: SeasonStats[] = snapshot.seasons;

export const PLAYER_SOURCE = 'https://www.fcbarcelona.com/en/football/first-team/squad/24156/raphinha';
export const CLUB_HONOURS_SOURCE = 'https://www.fcbarcelona.com/en/football/first-team/news/4604888/raphinha-will-be-a-culer-until-2030';
export const CLUB_SEASON_SOURCE = 'https://www.fcbarcelona.com/en/football/first-team/news/4472336/raphinha-comes-to-the-fore';
export const UEFA_SEASON_SOURCE = 'https://www.uefa.com/uefachampionsleague/news/0291-1be52628e744-a25f57a62887-1000--champions-league-top-scorers-serhou-guirassy-leads-the-way/';
export const UEFA_RECORD_SOURCE = 'https://www.uefa.com/uefachampionsleague/news/0299-1dced6ab5e55-f106b3cd189c-1000--uefa-champions-league-2024-25-season-in-numbers/';

export const MATCH_SOURCES: Record<string, { source: string; video?: string }> = {
  'barca-bayern-4-1': {
    source: 'https://www.fcbarcelona.com/en/football/first-team/news/4154813/fc-barcelona-4-1-bayern-munich-poetry-in-motion/featured',
    video: 'https://www.youtube.com/watch?v=xhoEELxJUUo',
  },
  'benfica-barca-4-5': { source: 'https://www.fcbarcelona.com/en/matches/123297' },
  'real-madrid-barca-0-4': {
    source: 'https://www.laliga.com/partido/temporada-2024-2025-laliga-ea-sports-real-madrid-fc-barcelona-11',
    video: 'https://www.laliga.com/es-NL/videos/resumen-y-goles-del-real-madrid-fc-barcelona-elclasico-octubre-2024',
  },
  'barca-valladolid-7-0': {
    source: 'https://www.fcbarcelona.com/en/news/4103709/unforgettable-day-for-raphinha',
    video: 'https://www.youtube.com/watch?v=kVI6EAbINag',
  },
  'psg-barca-2-3': { source: 'https://www.uefa.com/uefachampionsleague/match/2040495/' },
};

export const ICONIC_MATCHES: IconicMatch[] = [
  {
    id: 'barca-bayern-4-1',
    date: '2024-10-23',
    competition: 'UEFA Champions League',
    opponent: 'Bayern München',
    home: true,
    score: '4 - 1',
    venue: 'Estadi Olímpic Lluís Companys',
    goals: 3,
    assists: 0,
    badgeEs: 'HAT-TRICK EUROPEO',
    badgeEn: 'UCL HAT-TRICK',
    summaryEs: 'Exhibición total con brazalete de capitán: tres goles de diferente factura para romper la racha ante el Bayern.',
    summaryEn: 'Captain display with a clinical hat-trick of three distinct finishes to dismantle Bayern in Montjuïc.',
  },
  {
    id: 'benfica-barca-4-5',
    date: '2025-01-21',
    competition: 'UEFA Champions League',
    opponent: 'SL Benfica',
    home: false,
    score: '4 - 5',
    venue: 'Estádio da Luz',
    goals: 2,
    assists: 0,
    badgeEs: 'REMONTADA 90+6\'',
    badgeEn: '90+6\' COMEBACK',
    summaryEs: 'Doblete bajo la lluvia en Lisboa, incluyendo el sprint y definición letal en el minuto 96 para sellar el 4-5.',
    summaryEn: 'Brace in the Lisbon rain, capped by a 96th-minute breakaway winner to seal an unforgettable 4-5 comeback.',
  },
  {
    id: 'real-madrid-barca-0-4',
    date: '2024-10-26',
    competition: 'LaLiga EA Sports',
    opponent: 'Real Madrid',
    home: false,
    score: '0 - 4',
    venue: 'Santiago Bernabéu',
    goals: 1,
    assists: 1,
    badgeEs: 'EL CLÁSICO',
    badgeEn: 'EL CLÁSICO',
    summaryEs: 'Asistencia milimétrica a Lamine Yamal y vaselina perfecta para cerrar la goleada histórica en Madrid.',
    summaryEn: 'Pinpoint assist and a cold-blooded chip to cap a 0-4 statement victory at the Bernabéu.',
  },
  {
    id: 'barca-valladolid-7-0',
    date: '2024-08-31',
    competition: 'LaLiga EA Sports',
    opponent: 'Real Valladolid',
    home: true,
    score: '7 - 0',
    venue: 'Estadi Olímpic Lluís Companys',
    goals: 3,
    assists: 1,
    badgeEs: 'PRIMER HAT-TRICK',
    badgeEn: 'FIRST HAT-TRICK',
    summaryEs: 'Primer triplete como jugador del FC Barcelona, liderando cada transición ofensiva del equipo.',
    summaryEn: 'First career hat-trick for FC Barcelona, dictating tempo and attacking transitions from minute one.',
  },
  {
    id: 'psg-barca-2-3',
    date: '2024-04-10',
    competition: 'UEFA Champions League',
    opponent: 'Paris Saint-Germain',
    home: false,
    score: '2 - 3',
    venue: 'Parc des Princes',
    goals: 2,
    assists: 0,
    badgeEs: 'CUARTOS UCL',
    badgeEn: 'UCL QUARTER-FINAL',
    summaryEs: 'Primer doblete en Champions League con volea de primera tras pase de Pedri para silenciar París.',
    summaryEn: 'First UCL brace highlighted by a first-time volley from Pedri’s lofted pass in Paris.',
  },
];

export const CAREER_CLUBS: CareerClub[] = [
  {
    id: 'vitoria', matches: 85, goals: 22,
    period: '2016 — 2018',
    club: 'Vitória SC',
    highlightEs: 'Salto a Europa desde Brasil y explosión como extremo desequilibrante en la Primeira Liga.',
    highlightEn: 'European breakthrough from Brazil, establishing himself as an electric winger in Primeira Liga.',
  },
  {
    id: 'sporting', matches: 41, goals: 9,
    period: '2018 — 2019',
    club: 'Sporting CP',
    highlightEs: 'Primeros títulos nacionales en Lisboa: Taça de Portugal y Taça da Liga.',
    highlightEn: 'First senior silverware in Lisbon: Taça de Portugal and Taça da Liga.',
  },
  {
    id: 'rennes', matches: 36, goals: 8,
    period: '2019 — 2020',
    club: 'Stade Rennais',
    highlightEs: 'Clasificación histórica del Rennes a la UEFA Champions League.',
    highlightEn: 'Helped guide Rennes to their first-ever UEFA Champions League qualification.',
  },
  {
    id: 'leeds', matches: 67, goals: 17,
    period: '2020 — 2022',
    club: 'Leeds United',
    highlightEs: 'Ídolo de Elland Road bajo Marcelo Bielsa y salvación épica en la última jornada.',
    highlightEn: 'Elland Road talisman under Marcelo Bielsa and final-day Premier League survival heroics.',
  },
  {
    id: 'barca',
    matches: SEASONS.reduce((sum, season) => sum + season.matches, 0),
    goals: SEASONS.reduce((sum, season) => sum + season.goals, 0),
    period: '2022 — Presente',
    club: 'FC Barcelona',
    highlightEs: 'Dorsal #11, capitán blaugrana y referente ofensivo en LaLiga y Champions League.',
    highlightEn: 'Number #11, FC Barcelona captain, and offensive leader in LaLiga and Champions League.',
  },
  {
    id: 'brasil', matches: 44, goals: 12,
    period: '2021 — Presente',
    club: 'Seleção Brasileira',
    highlightEs: 'Debutó con la Canarinha en 2021 y disputó los Mundiales de 2022 y 2026.',
    highlightEn: 'He made his senior Brazil debut in 2021 and played in the 2022 and 2026 World Cups.',
  },
];

export const TROPHIES: TrophyItem[] = [
  { id: 't7', year: '2026', titleEs: 'LaLiga EA Sports', titleEn: 'LaLiga EA Sports', club: 'FC Barcelona' },
  { id: 't8', year: '2026', titleEs: 'Supercopa de España', titleEn: 'Spanish Super Cup', club: 'FC Barcelona' },
  { id: 't1', year: '2025', titleEs: 'LaLiga EA Sports', titleEn: 'LaLiga EA Sports', club: 'FC Barcelona' },
  { id: 't2', year: '2025', titleEs: 'Copa del Rey', titleEn: 'Copa del Rey', club: 'FC Barcelona' },
  { id: 't3', year: '2025', titleEs: 'Supercopa de España', titleEn: 'Spanish Super Cup', club: 'FC Barcelona' },
  { id: 't4', year: '2023', titleEs: 'LaLiga Santander', titleEn: 'LaLiga Santander', club: 'FC Barcelona' },
  { id: 't5', year: '2023', titleEs: 'Supercopa de España', titleEn: 'Spanish Super Cup', club: 'FC Barcelona' },
  { id: 't6', year: '2019', titleEs: 'Taça de Portugal', titleEn: 'Portuguese Cup', club: 'Sporting CP', source: 'https://www.sporting.pt/pt/noticias/futebol/equipa-principal/2019-05-25/e-nossa' },
  { id: 't9', year: '2019', titleEs: 'Taça da Liga', titleEn: 'Portuguese League Cup', club: 'Sporting CP', source: 'https://www.sporting.pt/pt/noticias/futebol/equipa-principal/2019-01-26/taca-da-liga-e-verde-e-branca-outra-vez' },
];

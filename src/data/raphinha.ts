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
  club: string;
  matches: number;
  minutes: number;
  goals: number;
  assists: number;
  xG: number;
  xA: number;
  keyPasses: number;
  dribbles: number;
  competitions: CompetitionBreakdown[];
}

export interface RadarMetric {
  key: string;
  labelEs: string;
  labelEn: string;
  value: number;
}

export interface IconicMatch {
  id: string;
  date: string;
  competition: string;
  opponent: string;
  score: string;
  venue: string;
  goals: number;
  assists: number;
  rating: string;
  badgeEs: string;
  badgeEn: string;
  summaryEs: string;
  summaryEn: string;
}

export interface CareerClub {
  id: string;
  period: string;
  club: string;
  country: string;
  matches: number;
  goals: number;
  assists: number;
  highlightEs: string;
  highlightEn: string;
  accent: string;
}

export interface TrophyItem {
  id: string;
  year: string;
  titleEs: string;
  titleEn: string;
  club: string;
}

export interface QuizQuestion {
  id: string;
  questionEs: string;
  questionEn: string;
  optionsEs: string[];
  optionsEn: string[];
  correctIndex: number;
  factEs: string;
  factEn: string;
}

export const PLAYER_INFO = snapshot.player;
export const LAST_UPDATED = snapshot.lastUpdated;
export const DATA_SOURCE = snapshot.source;
export const SEASONS: SeasonStats[] = snapshot.seasons;

export const RADAR_METRICS: RadarMetric[] = [
  { key: 'pace', labelEs: 'Velocidad', labelEn: 'Pace', value: 91 },
  { key: 'dribbling', labelEs: 'Regate', labelEn: 'Dribbling', value: 90 },
  { key: 'shooting', labelEs: 'Definición', labelEn: 'Finishing', value: 89 },
  { key: 'vision', labelEs: 'Último Pase', labelEn: 'Key Passing', value: 92 },
  { key: 'pressing', labelEs: 'Presión Alta', labelEn: 'Pressing', value: 95 },
  { key: 'clutch', labelEs: 'Noches Grandes', labelEn: 'Clutch Factor', value: 94 },
];

export const ICONIC_MATCHES: IconicMatch[] = [
  {
    id: 'barca-bayern-4-1',
    date: '2024-10-23',
    competition: 'UEFA Champions League',
    opponent: 'Bayern München',
    score: '4 - 1',
    venue: 'Estadi Olímpic Lluís Companys',
    goals: 3,
    assists: 0,
    rating: '9.9',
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
    score: '4 - 5',
    venue: 'Estádio da Luz',
    goals: 2,
    assists: 0,
    rating: '9.6',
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
    score: '0 - 4',
    venue: 'Santiago Bernabéu',
    goals: 1,
    assists: 1,
    rating: '9.3',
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
    score: '7 - 0',
    venue: 'Estadi Olímpic Lluís Companys',
    goals: 3,
    assists: 1,
    rating: '10.0',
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
    score: '2 - 3',
    venue: 'Parc des Princes',
    goals: 2,
    assists: 0,
    rating: '9.4',
    badgeEs: 'CUARTOS UCL',
    badgeEn: 'UCL QUARTER-FINAL',
    summaryEs: 'Primer doblete en Champions League con volea de primera tras pase de Pedri para silenciar París.',
    summaryEn: 'First UCL brace highlighted by a first-time volley from Pedri’s lofted pass in Paris.',
  },
];

export const CAREER_CLUBS: CareerClub[] = [
  {
    id: 'vitoria',
    period: '2016 — 2018',
    club: 'Vitória SC',
    country: 'Portugal',
    matches: 85,
    goals: 22,
    assists: 13,
    highlightEs: 'Salto a Europa desde Brasil y explosión como extremo desequilibrante en la Primeira Liga.',
    highlightEn: 'European breakthrough from Brazil, establishing himself as an electric winger in Primeira Liga.',
    accent: '#94A3B8',
  },
  {
    id: 'sporting',
    period: '2018 — 2019',
    club: 'Sporting CP',
    country: 'Portugal',
    matches: 41,
    goals: 9,
    assists: 5,
    highlightEs: 'Primeros títulos nacionales en Lisboa: Taça de Portugal y Taça da Liga.',
    highlightEn: 'First senior silverware in Lisbon: Taça de Portugal and Taça da Liga.',
    accent: '#10B981',
  },
  {
    id: 'rennes',
    period: '2019 — 2020',
    club: 'Stade Rennais',
    country: 'France',
    matches: 36,
    goals: 8,
    assists: 7,
    highlightEs: 'Clasificación histórica del Rennes a la UEFA Champions League.',
    highlightEn: 'Helped guide Rennes to their first-ever UEFA Champions League qualification.',
    accent: '#EF4444',
  },
  {
    id: 'leeds',
    period: '2020 — 2022',
    club: 'Leeds United',
    country: 'England',
    matches: 67,
    goals: 17,
    assists: 12,
    highlightEs: 'Ídolo de Elland Road bajo Marcelo Bielsa y salvación épica en la última jornada.',
    highlightEn: 'Elland Road talisman under Marcelo Bielsa and final-day Premier League survival heroics.',
    accent: '#EDBB00',
  },
  {
    id: 'barca',
    period: '2022 — Presente',
    club: 'FC Barcelona',
    country: 'Spain',
    matches: 188,
    goals: 80,
    assists: 68,
    highlightEs: 'Dorsal #11, capitán blaugrana y referente ofensivo en LaLiga y Champions League.',
    highlightEn: 'Number #11, FC Barcelona captain, and offensive leader in LaLiga and Champions League.',
    accent: '#A50044',
  },
  {
    id: 'brasil',
    period: '2021 — Presente',
    club: 'Seleção Brasileira',
    country: 'Brazil',
    matches: 38,
    goals: 12,
    assists: 8,
    highlightEs: 'Titular indiscutible con la Canarinha en Eliminatorias, Mundial y Copa América.',
    highlightEn: 'Key starter for Brazil across World Cup Qualifiers, World Cup, and Copa América.',
    accent: '#1D7AFC',
  },
];

export const TROPHIES: TrophyItem[] = [
  { id: 't1', year: '2025', titleEs: 'LaLiga EA Sports', titleEn: 'LaLiga EA Sports', club: 'FC Barcelona' },
  { id: 't2', year: '2025', titleEs: 'Copa del Rey', titleEn: 'Copa del Rey', club: 'FC Barcelona' },
  { id: 't3', year: '2025', titleEs: 'Supercopa de España', titleEn: 'Spanish Super Cup', club: 'FC Barcelona' },
  { id: 't4', year: '2023', titleEs: 'LaLiga Santander', titleEn: 'LaLiga Santander', club: 'FC Barcelona' },
  { id: 't5', year: '2023', titleEs: 'Supercopa de España', titleEn: 'Spanish Super Cup', club: 'FC Barcelona' },
  { id: 't6', year: '2019', titleEs: 'Taça de Portugal', titleEn: 'Taça de Portugal', club: 'Sporting CP' },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    questionEs: '¿Contra qué club logró Raphinha su primer hat-trick en Champions League con el Barça?',
    questionEn: 'Against which club did Raphinha score his first UCL hat-trick for Barça?',
    optionsEs: ['Paris Saint-Germain', 'Bayern München', 'SL Benfica', 'Borussia Dortmund'],
    optionsEn: ['Paris Saint-Germain', 'Bayern München', 'SL Benfica', 'Borussia Dortmund'],
    correctIndex: 1,
    factEs: 'El 23 de octubre de 2024 marcó 3 goles ante el Bayern (4-1) llevando el brazalete de capitán.',
    factEn: 'On Oct 23, 2024 he netted 3 goals vs Bayern (4-1) while wearing the captain armband.',
  },
  {
    id: 'q2',
    questionEs: '¿Qué entrenador fue clave en su explosión en el Leeds United?',
    questionEn: 'Which manager was key to Raphinha’s breakout at Leeds United?',
    optionsEs: ['Jurgen Klopp', 'Marcelo Bielsa', 'Unai Emery', 'Carlo Ancelotti'],
    optionsEn: ['Jurgen Klopp', 'Marcelo Bielsa', 'Unai Emery', 'Carlo Ancelotti'],
    correctIndex: 1,
    factEs: 'Bajo Marcelo Bielsa en Leeds (2020-2022) se convirtió en uno de los extremos más deseados de la Premier.',
    factEn: 'Under Marcelo Bielsa at Leeds (2020-2022), he became one of the Premier League’s top wingers.',
  },
  {
    id: 'q3',
    questionEs: '¿En qué ciudad de Brasil nació Raphael Dias Belloli?',
    questionEn: 'In which Brazilian city was Raphael Dias Belloli born?',
    optionsEs: ['São Paulo', 'Porto Alegre', 'Río de Janeiro', 'Belo Horizonte'],
    optionsEn: ['São Paulo', 'Porto Alegre', 'Rio de Janeiro', 'Belo Horizonte'],
    correctIndex: 1,
    factEs: 'Nació el 14 de diciembre de 1996 en Porto Alegre, creciendo en el barrio Restinga.',
    factEn: 'Born on December 14, 1996 in Porto Alegre, growing up in the Restinga neighborhood.',
  },
  {
    id: 'q4',
    questionEs: '¿Qué dorsal heredó en el FC Barcelona en la temporada 2023/24?',
    questionEn: 'Which shirt number did he take at FC Barcelona in 2023/24?',
    optionsEs: ['Dorsal #7', 'Dorsal #10', 'Dorsal #11', 'Dorsal #22'],
    optionsEn: ['Number #7', 'Number #10', 'Number #11', 'Number #22'],
    correctIndex: 2,
    factEs: 'Tras usar el #22 en su primer año, tomó el icónico #11 blaugrana.',
    factEn: 'After wearing #22 in his debut season, he took the iconic #11 shirt.',
  },
];

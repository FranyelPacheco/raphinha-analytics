export type Lang = 'es' | 'en';

export const TRANSLATIONS = {
  es: {
    nav: {
      stats: 'Estadísticas',
      matches: 'Partidos',
      career: 'Trayectoria',
    },
    stats: {
      seasonFilter: 'Temporada',
      goals: 'Goles',
      assists: 'Asistencias',
      minutes: 'Minutos',
      per90: 'G+A cada 90 min',
    },
    matches: {
      voteBtn: 'Votar partido',
      votedBtn: 'Votado',
      voteUnit: 'voto',
      votesUnit: 'votos',
      localSuffix: ' en este navegador',
    },
  },
  en: {
    nav: {
      stats: 'Stats',
      matches: 'Matches',
      career: 'Career',
    },
    stats: {
      seasonFilter: 'Season',
      goals: 'Goals',
      assists: 'Assists',
      minutes: 'Minutes',
      per90: 'G+A per 90 min',
    },
    matches: {
      voteBtn: 'Vote match',
      votedBtn: 'Voted',
      voteUnit: 'vote',
      votesUnit: 'votes',
      localSuffix: ' in this browser',
    },
  },
} as const;

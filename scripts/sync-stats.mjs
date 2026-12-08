import { readFile, writeFile, rename } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';

const snapshotPath = new URL('../src/data/stats-snapshot.json', import.meta.url);
const columns = ['matches', 'minutes', 'goals', 'assists'];
const playerId = 1496;
const clubId = 529;

function sumCompetitions(competitions) {
  return Object.fromEntries(columns.map((column) => [
    column,
    competitions.reduce((sum, competition) => {
      const value = competition[column];
      if (!Number.isSafeInteger(value) || value < 0) {
        throw new Error(`Dato ausente o inválido: ${competition.name} / ${column}`);
      }
      return sum + value;
    }, 0),
  ]));
}

function validate(snapshot) {
  const ids = new Set();
  if (!snapshot.seasons.length) throw new Error('El archivo no contiene temporadas.');
  for (const season of snapshot.seasons) {
    if (!/^\d{4}-\d{2}$/.test(season.id) || ids.has(season.id) || !season.publisher || !season.source.startsWith('https://')) {
      throw new Error(`Fuente o identificador inválido: ${season.id}`);
    }
    ids.add(season.id);
    if (!season.competitions.length || new Set(season.competitions.map(({ name }) => name)).size !== season.competitions.length) {
      throw new Error(`Desglose vacío o duplicado: ${season.id}`);
    }
    const totals = sumCompetitions(season.competitions);
    for (const column of columns) {
      if (totals[column] !== season[column]) throw new Error(`Total incoherente: ${season.id} / ${column}`);
    }
  }
}

function competitionGroup(league) {
  if (league?.id === 140) return 'LaLiga';
  if (league?.id === 2 || league?.id === 3) return 'Europa';
  if (/^(copa del rey|super cup|supercopa de españa)$/i.test(league?.name ?? '') && league.country === 'Spain') return 'Copas nacionales';
  throw new Error(`Competición sin clasificar: ${league?.name ?? 'desconocida'}`);
}

async function fetchSeason(year, season, key) {
  const url = new URL('https://v3.football.api-sports.io/players');
  url.search = new URLSearchParams({ id: String(playerId), season: year });
  const response = await fetch(url, { headers: { 'x-apisports-key': key }, signal: AbortSignal.timeout(12_000) });
  if (!response.ok) throw new Error(`API-Football respondió HTTP ${response.status}.`);
  const payload = await response.json();
  if (Object.keys(payload.errors ?? {}).length > 0 || payload.paging?.total > 1) {
    throw new Error('La respuesta de API-Football es incompleta.');
  }

  const rows = payload.response?.find((item) => item.player?.id === playerId)?.statistics
    ?.filter((item) => item.team?.id === clubId && item.games?.appearences > 0);
  if (!rows?.length || new Set(rows.map((row) => row.league?.id)).size !== rows.length) {
    throw new Error('La respuesta no contiene desgloses únicos de FC Barcelona.');
  }
  const groups = Map.groupBy(rows, (row) => competitionGroup(row.league));
  const names = { LaLiga: 'LaLiga', Europa: season.id === '2022-23' ? 'Champions + Europa League' : 'Champions League', 'Copas nacionales': 'Copas nacionales' };
  const competitions = Object.entries(names).map(([group, name]) => {
    const items = groups.get(group);
    if (!items?.length) throw new Error(`Faltan datos para ${name}.`);
    return {
      name,
      ...sumCompetitions(items.map((item) => ({
        name: item.league.name,
        matches: item.games.appearences,
        minutes: item.games.minutes,
        goals: item.goals?.total,
        assists: item.goals?.assists,
      }))),
    };
  });
  const totals = sumCompetitions(competitions);
  if (totals.matches !== season.matches || totals.goals !== season.goals) {
    throw new Error('El proveedor discrepa en partidos o goles. Revisa la cobertura antes de publicar.');
  }
  return { ...season, ...totals, competitions, publisher: 'API-Football', source: 'https://www.api-football.com/documentation-v3#tag/Players' };
}

try {
  const snapshot = JSON.parse(await readFile(snapshotPath, 'utf8'));
  validate(snapshot);
  const args = process.argv.slice(2);
  const seasonArg = args.find((arg) => arg.startsWith('--season='));
  if (args.some((arg) => arg !== '--apply' && arg !== seasonArg)) throw new Error('Argumentos admitidos: --season=AAAA y --apply.');
  const year = seasonArg?.slice('--season='.length);
  const apply = args.includes('--apply');
  if (!year) {
    if (seasonArg || apply) throw new Error('Indica --season=AAAA para consultar o aplicar.');
    console.log(`[sync-stats] ${snapshot.seasons.length} temporadas validadas. El archivo conserva su fecha de revisión.`);
  } else {
    if (!/^\d{4}$/.test(year)) throw new Error('Indica una temporada completa con --season=AAAA.');
    const index = snapshot.seasons.findIndex((season) => season.id.startsWith(`${year}-`));
    if (index === -1) throw new Error('La temporada solicitada todavía no forma parte del archivo.');
    const key = process.env.API_FOOTBALL_KEY;
    if (!key) throw new Error('Falta API_FOOTBALL_KEY.');
    const updated = await fetchSeason(year, snapshot.seasons[index], key);
    if (!apply) {
      console.log(JSON.stringify(updated, null, 2));
    } else {
      snapshot.seasons[index] = updated;
      snapshot.lastUpdated = new Date().toISOString().slice(0, 10);
      validate(snapshot);
      const temporary = new URL(`stats-snapshot.${randomUUID()}.tmp`, snapshotPath);
      await writeFile(temporary, JSON.stringify(snapshot, null, 2) + '\n', { flag: 'wx' });
      await rename(temporary, snapshotPath);
      console.log(`[sync-stats] Temporada ${updated.label} publicada desde ${updated.publisher}.`);
    }
  }
} catch (error) {
  console.error('[sync-stats]', error.message);
  process.exitCode = 1;
}

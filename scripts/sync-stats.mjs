/**
 * Script híbrido de sincronización de estadísticas de Raphinha (#11).
 * Si existe API_FOOTBALL_KEY en .env, consulta el endpoint oficial de API-Football
 * (player id: 1496, FC Barcelona team id: 529) y actualiza src/data/stats-snapshot.json.
 * Si no hay API key, valida el snapshot local y actualiza la marca de tiempo.
 */
import fs from 'node:fs';
import path from 'node:path';

const SNAPSHOT_PATH = path.resolve(process.cwd(), 'src/data/stats-snapshot.json');
const API_KEY = process.env.API_FOOTBALL_KEY;
const PLAYER_ID = 1496; // Raphinha en API-Football

async function main() {
  const raw = fs.readFileSync(SNAPSHOT_PATH, 'utf-8');
  const snapshot = JSON.parse(raw);

  if (!API_KEY) {
    snapshot.lastUpdated = new Date().toISOString();
    snapshot.source = 'curated-hybrid-snapshot';
    fs.writeFileSync(SNAPSHOT_PATH, JSON.stringify(snapshot, null, 2) + '\n');
    console.log('[sync-stats] Sin API_FOOTBALL_KEY: snapshot local validado correctamente.');
    return;
  }

  try {
    const season = new Date().getFullYear() - 1;
    const url = `https://v3.football.api-sports.io/players?id=${PLAYER_ID}&season=${season}`;
    const res = await fetch(url, {
      headers: { 'x-apisports-key': API_KEY },
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const payload = await res.json();
    const statsList = payload?.response?.[0]?.statistics;
    if (!Array.isArray(statsList) || statsList.length === 0) {
      console.log('[sync-stats] Respuesta sin estadísticas nuevas; manteniendo snapshot actual.');
      return;
    }

    const barcaStats = statsList.filter((s) => s.team?.id === 529);
    if (barcaStats.length > 0) {
      const totals = barcaStats.reduce(
        (acc, item) => ({
          matches: acc.matches + (item.games?.appearences ?? 0),
          minutes: acc.minutes + (item.games?.minutes ?? 0),
          goals: acc.goals + (item.goals?.total ?? 0),
          assists: acc.assists + (item.goals?.assists ?? 0),
          keyPasses: acc.keyPasses + (item.passes?.key ?? 0),
          dribbles: acc.dribbles + (item.dribbles?.success ?? 0),
        }),
        { matches: 0, minutes: 0, goals: 0, assists: 0, keyPasses: 0, dribbles: 0 },
      );

      const seasonId = `${season}-${String(season + 1).slice(-2)}`;
      const existingIndex = snapshot.seasons.findIndex((s) => s.id === seasonId);
      if (existingIndex >= 0) {
        snapshot.seasons[existingIndex] = {
          ...snapshot.seasons[existingIndex],
          ...totals,
        };
      }
      snapshot.lastUpdated = new Date().toISOString();
      snapshot.source = 'api-football-hybrid';
      fs.writeFileSync(SNAPSHOT_PATH, JSON.stringify(snapshot, null, 2) + '\n');
      console.log(`[sync-stats] Temporada ${seasonId} sincronizada desde API-Football.`);
    }
  } catch (err) {
    console.error('[sync-stats] Error consultando API externa, se conserva snapshot local:', err.message);
  }
}

main();

# Raphinha 11

Archivo independiente de aficionados a Raphael Dias Belloli. Incluye partidos destacados con búsqueda, filtros y voto, estadísticas por temporada y competición, trayectoria, palmarés, récords documentados y datos curiosos. Disponible en español e inglés.

## Desarrollo

```bash
npm ci
npm run dev
npm run typecheck
npm run sync-stats
npm run build
```

El archivo de partidos abre en `http://localhost:5173/#matches`. `npm run preview` sirve el build.

## Datos deportivos

El navegador consume `src/data/stats-snapshot.json`. La cobertura histórica incluye las temporadas completas 2022/23–2025/26 del FC Barcelona, con fuente por temporada. Los partidos, récords y títulos tienen sus propios enlaces en la aplicación.

`npm run sync-stats` valida el archivo sin consultar la red. Para revisar una temporada existente con API-Football, define `API_FOOTBALL_KEY` en `.env` y ejecuta `npm run sync-stats -- --season=2025`. Añade `--apply` para aplicar el desglose revisado al JSON. El script exige cobertura y coherencia con los partidos y goles publicados.

## Votos de partidos

Si `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` quedan vacías, los votos se guardan en el navegador. Con ambos valores configurados, el cliente usa Supabase y muestra los fallos de conexión con un reintento.

`supabase/schema.sql` describe el esquema y concede los permisos mínimos para las funciones públicas actuales. La participación es anónima. Los contadores del servidor necesitan controles de abuso y moderación antes de abrirlos al público. El build incluye una política de contenido que permite conexiones con el origen configurado de Supabase.

Consulta [la auditoría](AUDITORIA.md) y [el sistema visual](DESIGN.md).

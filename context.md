# Contexto del Proyecto

## Resumen
- **Qué es:** Sitio web de estadísticas y página de fans de Raphinha (#11 FC Barcelona), bilingüe (ES/EN), con estética Dark Editorial Blaugrana.
- **Stack:** React 19 + Vite + TypeScript + Tailwind CSS v4 + Lucide Icons + Supabase (con fallback `localStorage`).

## Comandos clave
- Iniciar dev: `npm run dev`
- Build: `npm run build`
- Typecheck: `npx tsc --noEmit`
- Sincronizar stats: `npm run sync-stats`

## Herramientas de optimización
- CLI / Salida de terminal: RTK activo. Agrupar verificaciones al final de cada bloque.
- Empaquetado de contexto: `repomix --style xml --compress` (salida ignorada en git).
- Lectura web / Documentación: `https://r.jina.ai/<url>` (con fallback).

## Arquitectura y rutas críticas
- `src/data/raphinha.ts` -> Datos curados híbridos (temporadas, partidos icónicos, trayectoria, quiz).
- `scripts/sync-stats.mjs` -> Script híbrido para actualizar stats desde API-Football o fuente externa hacia JSON local.
- `supabase/schema.sql` -> Tablas `fan_messages` y `match_votes` con RLS público controlado.
- `src/lib/supabase.ts` -> Cliente Supabase con fallback automático a `localStorage`.
- `src/i18n/translations.ts` -> Diccionario bilingüe ES/EN.
- `src/components/` -> Componentes modulares (Navbar, Hero, StatsDashboard, IconicMatches, CareerTimeline, FanZone).

## Reglas estrictas (DO / DON'T)
- **DO:** Seguir `franyel-ui-rules` (scrollbar custom, cero `rounded-full` en badges/pills, cero `<select>` nativos, `novalidate` en forms, modales propios sin `alert()`/`confirm()`).
- **DO:** Correr `npx tsc --noEmit` y `npm run build` antes de cerrar.
- **DON'T:** Exponer API keys privadas en el frontend ni usar dependencias pesadas innecesarias para gráficos (usar SVG nativo).

## Decisiones de diseño ya tomadas
- Gráficos SVG nativos hechos a medida (radar de perfil + barras por competición) para cero bloat.
- Persistencia híbrida: Supabase si existen `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`, `localStorage` en modo local automático.

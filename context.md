# Contexto del Proyecto

## Resumen
- **Qué es:** Raphinha 11, archivo independiente bilingüe de partidos, estadísticas, trayectoria, palmarés, récords y datos curiosos.
- **Stack:** React 19, Vite 6, TypeScript, Tailwind CSS 4 y Lucide. Supabase opcional para votos de partidos. Node 22 para el script de datos.

## Comandos clave
- Iniciar dev: `npm run dev`. Archivo: `http://localhost:5173/#matches`.
- Tipos: `npm run typecheck`. Compilación: `npm run build`. Diagnóstico de React: `npx react-doctor`.
- Datos: `npm run sync-stats` valida sin escribir. `npm run sync-stats -- --season=2025` consulta una temporada existente si hay clave. Añadir `--apply` para publicar localmente después de revisar el resultado.
- Publicación: GitHub Actions valida y despliega `dist` a GitHub Pages bajo `/raphinha-analytics/`. El sitio público usa persistencia de votos en el navegador cuando se compila sin variables de Supabase.

## Herramientas de optimización
- Usar RTK para Git, `rg` para búsquedas acotadas y `repomix --style xml --compress` cuando haga falta empaquetar contexto.
- Agrupar las comprobaciones de datos, tipos y compilación. Leer documentos externos con Jina Reader y usar el acceso directo si falla.

## Arquitectura y rutas críticas
- `src/App.tsx` y `src/components/` -> SPA bilingüe con anclas. La navegación inicial respeta el hash y el desplazamiento de la cabecera.
- `src/data/raphinha.ts`, `src/data/stats-snapshot.json` -> Partidos, trofeos y créditos de fuente. Temporadas completas 2022/23–2025/26; totales iguales a sus desgloses.
- `scripts/sync-stats.mjs` -> Valida o prepara la sustitución íntegra del desglose desde API-Football.
- `src/lib/supabase.ts` y `supabase/schema.sql` -> Solo los votos de partidos siguen en la interfaz. El esquema conserva las tablas históricas. La persistencia local se usa cuando no se configura Supabase.
- `DESIGN.md` -> Sistema visual y reglas de interacción. `AUDITORIA.md` -> Diagnóstico y verificación.
- `public/media/` -> Fotografía y fuentes alojadas localmente con licencia y atribución.

## Reglas estrictas
- Seguir `franyel-ui-rules`, respetar movimiento reducido y verificar teclado y pantallas pequeñas.
- Mantener estadísticas verificables, unidades y alcance junto al dato. Los récords oficiales pueden usar una definición distinta de asistencias, que se documenta.
- Mantener las claves privadas fuera del frontend. Probar escrituras en PostgreSQL aislado con los roles `anon` y `authenticated`. Las respuestas HTTP simuladas cubren el manejo de errores del cliente. Probar la persistencia compartida con PostgREST y PostgreSQL locales. Reservar la validación de la pasarela y la clave pública de Supabase gestionado para una instancia de pruebas identificada.
- Ejecutar la validación de datos, verificación de tipos y build antes de cerrar cambios de aplicación.
- `progress.md` está ignorado en Git y conserva el estado de la sesión.

## Dirección visual de la portada
- El Barça define la paleta inicial. En Trayectoria, solo el bloque de partidos y goles adopta los colores del equipo. La navegación termina en #records y #facts.
- La portada dibuja un fotograma por vez desde `public/media/raphinha-celebration-frames.webp` (48 fotogramas, cuadrícula de 8 × 6, celdas de 480 × 640). Desde el primer scroll, el mismo recorte se desplaza y cambia de pose en ambos sentidos. El póster inicial queda disponible con movimiento reducido o ante un fallo de carga.

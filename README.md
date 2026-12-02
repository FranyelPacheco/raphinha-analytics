# Raphinha #11 — Analytics & Fan Hub

<p align="center">
  <strong>Dashboard editorial de estadísticas y comunidad de fans dedicado a Raphinha, el #11 del FC Barcelona.</strong>
</p>

<p align="center">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-004D98?style=for-the-badge&logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.7-A50044?style=for-the-badge&logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS v4" src="https://img.shields.io/badge/Tailwind_CSS-v4-0D1224?style=for-the-badge&logo=tailwindcss&logoColor=EDBB00" />
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-RLS_%2B_RPC-070913?style=for-the-badge&logo=supabase&logoColor=3ECF8E" />
</p>

---

## Qué incluye

- **Hero Editorial Blaugrana (#11):** Presentación bilingüe (**ES / EN**) con ficha rápida, palmarés destacado y fallback tipográfico resiliente.
- **Analytics Dashboard:** Selector de temporadas, KPIs principales (partidos, minutos, goles, asistencias, pases clave, regates), desglose por competición y **radar SVG de 6 ejes**.
- **Partidos Icónicos con Votación en Vivo:** Vota por las noches inolvidables del #11 (Bayern 4-1, Benfica 4-5, Clásico 0-4, PSG 2-3, Valladolid 7-0).
- **Trayectoria & Palmarés:** Línea temporal desde Vitória SC y Sporting CP hasta Stade Rennais, Leeds United, FC Barcelona y Seleção Brasileira.
- **Fan Zone:** Quiz interactivo sobre Raphinha + Muro de apoyo culer/brasileiro con likes persistentes.

---

## Arquitectura híbrida y seguridad de datos

El proyecto está diseñado para funcionar sin exponer claves privadas en el repositorio ni en el frontend:

1. **Snapshot curado + Sync script (`scripts/sync-stats.mjs`):**
   - El frontend consume [`src/data/stats-snapshot.json`](src/data/stats-snapshot.json) sin hacer llamadas directas a APIs de pago desde el navegador.
   - Con `API_FOOTBALL_KEY` en `.env` (ignorado por Git), `npm run sync-stats` consulta API-Football (`player id: 1496`) y actualiza el snapshot local.
2. **Supabase con RLS estricto y funciones RPC (`supabase/schema.sql`):**
   - `fan_messages`: lectura pública (`SELECT`) e inserción controlada (`INSERT` forzado con `likes = 0` y validaciones de longitud). Sin `UPDATE` ni `DELETE` directos para usuarios anónimos.
   - `match_votes`: solo lectura pública (`SELECT`).
   - Incrementos de likes y votos encapsulados en funciones `SECURITY DEFINER` (`increment_fan_like` e `increment_match_vote`) para evitar manipulación de contadores o sobrescritura de mensajes.
   - Fallback automático a `localStorage` si no hay credenciales de Supabase configuradas.

---

## Stack tecnológico

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide Icons
- **Base de datos:** Supabase (PostgreSQL + Row Level Security + RPC)
- **Datos deportivos:** Snapshot JSON híbrido + Node sync script (`API-Football`)

---

## Instalación local

```bash
# 1. Clonar el repositorio
git clone https://github.com/FranyelPacheco/raphinha-analytics.git
cd raphinha-analytics

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno (opcional, funciona con fallback local)
cp .env.example .env
```

Edita `.env` con tus credenciales:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key
API_FOOTBALL_KEY=tu-api-key-opcional
```

> **Nota de seguridad:** Nunca subas `.env` ni `service_role` keys al repositorio. Solo `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` son públicas para el cliente bajo las políticas RLS de [`supabase/schema.sql`](supabase/schema.sql).

### Configurar Supabase

1. Crea un proyecto nuevo en [Supabase](https://supabase.com/dashboard).
2. Abre **SQL Editor** y ejecuta el contenido completo de [`supabase/schema.sql`](supabase/schema.sql).
3. Copia tu `Project URL` y `anon public key` a `.env`.

### Scripts disponibles

```bash
npm run dev         # Servidor de desarrollo Vite
npm run typecheck   # Verificación de tipos TypeScript
npm run build       # Compilación de producción
npm run sync-stats  # Valida snapshot local o sincroniza con API-Football
```

---

## Estructura del proyecto

```text
├── scripts/
│   └── sync-stats.mjs          # Sincronización híbrida con API-Football
├── src/
│   ├── components/             # Navbar, Hero, StatsDashboard, IconicMatches, CareerTimeline, FanZone
│   ├── data/                   # Snapshot JSON y modelo tipado de estadísticas
│   ├── i18n/                   # Diccionario bilingüe ES / EN
│   └── lib/                    # Cliente Supabase + RPC + fallback localStorage
├── supabase/
│   └── schema.sql              # Tablas, restricciones CHECK, RLS y funciones RPC
└── .env.example                # Plantilla segura de variables de entorno
```

-- Esquema Supabase para Raphinha #11 Fan Hub (RLS estricto + RPC atómico)
-- Ejecutar en SQL Editor de tu proyecto Supabase

create table if not exists public.fan_messages (
  id uuid primary key default gen_random_uuid(),
  author text not null check (char_length(trim(author)) between 2 and 40),
  country text not null default 'ESP' check (char_length(trim(country)) between 2 and 12),
  message text not null check (char_length(trim(message)) between 3 and 280),
  tag text not null default 'culer' check (tag in ('culer', 'brasil', 'capitan', 'hattrick')),
  likes integer not null default 0 check (likes >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.match_votes (
  match_id text primary key,
  votes integer not null default 0 check (votes >= 0),
  updated_at timestamptz not null default now()
);

alter table public.fan_messages enable row level security;
alter table public.match_votes enable row level security;

-- Permisos mínimos a nivel de tabla (sin UPDATE/DELETE directo para anon)
grant usage on schema public to anon, authenticated;
grant select, insert on public.fan_messages to anon, authenticated;
grant select on public.match_votes to anon, authenticated;

-- Limpieza idempotente de políticas previas
drop policy if exists "Lectura publica fan_messages" on public.fan_messages;
drop policy if exists "Insercion publica fan_messages" on public.fan_messages;
drop policy if exists "Actualizacion likes fan_messages" on public.fan_messages;
drop policy if exists "Lectura publica match_votes" on public.match_votes;
drop policy if exists "Upsert publico match_votes" on public.match_votes;
drop policy if exists "Update publico match_votes" on public.match_votes;

-- fan_messages: lectura pública e inserción controlada (likes iniciales siempre en 0; sin UPDATE/DELETE directo)
create policy "Lectura publica fan_messages"
  on public.fan_messages for select
  to anon, authenticated
  using (true);

create policy "Insercion publica fan_messages"
  on public.fan_messages for insert
  to anon, authenticated
  with check (likes = 0);

-- match_votes: solo lectura pública (mutaciones únicamente vía RPC atómico sobre partidos válidos)
create policy "Lectura publica match_votes"
  on public.match_votes for select
  to anon, authenticated
  using (true);

-- RPC seguro para sumar +1 like sin permitir edición de texto/autor ni likes arbitrarios
create or replace function public.increment_fan_like(target_id uuid)
returns integer
language sql
security definer
set search_path = public
as $$
  update public.fan_messages
  set likes = likes + 1
  where id = target_id
  returning likes;
$$;

-- RPC seguro para sumar +1 voto únicamente a partidos existentes
create or replace function public.increment_match_vote(target_match_id text)
returns integer
language sql
security definer
set search_path = public
as $$
  update public.match_votes
  set votes = votes + 1,
      updated_at = now()
  where match_id = target_match_id
  returning votes;
$$;

revoke all on function public.increment_fan_like(uuid) from public;
revoke all on function public.increment_match_vote(text) from public;
grant execute on function public.increment_fan_like(uuid) to anon, authenticated;
grant execute on function public.increment_match_vote(text) to anon, authenticated;

insert into public.match_votes (match_id, votes) values
  ('barca-bayern-4-1', 142),
  ('barca-valladolid-7-0', 98),
  ('benfica-barca-4-5', 115),
  ('real-madrid-barca-0-4', 164),
  ('psg-barca-2-3', 89)
on conflict (match_id) do nothing;

insert into public.fan_messages (author, country, message, tag, likes)
select 'Marc_FCB', 'CAT', 'Desde el hat-trick al Bayern quedó claro: el #11 lleva el brazalete con puro carácter blaugrana.', 'capitan', 42
where not exists (select 1 from public.fan_messages limit 1);

insert into public.fan_messages (author, country, message, tag, likes)
select 'ThiagoBR', 'BRA', 'Orgulho de Porto Alegre! Da Restinga direto para o topo da Europa.', 'brasil', 31
where (select count(*) from public.fan_messages) = 1;

insert into public.fan_messages (author, country, message, tag, likes)
select 'ElenaCuler11', 'ESP', 'Esa presión al minuto 88 y el gol al 96 en Da Luz no se olvidan nunca.', 'hattrick', 27
where (select count(*) from public.fan_messages) = 2;

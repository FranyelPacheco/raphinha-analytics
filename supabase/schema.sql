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

revoke all on public.fan_messages, public.match_votes from public, anon, authenticated;
grant usage on schema public to anon, authenticated;
grant select on public.fan_messages, public.match_votes to anon, authenticated;
grant insert (author, country, message, tag) on public.fan_messages to anon, authenticated;

drop policy if exists "Lectura publica fan_messages" on public.fan_messages;
drop policy if exists "Insercion publica fan_messages" on public.fan_messages;
drop policy if exists "Actualizacion likes fan_messages" on public.fan_messages;
drop policy if exists "Lectura publica match_votes" on public.match_votes;
drop policy if exists "Upsert publico match_votes" on public.match_votes;
drop policy if exists "Update publico match_votes" on public.match_votes;

create policy "Lectura publica fan_messages"
  on public.fan_messages for select to anon, authenticated using (true);

create policy "Insercion publica fan_messages"
  on public.fan_messages for insert to anon, authenticated with check (likes = 0);

create policy "Lectura publica match_votes"
  on public.match_votes for select to anon, authenticated using (true);

create or replace function public.increment_fan_like(target_id uuid)
returns integer
language sql
security definer
set search_path = ''
as $$
  update public.fan_messages
  set likes = likes + 1
  where id = target_id
  returning likes;
$$;

create or replace function public.increment_match_vote(target_match_id text)
returns integer
language sql
security definer
set search_path = ''
as $$
  update public.match_votes
  set votes = votes + 1, updated_at = now()
  where match_id = target_match_id
  returning votes;
$$;

revoke all on function public.increment_fan_like(uuid) from public;
revoke all on function public.increment_match_vote(text) from public;
grant execute on function public.increment_fan_like(uuid) to anon, authenticated;
grant execute on function public.increment_match_vote(text) to anon, authenticated;

insert into public.match_votes (match_id) values
  ('barca-bayern-4-1'),
  ('barca-valladolid-7-0'),
  ('benfica-barca-4-5'),
  ('real-madrid-barca-0-4'),
  ('psg-barca-2-3')
on conflict (match_id) do nothing;

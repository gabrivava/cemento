create schema if not exists privato;
revoke all on schema privato from public, anon;
grant usage on schema privato to authenticated;

-- quello che la crew vede di te
create table public.profili (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text not null check (char_length(btrim(nome)) between 1 and 20),
  vetrina jsonb not null default '{}'::jsonb check (jsonb_typeof(vetrina) = 'object' and octet_length(vetrina::text) < 120000),
  aggiornato timestamptz not null default now()
);
-- i progressi completi: li vede solo chi li ha fatti
create table public.progressi (
  id uuid primary key references auth.users(id) on delete cascade,
  stato jsonb not null default '{}'::jsonb check (jsonb_typeof(stato) = 'object' and octet_length(stato::text) < 400000),
  almeno14 boolean not null check (almeno14),
  accettato timestamptz not null default now(),
  aggiornato timestamptz not null default now()
);
create table public.crew (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (char_length(btrim(nome)) between 1 and 18),
  codice text not null unique,
  capo uuid references auth.users(id) on delete set null,
  obiettivi jsonb not null default '{}'::jsonb check (jsonb_typeof(obiettivi) = 'object' and octet_length(obiettivi::text) < 2000),
  creata timestamptz not null default now()
);
create index crew_capo on public.crew (capo);
create table public.membri (
  utente uuid primary key references auth.users(id) on delete cascade, -- una crew alla volta
  crew_id uuid not null references public.crew(id) on delete cascade,
  entrato timestamptz not null default now()
);
create index membri_crew on public.membri (crew_id);
create table public.sfide (
  id uuid primary key default gen_random_uuid(),
  crew_id uuid not null references public.crew(id) on delete cascade,
  da uuid not null references auth.users(id) on delete cascade,
  a uuid not null references auth.users(id) on delete cascade,
  trick_da text not null check (trick_da ~ '^[a-z0-9-]{3,60}$'),
  trick_a text not null check (trick_a ~ '^[a-z0-9-]{3,60}$'),
  stato text not null default 'attesa' check (stato in ('attesa','aperta','rifiutata')),
  creata timestamptz not null default now(),
  fine timestamptz,
  chiuso_da timestamptz,
  chiuso_a timestamptz,
  check (da <> a)
);
create index sfide_crew on public.sfide (crew_id); create index sfide_da on public.sfide (da); create index sfide_a on public.sfide (a);
create table public.rispetti (
  da uuid not null references auth.users(id) on delete cascade,
  a uuid not null references auth.users(id) on delete cascade,
  trick text not null check (trick ~ '^[a-z0-9-]{3,60}$'),
  quando timestamptz not null default now(),
  primary key (da, a, trick), check (da <> a)
);
create index rispetti_a on public.rispetti (a);

-- funzioni di servizio
create function privato.mia_crew() returns uuid language sql stable security definer set search_path = '' as
$$ select crew_id from public.membri where utente = (select auth.uid()) $$;
create function privato.compagno(altro uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.membri x join public.membri y on x.crew_id = y.crew_id where x.utente = (select auth.uid()) and y.utente = altro) $$;
revoke all on function privato.mia_crew(), privato.compagno(uuid) from public, anon;
grant execute on function privato.mia_crew(), privato.compagno(uuid) to authenticated;

alter table public.profili enable row level security; alter table public.progressi enable row level security; alter table public.crew enable row level security;
alter table public.membri enable row level security; alter table public.sfide enable row level security; alter table public.rispetti enable row level security;
revoke all on public.profili, public.progressi, public.crew, public.membri, public.sfide, public.rispetti from anon, authenticated;
grant select, insert, update on public.profili to authenticated;
grant select, insert on public.progressi to authenticated; grant update (stato, aggiornato) on public.progressi to authenticated;
grant select on public.crew, public.membri, public.sfide to authenticated; grant update (nome, obiettivi) on public.crew to authenticated;
grant select, insert, delete on public.rispetti to authenticated;

create policy "vedi te e la tua crew" on public.profili for select to authenticated using (id = (select auth.uid()) or privato.compagno(id));
create policy "crei il tuo" on public.profili for insert to authenticated with check (id = (select auth.uid()));
create policy "cambi il tuo" on public.profili for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "vedi i tuoi" on public.progressi for select to authenticated using (id = (select auth.uid()));
create policy "crei i tuoi" on public.progressi for insert to authenticated with check (id = (select auth.uid()));
create policy "cambi i tuoi" on public.progressi for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "vedi la tua crew" on public.crew for select to authenticated using (id = (select privato.mia_crew()));
create policy "cambi la tua crew" on public.crew for update to authenticated using (id = (select privato.mia_crew())) with check (id = (select privato.mia_crew()));
create policy "vedi i membri" on public.membri for select to authenticated using (crew_id = (select privato.mia_crew()));
create policy "vedi le tue sfide" on public.sfide for select to authenticated using (crew_id = (select privato.mia_crew()) and (select auth.uid()) in (da, a));
create policy "vedi i rispetti" on public.rispetti for select to authenticated using ((select auth.uid()) in (da, a));
create policy "dai rispetto" on public.rispetti for insert to authenticated with check (da = (select auth.uid()) and privato.compagno(a));
create policy "togli rispetto" on public.rispetti for delete to authenticated using (da = (select auth.uid()));

-- azioni della crew
create function public.crea_crew(nome_crew text) returns uuid language plpgsql security definer set search_path = '' as $$
declare io uuid := auth.uid(); nuova uuid; c text; abc text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; b bytea;
begin
  if io is null or not exists (select 1 from public.profili where id = io) then raise exception 'accedi'; end if;
  if exists (select 1 from public.membri where utente = io) then raise exception 'gia_in_crew'; end if;
  loop
    b := extensions.gen_random_bytes(8); select string_agg(substr(abc, 1 + get_byte(b, i) % 31, 1), '') into c from generate_series(0, 7) i;
    exit when not exists (select 1 from public.crew where codice = c);
  end loop;
  insert into public.crew (nome, codice, capo) values (btrim(nome_crew), c, io) returning id into nuova;
  insert into public.membri (utente, crew_id) values (io, nuova); return nuova;
end $$;
create function public.entra_crew(codice_crew text) returns uuid language plpgsql security definer set search_path = '' as $$
declare io uuid := auth.uid(); c uuid;
begin
  if io is null or not exists (select 1 from public.profili where id = io) then raise exception 'accedi'; end if;
  if exists (select 1 from public.membri where utente = io) then raise exception 'gia_in_crew'; end if;
  select id into c from public.crew where codice = upper(regexp_replace(codice_crew, '[^A-Za-z0-9]', '', 'g')) for update;
  if c is null then raise exception 'codice_sbagliato'; end if;
  if (select count(*) from public.membri where crew_id = c) >= 20 then raise exception 'crew_piena'; end if;
  insert into public.membri (utente, crew_id) values (io, c); return c;
end $$;
-- quando qualcuno esce (o cancella l'account) il capo passa al piu' vecchio; crew vuota = cancellata
create function privato.dopo_uscita() returns trigger language plpgsql security definer set search_path = '' as $$
declare prossimo uuid;
begin
  select utente into prossimo from public.membri where crew_id = old.crew_id order by entrato limit 1;
  delete from public.sfide where crew_id = old.crew_id and old.utente in (da, a);
  if prossimo is null then delete from public.crew where id = old.crew_id;
  else update public.crew set capo = prossimo where id = old.crew_id and (capo is null or capo = old.utente); end if; return null;
end $$;
create trigger dopo_uscita after delete on public.membri for each row execute function privato.dopo_uscita();
create function public.esci_crew() returns void language sql security definer set search_path = '' as $$ delete from public.membri where utente = auth.uid() $$;
create function public.togli_membro(chi uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  if chi = auth.uid() or not exists (select 1 from public.crew c join public.membri m on m.crew_id = c.id where c.capo = auth.uid() and m.utente = chi) then raise exception 'non_puoi'; end if;
  delete from public.membri where utente = chi;
  -- il codice cambia, cosi' chi e' stato tolto non rientra
  update public.crew set codice = upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)) where capo = auth.uid();
end $$;
create function public.lancia_sfida(contro uuid, mio text, suo text) returns uuid language plpgsql security definer set search_path = '' as $$
declare io uuid := auth.uid(); c uuid; n uuid;
begin
  select crew_id into c from public.membri where utente = io;
  if c is null or io = contro or not exists (select 1 from public.membri where utente = contro and crew_id = c) then raise exception 'non_puoi'; end if;
  if exists (select 1 from public.sfide where ((da = io and a = contro) or (da = contro and a = io)) and chiuso_da is null and chiuso_a is null and ((stato = 'attesa' and creata > now() - interval '7 days') or (stato = 'aperta' and fine > now()))) then raise exception 'gia_aperta'; end if;
  insert into public.sfide (crew_id, da, a, trick_da, trick_a) values (c, io, contro, mio, suo) returning id into n; return n;
end $$;
create function public.rispondi_sfida(quale uuid, va_bene boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.sfide set stato = case when va_bene then 'aperta' else 'rifiutata' end, fine = case when va_bene then now() + interval '7 days' end
  where id = quale and a = auth.uid() and stato = 'attesa' and creata > now() - interval '7 days';
  if not found then raise exception 'non_puoi'; end if;
end $$;
create function public.chiudi_sfida(quale uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.sfide set chiuso_da = case when da = auth.uid() then coalesce(chiuso_da, now()) else chiuso_da end, chiuso_a = case when a = auth.uid() then coalesce(chiuso_a, now()) else chiuso_a end
  where id = quale and auth.uid() in (da, a) and stato = 'aperta' and fine > now();
end $$;
create function public.elimina_account() returns void language sql security definer set search_path = '' as $$ delete from auth.users where id = auth.uid() $$;
revoke all on function public.crea_crew(text), public.entra_crew(text), public.esci_crew(), public.togli_membro(uuid), public.lancia_sfida(uuid,text,text), public.rispondi_sfida(uuid,boolean), public.chiudi_sfida(uuid), public.elimina_account() from public, anon;
grant execute on function public.crea_crew(text), public.entra_crew(text), public.esci_crew(), public.togli_membro(uuid), public.lancia_sfida(uuid,text,text), public.rispondi_sfida(uuid,boolean), public.chiudi_sfida(uuid), public.elimina_account() to authenticated;

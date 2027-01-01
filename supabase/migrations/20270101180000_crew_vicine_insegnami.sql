-- Crew vicine: si vede solo la crew (nome, zona, quanti sono), mai le persone. La posizione e' arrotondata a circa 5 km e la mette solo chi guida la crew.
create table public.crew_zone (
  crew_id uuid primary key references public.crew(id) on delete cascade,
  zona text not null check (char_length(btrim(zona)) between 2 and 30),
  lat numeric(5,2) not null check (lat between -90 and 90),
  lon numeric(5,2) not null check (lon between -180 and 180),
  nascosta boolean not null default false,
  quando timestamptz not null default now()
);
create table public.ingressi ( -- chi chiede di entrare in una crew trovata vicino
  utente uuid not null references auth.users(id) on delete cascade,
  crew_id uuid not null references public.crew(id) on delete cascade,
  stato text not null default 'attesa' check (stato in ('attesa', 'no')),
  quando timestamptz not null default now(),
  primary key (utente, crew_id)
);
create index ingressi_crew on public.ingressi (crew_id);
create table public.insegnami ( -- «me lo insegni?» tra compagni di crew
  da uuid not null references auth.users(id) on delete cascade,
  a uuid not null references auth.users(id) on delete cascade,
  trick text not null check (trick ~ '^[a-z0-9-]{3,60}$'),
  stato text not null default 'attesa' check (stato in ('attesa', 'si', 'no')),
  quando timestamptz not null default now(),
  primary key (da, a, trick), check (da <> a)
);
create index insegnami_a on public.insegnami (a);
alter table public.crew_zone enable row level security; alter table public.ingressi enable row level security; alter table public.insegnami enable row level security;
revoke all on public.crew_zone, public.ingressi, public.insegnami from public, anon, authenticated;
grant select on public.crew_zone to authenticated;
grant select, insert (da, a, trick), update (stato), delete on public.insegnami to authenticated;
create policy "vedi la zona della tua crew" on public.crew_zone for select to authenticated using (crew_id = (select privato.mia_crew()));
create policy "vedi le tue richieste" on public.insegnami for select to authenticated using ((select auth.uid()) in (da, a) and privato.compagno(case when da = (select auth.uid()) then a else da end));
create policy "chiedi a un compagno" on public.insegnami for insert to authenticated with check (da = (select auth.uid()) and stato = 'attesa' and privato.compagno(a));
create policy "risponde chi la riceve" on public.insegnami for update to authenticated using (a = (select auth.uid())) with check (a = (select auth.uid()));
create policy "togli le tue" on public.insegnami for delete to authenticated using ((select auth.uid()) in (da, a));
create function privato.prima_insegnami() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.insegnami where da = new.da and quando > now() - interval '1 day') >= 15 then raise exception 'troppe_richieste'; end if;
  return new;
end $$;
create trigger prima_insegnami before insert on public.insegnami for each row execute function privato.prima_insegnami();
revoke all on function privato.prima_insegnami() from public, anon, authenticated;

create function privato.guido(c uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.crew x join public.membri m on m.crew_id = x.id and m.utente = x.capo where x.id = c and x.capo = auth.uid()) $$;
revoke all on function privato.guido(uuid) from public, anon, authenticated;

create function public.metti_zona(nome_zona text, la double precision, lo double precision) returns void language plpgsql security definer set search_path = '' as $$
declare c uuid := privato.mia_crew();
begin
  if c is null or not privato.guido(c) then raise exception 'non_puoi'; end if;
  if la is null or lo is null or la not between -90 and 90 or lo not between -180 and 180 then raise exception 'posizione'; end if;
  insert into public.crew_zone (crew_id, zona, lat, lon) values (c, btrim(nome_zona), round((la * 20)::numeric) / 20, round((lo * 20)::numeric) / 20)
  on conflict (crew_id) do update set zona = excluded.zona, lat = excluded.lat, lon = excluded.lon, quando = now(); -- se un moderatore l'ha nascosta resta nascosta
end $$;
create function public.togli_zona() returns void language plpgsql security definer set search_path = '' as $$
declare c uuid := privato.mia_crew();
begin
  if c is null or not privato.guido(c) then raise exception 'non_puoi'; end if;
  delete from public.crew_zone where crew_id = c and not nascosta; delete from public.ingressi where crew_id = c;
end $$;
-- distanza a scaglioni, tra punti gia' arrotondati: non si risale a dove sta nessuno
create function public.crew_vicine(la double precision, lo double precision) returns table (id uuid, nome text, zona text, quanti int, km int, stato text) language plpgsql stable security definer set search_path = '' as $$
declare io uuid := auth.uid(); a double precision := round(la * 20) / 20; o double precision := round(lo * 20) / 20;
begin
  if io is null or not exists (select 1 from public.profili p where p.id = io) then raise exception 'accedi'; end if;
  if exists (select 1 from privato.sospesi s where s.utente = io) then raise exception 'sospeso'; end if;
  if a is null or o is null or a not between -90 and 90 or o not between -180 and 180 then raise exception 'posizione'; end if;
  return query
  with v as (select z.crew_id, z.zona, 12742 * asin(sqrt(least(1, power(sin(radians(z.lat::float8 - a) / 2), 2) + cos(radians(a)) * cos(radians(z.lat::float8)) * power(sin(radians(z.lon::float8 - o) / 2), 2)))) as d
    from public.crew_zone z where not z.nascosta and z.lat between a - 1 and a + 1)
  select c.id, c.nome, v.zona, (select count(*)::int from public.membri m where m.crew_id = c.id), (case when v.d <= 5 then 5 when v.d <= 10 then 10 when v.d <= 25 then 25 when v.d <= 50 then 50 else 100 end), i.stato
  from v join public.crew c on c.id = v.crew_id left join public.ingressi i on i.crew_id = c.id and i.utente = io and i.quando > now() - interval '30 days'
  where v.d <= 100 and c.id is distinct from privato.mia_crew() order by v.d, c.creata limit 30;
end $$;
create function public.chiedi_ingresso(quale uuid) returns void language plpgsql security definer set search_path = '' as $$
declare io uuid := auth.uid();
begin
  if io is null or not exists (select 1 from public.profili where id = io) then raise exception 'accedi'; end if;
  if exists (select 1 from privato.sospesi where utente = io) then raise exception 'sospeso'; end if;
  if exists (select 1 from public.membri where utente = io) then raise exception 'gia_in_crew'; end if;
  if not exists (select 1 from public.crew_zone where crew_id = quale and not nascosta) then raise exception 'non_puoi'; end if;
  delete from public.ingressi where utente = io and quando < now() - interval '30 days';
  if (select count(*) from public.ingressi where utente = io and crew_id <> quale and quando > now() - interval '1 day') >= 5 then raise exception 'troppe_richieste'; end if;
  insert into public.ingressi (utente, crew_id) values (io, quale) on conflict do nothing;
end $$;
create function public.annulla_ingresso(quale uuid) returns void language sql security definer set search_path = '' as
$$ delete from public.ingressi where utente = auth.uid() and crew_id = quale and stato = 'attesa' $$;
-- solo chi guida la crew vede chi vuole entrare: soprannome e quanti trick ha chiuso
create function public.chi_vuole_entrare() returns table (id uuid, nome text, trick int, quando timestamptz) language plpgsql stable security definer set search_path = '' as $$
declare c uuid := privato.mia_crew();
begin
  if c is null or not privato.guido(c) then return; end if;
  return query select i.utente, p.nome, (select count(*)::int from jsonb_object_keys(case when jsonb_typeof(p.vetrina -> 'F') = 'object' then p.vetrina -> 'F' else '{}'::jsonb end)), i.quando
  from public.ingressi i join public.profili p on p.id = i.utente where i.crew_id = c and i.stato = 'attesa' and i.quando > now() - interval '30 days' and not exists (select 1 from public.membri m where m.utente = i.utente) and not exists (select 1 from privato.sospesi s where s.utente = i.utente) order by i.quando limit 30;
end $$;
create function public.rispondi_ingresso(chi uuid, va_bene boolean) returns void language plpgsql security definer set search_path = '' as $$
declare c uuid := privato.mia_crew();
begin
  if c is null or not privato.guido(c) then raise exception 'non_puoi'; end if;
  perform 1 from public.crew where id = c for update;
  if not exists (select 1 from public.ingressi where utente = chi and crew_id = c and stato = 'attesa' and quando > now() - interval '30 days') then raise exception 'non_puoi'; end if;
  if not coalesce(va_bene, false) then update public.ingressi set stato = 'no' where utente = chi and crew_id = c; return; end if;
  if exists (select 1 from public.membri where utente = chi) then raise exception 'altra_crew'; end if;
  if exists (select 1 from privato.sospesi where utente = chi) then raise exception 'non_puoi'; end if;
  if (select count(*) from public.membri where crew_id = c) >= 20 then raise exception 'crew_piena'; end if;
  insert into public.membri (utente, crew_id) values (chi, c);
end $$;
-- chi entra in una crew (in qualunque modo) non ha piu' richieste in giro
create function privato.dopo_ingresso() returns trigger language plpgsql security definer set search_path = '' as $$
begin delete from public.ingressi where utente = new.utente; return null; end $$;
create trigger dopo_ingresso after insert on public.membri for each row execute function privato.dopo_ingresso();
revoke all on function privato.dopo_ingresso() from public, anon, authenticated;
-- il moderatore toglie dalla ricerca una crew segnalata
create function public.mod_nascondi_crew(quale uuid, via boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not privato.moderatore() then raise exception 'non_puoi'; end if;
  update public.crew_zone set nascosta = via where crew_id = quale; if not found then raise exception 'non_puoi'; end if;
  insert into privato.registro_mod (moderatore, tipo, oggetto, azione) values (auth.uid(), 'crew', quale, case when via then 'nascondi' else 'mostra' end);
end $$;
revoke all on function public.metti_zona(text, double precision, double precision), public.togli_zona(), public.crew_vicine(double precision, double precision), public.chiedi_ingresso(uuid), public.annulla_ingresso(uuid), public.chi_vuole_entrare(), public.rispondi_ingresso(uuid, boolean), public.mod_nascondi_crew(uuid, boolean) from public, anon;
grant execute on function public.metti_zona(text, double precision, double precision), public.togli_zona(), public.crew_vicine(double precision, double precision), public.chiedi_ingresso(uuid), public.annulla_ingresso(uuid), public.chi_vuole_entrare(), public.rispondi_ingresso(uuid, boolean), public.mod_nascondi_crew(uuid, boolean) to authenticated;

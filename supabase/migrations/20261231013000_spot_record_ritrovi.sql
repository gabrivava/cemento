create table public.spot (
  id uuid primary key default gen_random_uuid(),
  crew_id uuid references public.crew(id) on delete set null,
  autore uuid references auth.users(id) on delete set null,
  nome text not null check (char_length(btrim(nome)) between 1 and 40),
  zona text not null default '' check (char_length(zona) <= 80),
  lat double precision check (lat between -90 and 90),
  lon double precision check (lon between -180 and 180),
  ostacoli text[] not null default '{}' check (cardinality(ostacoli) <= 12 and array_to_string(ostacoli, ',') ~ '^([a-z]{2,10}:[1-3](,|$))*$'),
  fondo smallint check (fondo between 1 and 3),
  luce boolean,
  cacciano smallint check (cacciano between 0 and 2),
  note text not null default '' check (char_length(note) <= 200),
  foto text[] not null default '{}' check (cardinality(foto) <= 3 and char_length(array_to_string(foto, ',')) < 500),
  pubblico boolean not null default false,
  pubblicato timestamptz,
  nascosto boolean not null default false,
  creato timestamptz not null default now(),
  check ((lat is null) = (lon is null))
);
create index spot_crew on public.spot (crew_id); create index spot_autore on public.spot (autore); create index spot_pubblici on public.spot (lat, lon) where pubblico and not nascosto;
create table public.spot_chiusi (
  spot_id uuid not null references public.spot(id) on delete cascade,
  utente uuid not null references auth.users(id) on delete cascade,
  trick text not null check (trick ~ '^[a-z0-9-]{3,60}$'),
  video boolean not null default false,
  quando timestamptz not null default now(),
  primary key (spot_id, utente, trick)
);
create index spot_chiusi_utente on public.spot_chiusi (utente);
create table public.ritrovi (
  id uuid primary key default gen_random_uuid(),
  crew_id uuid not null references public.crew(id) on delete cascade,
  spot_id uuid not null references public.spot(id) on delete cascade,
  da uuid not null references auth.users(id) on delete cascade,
  quando timestamptz not null,
  fino timestamptz not null,
  check (fino > quando and fino <= quando + interval '6 hours')
);
create index ritrovi_crew on public.ritrovi (crew_id); create index ritrovi_spot on public.ritrovi (spot_id); create index ritrovi_da on public.ritrovi (da);
create table public.ritrovi_chi (
  ritrovo_id uuid not null references public.ritrovi(id) on delete cascade,
  utente uuid not null references auth.users(id) on delete cascade,
  primary key (ritrovo_id, utente)
);
create index ritrovi_chi_utente on public.ritrovi_chi (utente);
create table public.segnalazioni (
  spot_id uuid not null references public.spot(id) on delete cascade,
  utente uuid not null references auth.users(id) on delete cascade,
  motivo text not null check (motivo in ('persone','sbagliato','offensivo','privato')),
  quando timestamptz not null default now(),
  primary key (spot_id, utente)
);
create index segnalazioni_utente on public.segnalazioni (utente);

create function privato.vede_spot(s uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.spot where id = s and (crew_id = privato.mia_crew() or (pubblico and not nascosto))) $$;
create function privato.cura_spot(s uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.spot where id = s and crew_id = privato.mia_crew()) $$;
create function privato.vede_ritrovo(r uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.ritrovi where id = r and crew_id = privato.mia_crew() and fino > now()) $$;
create function privato.uuid_da(t text) returns uuid language sql immutable set search_path = '' as
$$ select case when t ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then t::uuid end $$;
revoke all on function privato.vede_spot(uuid), privato.cura_spot(uuid), privato.vede_ritrovo(uuid), privato.uuid_da(text) from public, anon;
grant execute on function privato.vede_spot(uuid), privato.cura_spot(uuid), privato.vede_ritrovo(uuid), privato.uuid_da(text) to authenticated;

alter table public.spot enable row level security; alter table public.spot_chiusi enable row level security; alter table public.ritrovi enable row level security; alter table public.ritrovi_chi enable row level security; alter table public.segnalazioni enable row level security;
revoke all on public.spot, public.spot_chiusi, public.ritrovi, public.ritrovi_chi, public.segnalazioni from anon, authenticated;
grant select, delete on public.spot to authenticated;
grant insert (crew_id, autore, nome, zona, lat, lon, ostacoli, fondo, luce, cacciano, note, foto) on public.spot to authenticated;
grant update (nome, zona, lat, lon, ostacoli, fondo, luce, cacciano, note, foto) on public.spot to authenticated;
grant select, insert, delete on public.spot_chiusi to authenticated; grant update (video) on public.spot_chiusi to authenticated;
grant select, insert, delete on public.ritrovi, public.ritrovi_chi to authenticated;
grant insert on public.segnalazioni to authenticated;

create policy "vedi gli spot della crew e quelli pubblici" on public.spot for select to authenticated using (crew_id = (select privato.mia_crew()) or (pubblico and not nascosto));
create policy "aggiungi alla tua crew" on public.spot for insert to authenticated with check (crew_id = (select privato.mia_crew()) and autore = (select auth.uid()));
create policy "la crew sistema i suoi spot" on public.spot for update to authenticated using (crew_id = (select privato.mia_crew())) with check (crew_id = (select privato.mia_crew()));
create policy "toglie chi l'ha messo o il capo" on public.spot for delete to authenticated using (crew_id = (select privato.mia_crew()) and (autore = (select auth.uid()) or exists (select 1 from public.crew c where c.id = crew_id and c.capo = (select auth.uid()))));
create policy "record: i tuoi e della crew" on public.spot_chiusi for select to authenticated using (utente = (select auth.uid()) or privato.compagno(utente));
create policy "segni i tuoi" on public.spot_chiusi for insert to authenticated with check (utente = (select auth.uid()) and privato.vede_spot(spot_id));
create policy "aggiorni i tuoi" on public.spot_chiusi for update to authenticated using (utente = (select auth.uid())) with check (utente = (select auth.uid()));
create policy "togli i tuoi" on public.spot_chiusi for delete to authenticated using (utente = (select auth.uid()));
create policy "ritrovi della crew ancora validi" on public.ritrovi for select to authenticated using (crew_id = (select privato.mia_crew()) and fino > now());
create policy "chiami la tua crew" on public.ritrovi for insert to authenticated with check (crew_id = (select privato.mia_crew()) and da = (select auth.uid()) and quando between now() - interval '1 hour' and now() + interval '24 hours' and privato.vede_spot(spot_id));
create policy "annulli il tuo" on public.ritrovi for delete to authenticated using (da = (select auth.uid()));
create policy "vedi chi viene" on public.ritrovi_chi for select to authenticated using (privato.vede_ritrovo(ritrovo_id));
create policy "dici che vieni" on public.ritrovi_chi for insert to authenticated with check (utente = (select auth.uid()) and privato.vede_ritrovo(ritrovo_id));
create policy "non vieni piu" on public.ritrovi_chi for delete to authenticated using (utente = (select auth.uid()));
create policy "segnali uno spot pubblico" on public.segnalazioni for insert to authenticated with check (utente = (select auth.uid()) and exists (select 1 from public.spot s where s.id = spot_id and s.pubblico));

-- limiti, pulizia e protezioni
create function privato.prima_spot() returns trigger language plpgsql security definer set search_path = '' as $$
begin if (select count(*) from public.spot where crew_id = new.crew_id) >= 100 then raise exception 'troppi_spot'; end if; return new; end $$;
create trigger prima_spot before insert on public.spot for each row execute function privato.prima_spot();
create function privato.prima_ritrovo() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  delete from public.ritrovi where fino < now(); -- dove eravate ieri non serve a nessuno
  if (select count(*) from public.ritrovi where da = new.da) >= 3 then raise exception 'troppi_ritrovi'; end if; return new;
end $$;
create trigger prima_ritrovo before insert on public.ritrovi for each row execute function privato.prima_ritrovo();
create function privato.dopo_segnalazione() returns trigger language plpgsql security definer set search_path = '' as $$
begin if (select count(*) from public.segnalazioni where spot_id = new.spot_id) >= 3 then update public.spot set nascosto = true where id = new.spot_id; end if; return null; end $$;
create trigger dopo_segnalazione after insert on public.segnalazioni for each row execute function privato.dopo_segnalazione();
create function privato.prima_crew_via() returns trigger language plpgsql security definer set search_path = '' as $$
begin delete from public.spot where crew_id = old.id and not pubblico; return old; end $$;
create trigger prima_crew_via before delete on public.crew for each row execute function privato.prima_crew_via();
create function public.spot_pubblico(quale uuid, si boolean) returns void language plpgsql security definer set search_path = '' as $$
declare io uuid := auth.uid();
begin
  if not exists (select 1 from public.spot s left join public.crew c on c.id = s.crew_id where s.id = quale and s.crew_id = privato.mia_crew() and (s.autore = io or c.capo = io)) then raise exception 'non_puoi'; end if;
  if si and (select count(*) from public.spot where autore = io and pubblicato > now() - interval '1 day') >= 5 then raise exception 'troppi_spot'; end if;
  update public.spot set pubblico = si, pubblicato = case when si then now() else pubblicato end where id = quale;
end $$;
revoke all on function public.spot_pubblico(uuid, boolean) from public, anon; grant execute on function public.spot_pubblico(uuid, boolean) to authenticated;

-- foto: cartella privata, si aprono solo con un link temporaneo. Percorso: spot/autore-nome.jpg
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('spot', 'spot', false, 1000000, array['image/jpeg']);
create policy "foto spot: vedi" on storage.objects for select to authenticated using (bucket_id = 'spot' and privato.vede_spot(privato.uuid_da((storage.foldername(name))[1])));
create policy "foto spot: carichi" on storage.objects for insert to authenticated with check (bucket_id = 'spot' and privato.cura_spot(privato.uuid_da((storage.foldername(name))[1])) and storage.filename(name) like (select auth.uid())::text || '-%');
create policy "foto spot: togli" on storage.objects for delete to authenticated using (bucket_id = 'spot' and (storage.filename(name) like (select auth.uid())::text || '-%' or privato.cura_spot(privato.uuid_da((storage.foldername(name))[1]))));

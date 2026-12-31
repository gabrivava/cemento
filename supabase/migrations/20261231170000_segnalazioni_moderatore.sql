-- Segnalare persone e spot della crew, e un moderatore che vede solo quello che e' stato segnalato.
create table privato.moderatori (utente uuid primary key references auth.users(id) on delete cascade, dal timestamptz not null default now()); -- si aggiunge solo a mano, da qui
create table privato.sospesi (utente uuid primary key references auth.users(id) on delete cascade, da timestamptz not null default now());
create table privato.registro_mod (id bigint generated always as identity primary key, quando timestamptz not null default now(), moderatore uuid references auth.users(id) on delete set null, tipo text not null, oggetto uuid not null, azione text not null);
create index registro_mod_moderatore on privato.registro_mod (moderatore);
alter table privato.moderatori enable row level security; alter table privato.sospesi enable row level security; alter table privato.registro_mod enable row level security;
revoke all on privato.moderatori, privato.sospesi, privato.registro_mod from public, anon, authenticated;

create table public.segnalazioni_persone (
  segnalato uuid not null references auth.users(id) on delete cascade,
  utente uuid not null references auth.users(id) on delete cascade,
  motivo text not null check (motivo in ('molesto', 'offensivo', 'finto', 'piccolo', 'altro')),
  nota text not null default '' check (char_length(nota) <= 300),
  quando timestamptz not null default now(),
  chiusa timestamptz,
  primary key (segnalato, utente), check (segnalato <> utente)
);
create index segnalazioni_persone_utente on public.segnalazioni_persone (utente);
alter table public.segnalazioni add column chiusa timestamptz; alter table public.segnalazioni_video add column chiusa timestamptz;
alter table public.segnalazioni_persone enable row level security;
revoke all on public.segnalazioni_persone, public.segnalazioni, public.segnalazioni_video from anon, authenticated;
grant insert (segnalato, utente, motivo, nota) on public.segnalazioni_persone to authenticated;
grant insert (spot_id, utente, motivo) on public.segnalazioni to authenticated;
grant insert (video_id, utente, motivo) on public.segnalazioni_video to authenticated;

create function privato.moderatore() returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from privato.moderatori where utente = (select auth.uid())) $$;
create function privato.ho_segnalato_persona(chi uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.segnalazioni_persone where segnalato = chi and utente = (select auth.uid())) $$;
create function privato.spot_altrui(s uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.spot where id = s and crew_id = privato.mia_crew() and autore is distinct from (select auth.uid())) $$;
-- il moderatore apre solo i file con una segnalazione aperta
create function privato.mod_vede_file(b text, n text) returns boolean language sql stable security definer set search_path = '' as
$$ select privato.moderatore() and case b
  when 'video' then exists (select 1 from public.video x join public.segnalazioni_video g on g.video_id = x.id and g.chiusa is null where n in (x.utente || '/' || x.id || '.' || x.estensione, x.utente || '/' || x.id || '.jpg'))
  when 'spot' then exists (select 1 from public.segnalazioni g where g.chiusa is null and g.spot_id = privato.uuid_da(split_part(n, '/', 1)))
  else false end $$;
revoke all on function privato.moderatore(), privato.ho_segnalato_persona(uuid), privato.spot_altrui(uuid), privato.mod_vede_file(text, text) from public, anon;
grant execute on function privato.moderatore(), privato.ho_segnalato_persona(uuid), privato.spot_altrui(uuid), privato.mod_vede_file(text, text) to authenticated;

create policy "segnali un compagno" on public.segnalazioni_persone for insert to authenticated with check (utente = (select auth.uid()) and privato.compagno(segnalato));
create policy "segnali uno spot della crew" on public.segnalazioni for insert to authenticated with check (utente = (select auth.uid()) and privato.spot_altrui(spot_id));
create policy "moderatore: vede i file segnalati" on storage.objects for select to authenticated using (bucket_id in ('video', 'spot') and privato.mod_vede_file(bucket_id, name));
create policy "moderatore: toglie i file segnalati" on storage.objects for delete to authenticated using (bucket_id in ('video', 'spot') and privato.mod_vede_file(bucket_id, name));

-- di chi hai segnalato non vedi piu' i video
create or replace function privato.vede_video(v uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.video x where x.id = v and (x.utente = auth.uid() or (x.pronto and not x.nascosto and x.crew_id = privato.mia_crew() and privato.compagno(x.utente) and not privato.ho_segnalato(x.id) and not privato.ho_segnalato_persona(x.utente)))) $$;
drop policy "vedi i tuoi e quelli della crew" on public.video;
create policy "vedi i tuoi e quelli della crew" on public.video for select to authenticated using (utente = (select auth.uid()) or (pronto and not nascosto and crew_id = (select privato.mia_crew()) and privato.compagno(utente) and not privato.ho_segnalato(id) and not privato.ho_segnalato_persona(utente)));
drop policy "segnali un video che vedi" on public.segnalazioni_video;
create policy "segnali un video che vedi" on public.segnalazioni_video for insert to authenticated with check (utente = (select auth.uid()) and privato.vede_video(video_id) and not privato.mio_file_video((select x.utente || '/' || x.id || '.jpg' from public.video x where x.id = video_id)));

-- freni: un sospeso non entra in nessuna crew, e nessuno segnala a raffica
create function privato.prima_membro() returns trigger language plpgsql security definer set search_path = '' as $$
begin if exists (select 1 from privato.sospesi where utente = new.utente) then raise exception 'sospeso'; end if; return new; end $$;
create trigger prima_membro before insert on public.membri for each row execute function privato.prima_membro();
create function privato.prima_segnalazione() returns trigger language plpgsql security definer set search_path = '' as $$
begin if (select count(*) from public.segnalazioni_persone where utente = new.utente and quando > now() - interval '1 day') >= 10 then raise exception 'troppe_segnalazioni'; end if; return new; end $$;
create trigger prima_segnalazione before insert on public.segnalazioni_persone for each row execute function privato.prima_segnalazione();
revoke all on function privato.prima_membro(), privato.prima_segnalazione() from public, anon, authenticated;

create function public.chi_sono() returns jsonb language sql stable security definer set search_path = '' as
$$ select jsonb_build_object('mod', privato.moderatore(), 'sospeso', exists (select 1 from privato.sospesi where utente = (select auth.uid()))) $$;

-- tutto quello che il moderatore puo' sapere: solo cose segnalate, senza dire da chi
create function public.mod_segnalazioni() returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not privato.moderatore() then raise exception 'non_puoi'; end if;
  return jsonb_build_object(
    'video', coalesce((select jsonb_agg(jsonb_build_object('id', x.id, 'utente', x.utente, 'nome', p.nome, 'trick', x.trick, 'ext', x.estensione, 'nascosto', x.nascosto, 'motivi', g.m, 'prima', g.prima) order by g.prima)
      from (select video_id, jsonb_agg(motivo order by quando) m, min(quando) prima from public.segnalazioni_video where chiusa is null group by video_id) g join public.video x on x.id = g.video_id left join public.profili p on p.id = x.utente), '[]'::jsonb),
    'persone', coalesce((select jsonb_agg(jsonb_build_object('id', g.segnalato, 'nome', p.nome, 'crew', c.nome, 'motivi', g.m, 'note', g.note, 'prima', g.prima, 'chiuse', (select count(*) from public.segnalazioni_persone q where q.segnalato = g.segnalato and q.chiusa is not null)) order by g.prima)
      from (select segnalato, jsonb_agg(motivo order by quando) m, coalesce(jsonb_agg(nota order by quando) filter (where nota <> ''), '[]'::jsonb) note, min(quando) prima from public.segnalazioni_persone where chiusa is null group by segnalato) g left join public.profili p on p.id = g.segnalato left join public.membri k on k.utente = g.segnalato left join public.crew c on c.id = k.crew_id), '[]'::jsonb),
    'spot', coalesce((select jsonb_agg(jsonb_build_object('id', x.id, 'nome', x.nome, 'note', x.note, 'foto', to_jsonb(x.foto), 'motivi', g.m, 'prima', g.prima) order by g.prima)
      from (select spot_id, jsonb_agg(motivo order by quando) m, min(quando) prima from public.segnalazioni where chiusa is null group by spot_id) g join public.spot x on x.id = g.spot_id), '[]'::jsonb),
    'sospesi', coalesce((select jsonb_agg(jsonb_build_object('id', q.utente, 'nome', p.nome, 'da', q.da) order by q.da desc) from privato.sospesi q left join public.profili p on p.id = q.utente), '[]'::jsonb));
end $$;

create function public.mod_decidi(tipo text, quale uuid, azione text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not privato.moderatore() then raise exception 'non_puoi'; end if;
  if tipo = 'video' and exists (select 1 from public.segnalazioni_video where video_id = quale and chiusa is null) then
    if azione = 'archivia' then update public.segnalazioni_video set chiusa = now() where video_id = quale and chiusa is null; update public.video set nascosto = false where id = quale;
    elsif azione = 'togli' then
      if not privato.video_senza_file(quale) then raise exception 'prima_i_file'; end if; delete from public.video where id = quale;
    else raise exception 'non_puoi'; end if;
  elsif tipo = 'spot' and exists (select 1 from public.segnalazioni where spot_id = quale and chiusa is null) then
    if azione = 'archivia' then update public.segnalazioni set chiusa = now() where spot_id = quale and chiusa is null; update public.spot set nascosto = false where id = quale;
    elsif azione = 'togli' then
      if exists (select 1 from storage.objects where bucket_id = 'spot' and name like quale::text || '/%') then raise exception 'prima_i_file'; end if; delete from public.spot where id = quale;
    else raise exception 'non_puoi'; end if;
  elsif tipo = 'persona' and azione = 'archivia' then
    update public.segnalazioni_persone set chiusa = now() where segnalato = quale and chiusa is null; if not found then raise exception 'non_puoi'; end if;
  elsif tipo = 'persona' and azione = 'sospendi' then -- solo chi ha una segnalazione aperta, su di se' o su un suo video, e mai un altro moderatore
    if exists (select 1 from privato.moderatori where utente = quale) or not (exists (select 1 from public.segnalazioni_persone where segnalato = quale and chiusa is null) or exists (select 1 from public.segnalazioni_video g join public.video x on x.id = g.video_id where x.utente = quale and g.chiusa is null)) then raise exception 'non_puoi'; end if;
    insert into privato.sospesi (utente) values (quale) on conflict do nothing; delete from public.membri where utente = quale; update public.segnalazioni_persone set chiusa = now() where segnalato = quale and chiusa is null;
  elsif tipo = 'persona' and azione = 'riattiva' then
    delete from privato.sospesi where utente = quale; if not found then raise exception 'non_puoi'; end if;
  else raise exception 'non_puoi'; end if;
  insert into privato.registro_mod (moderatore, tipo, oggetto, azione) values (auth.uid(), tipo, quale, azione);
end $$;
revoke all on function public.chi_sono(), public.mod_segnalazioni(), public.mod_decidi(text, uuid, text) from public, anon;
grant execute on function public.chi_sono(), public.mod_segnalazioni(), public.mod_decidi(text, uuid, text) to authenticated;
